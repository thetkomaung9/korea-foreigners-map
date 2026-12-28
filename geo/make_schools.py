"""တက္ကသိုလ်များရဲ့ VCI / e-visa အမျိုးအစား -> web/schools.js     (pip install pandas openpyxl pyproj)

စာရင်း:   법무부·교육부 2026.2.12 「2025년 교육국제화역량 인증대학 및 비자정밀 심사대학 명단」
          https://www.moj.go.kr/bbs/moj/182/490757/download.do
          + 주미얀마대사관 구비서류 목록 (2026.10) ရဲ့ 우수 인증대 စာရင်း (EXTRA: 2월 စာရင်းမှာ မပါဘဲ ထပ်တိုးထား)
တည်နေရာ: 교육부_대학교 주소기반 좌표정보 (data.go.kr 15138981) = data/universities.xlsx
နှစ်တိုင်း ဖေဖော်ဝါရီမှာ စာရင်းအသစ်ထွက်ရင် အောက်က စာရင်းတွေကို ပြင်ပြီး ပြန် run ပါ။
"""
import json
import re
from pathlib import Path

import pandas as pd
from pyproj import Transformer

UNIV = """가천 가톨릭 강남 강서 강원 건국 건국(글로컬) 건양 경기 경남 경동 경북 경상국립 경성 경운 경일 경희 계명 고려 고려(세종) 고신 광운 광주과학기술원 광주 광주여자
국립강릉원주 국립경국 국립공주 국립군산 국립금오공과 국립목포 국립부경 국립순천 국립창원 국립한국교통 국립한국해양 국립한밭 국민 김천 나사렛 남서울 단국 대구가톨릭 대구 대구한의 대신 대전 대진
덕성여자 동국 동국(WISE) 동덕여자 동명 동서 동아 동의 명지 목원 배재 백석 부산 부산외국어 삼육 상명 서강 서경 서울과학기술 서울기독 서울 서울시립 서울신학 서울여자 선문 성공회 성결 성균관 성신여자 세명 세종
숙명여자 순천향 숭실 신라 신한 아주 안양 연세 연세(미래) 영남 영산 우석 우송 울산과학기술원 울산 원광 위덕 을지 이화여자 인제 인천 인하 전남 전북 전주 제주 조선 중부 중앙 중원 차의과학 창신 청주 충남 충북 평택
포항공과 한국과학기술원 한국교원 한국기술교육 한국성서 한국외국어 한국항공 한남 한동 한림 한서 한성 한세 한양 한양(ERICA) 호서 홍익""".split()
COLL = """경남도립거창대학 경남도립남해대학 경남정보 경복 경인여자 계명문화 군장 대림 동원과학기술 동원 동의과학 명지전문대학 목포과학 부산과학기술 부천 서울예술 서정 안산 영남이공 영진전문 오산 용인예술과학 울산과학 원광보건 인덕
인하공업전문대학 장안 전북과학 전주비전 제주관광 제주한라 한국영상 한양여자""".split()
GRAD = """개신대학원 과학기술연합대학원 국립암센터국제암대학원 국제언어대학원 동방문화대학원 서울과학종합대학원 서울미디어대학원 서울외국어대학원 선학유피대학원 수도국제대학원 예명대학원 온석대학원 한국개발연구원국제정책대학원
한국전력국제원자력대학원 한국학대학원 횃불트리니티신학대학원""".split()
LANG = """가천 가톨릭 강원 건국 건양 경기 경남 경동 경북 경상국립 경성 경운 경일 경희 계명 고려 고려(세종) 광운 광주 국립강릉원주 국립경국 국립공주 국립군산 국립부경 국립순천 국립창원 국립한국교통 국립한밭 국민 나사렛 남서울 대구가톨릭 대구
대신 대전 덕성여자 동국 동국(WISE) 동명 동서 동아 명지 목원 배재 백석 부산 부산외국어 삼육 서강 서경 서울과학기술 서울 서울시립 서울신학 서울여자 선문 단국 성결 성균관 성신여자 세명 세종 숙명여자 순천향 숭실 신라 신한 아주 연세
연세(미래) 영남 영산 우송 울산 원광 위덕 이화여자 인제 인천 인하 전남 전북 제주 조선 중부 중앙 창신 청주 충남 충북 평택 한국기술교육 한국성서 한국외국어 한남 한서 한성 한양 한양(ERICA) 호서 홍익
경남정보 경복 경인여자 동의과학 동원 명지전문대학 부산과학기술 부천 안산 영남이공 영진전문 오산 용인예술과학 울산과학 원광보건 인덕 전북과학 제주한라 한국영상 한양여자 국제언어대학원 선학유피대학원""".split()
TOP = """건국 건양 경북 경성 경희 계명 고려 덕성여자 동국 부산 부산외국어 서울시립 서울신학 선문 성결 성균관 성신여자 세종 숙명여자 아주 울산과학기술원 이화여자 인하 제주 중부 중앙 충남 포항공과 한국항공 한성 한양 홍익
울산과학 인하공업전문대학 개신대학원 국립암센터국제암대학원 한국전력국제원자력대학원 과학기술연합대학원 한국개발연구원국제정책대학원""".split()
EXTRA = "단국 서경 서울여자 경복".split()
BAD = """금강 수원가톨릭 중앙승가 협성 부산경상 부산예술 한영 구세군사관대학원 국제법률경영대학원 능인대학원 성서침례대학원 순복음대학원 에스라성경대학원 치유상담대학원 한국상담대학원 합동신학대학원""".split()
BADLANG = "대구한의 상지 호원 목포과학".split()
assert (len(UNIV), len(COLL), len(GRAD), len(LANG), len(TOP), len(BAD)) == (132, 33, 16, 123, 39, 16), (len(UNIV), len(COLL), len(GRAD), len(LANG), len(TOP), len(BAD))
known = set(UNIV + COLL + GRAD)
assert not (set(LANG) | set(TOP) | set(EXTRA)) - known, (set(LANG) | set(TOP) | set(EXTRA)) - known

root = Path(__file__).resolve().parents[1]
df = pd.read_excel(root / "data" / "universities.xlsx", dtype=str).fillna("")
df.columns = [re.sub(r"\s|_x000D_", "", c) for c in df.columns]
df = df[~df["학교상태"].str.contains("폐") & df["위도"].ne("")]
norm = lambda s: re.sub(r"\s|\(.*?\)|\[.*?\]", "", s)
df["key"] = df["학교명"].map(norm)
ALIAS = {"과학기술연합대학원": "과학기술연합대학원대학교", "한국학대학원": "한국학중앙연구원한국학대학원", "선학유피대학원": "선학유피대학원대학교"}
BRANCH = {"건국(글로컬)": "충주", "고려(세종)": "세종", "동국(WISE)": "경주", "연세(미래)": "원주", "한양(ERICA)": "안산"}
SHOW = {"건국(글로컬)": "건국대학교 (글로컬)", "고려(세종)": "고려대학교 (세종)", "동국(WISE)": "동국대학교 (WISE)", "연세(미래)": "연세대학교 (미래)", "한양(ERICA)": "한양대학교 (ERICA)"}
tr = Transformer.from_crs(4326, 5179, always_xy=True)


def find(n):
    base = n.split("(")[0]
    names = [ALIAS.get(n, ""), base, base + "대학교", base + "대학", base + "대학원대학교", base + "원대학교"]
    if base.endswith("대학원"):
        names.append(base + "대학교")
    rows = df[df["key"].isin([x for x in names if x])]
    rows = rows[~rows["학제"].str.contains("일반대학원|특수대학원|전문대학원") | rows["key"].str.contains("대학원")]
    if n in BRANCH:
        rows = rows[(rows["도로명주소"] + rows["지번주소"]).str.contains(BRANCH[n])]
    else:
        main = rows[rows["본분교"].str.contains("본교")]
        rows = main if len(main) else rows
    return rows


out, miss = [], []
for n in UNIV + COLL + GRAD + BAD + [x for x in BADLANG if x not in known]:
    r = find(n)
    if not len(r):
        miss.append(n)
        continue
    r = r.iloc[0]
    x, y = tr.transform(float(r["경도"]), float(r["위도"]))
    top = n in TOP or n in EXTRA
    out.append({"n": SHOW.get(n, r["학교명"]), "e": r["학교명(영문)"].strip(), "k": "c" if n in COLL or "전문" in r["학제"] and "대학원" not in r["학제"] else "g" if "대학원" in n else "u",
                "s": "x" if n in BAD else "a" if top else "b" if n in known else "n",      # a 우수 / b 인증 / n 미인증 / x 비자정밀
                "l": 2 if n in BADLANG else int(n in LANG),                                  # 어학연수과정: 1 인증, 2 비자제한
                "a": re.sub(r"\s+", " ", r["도로명주소"]), "p": r["학교대표번호"].strip(), "w": r["학교홈페이지"].strip().removeprefix("http://").removeprefix("https://").strip("/"),
                "c": [round((x - 746000) / 50), round((2069000 - y) / 50)]})
assert not miss, miss
assert all(0 < s["c"][0] < 11200 and 0 < s["c"][1] < 12100 for s in out)
(root / "web" / "schools.js").write_text("window.SCHOOLS=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
print(len(out), {k: sum(s["s"] == k for s in out) for k in "abnx"}, "lang", sum(s["l"] == 1 for s in out))
if __name__ == "__main__":
    for s in out:
        print(s["s"], s["k"], s["l"], s["n"], "|", s["e"][:34], "|", " ".join(s["a"].split()[:3]), "|", s["w"])
