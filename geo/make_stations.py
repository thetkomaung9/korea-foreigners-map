"""ကျောင်း -> အနီးဆုံးဘူတာ (ကား km / မိနစ်၊ လမ်းလျှောက်မိနစ်) -> web/stations.js    (pip install pyproj)

data/stations.json        ဘူတာစာရင်း: 국가철도공단 도시철도역사정보 2026.6.30 (이용허락범위 제한 없음)
                          + 기차/KTX ဘူတာ တည်နေရာ OpenStreetMap (ODbL) -- 한국철도공사 역 위치 정보 (2024.4) ရဲ့ 좌표 တွေ မှားနေလို့ မသုံးပါ
data/station_routes.json  OSRM (OpenStreetMap လမ်း) နဲ့ တွက်ထားတဲ့ ကျောင်း->ဘူတာ အကွာအဝေး/ကြာချိန် (2026-12-30, 교통정체 မပါ)
"""
import json
import re
from math import ceil, cos, hypot, radians
from pathlib import Path

from pyproj import Transformer

root = Path(__file__).resolve().parents[1]
st = json.loads((root / "data" / "stations.json").read_text(encoding="utf-8"))
routes = json.loads((root / "data" / "station_routes.json").read_text(encoding="utf-8"))
campus = json.loads((root / "data" / "campuses.json").read_text(encoding="utf-8"))          # 제2·제3캠퍼스 [학교, 주소, 위도, 경도]
routes += json.loads((root / "data" / "campus_routes.json").read_text(encoding="utf-8"))    # n = "#" + campuses 순번
tr = Transformer.from_crs(4326, 5179, always_xy=True)
km = lambda a, b, c, d: hypot((a - c) * 111, (b - d) * 111.3 * cos(radians(a)))
LINE = {"경부선": "1호선", "경인선": "1호선", "장항선": "1호선", "일산선": "3호선", "안산과천선": "4호선", "진접선": "4호선", "분당선": "수인분당선", "수인선": "수인분당선", "도시철도 7호선": "7호선",
        "서울 도시철도 9호선": "9호선", "수도권  도시철도 9호선": "9호선", "수도권 광역철도 8호선": "8호선", "인천국제공항선": "공항철도", "수도권 경량도시철도 신림선": "신림선", "의정부": "의정부경전철",
        "김포도시철도": "김포골드라인", "부산 경량도시철도 4호선": "부산 4호선", "부산김해경전철": "부산김해경전철", "인천지하철 1호선": "인천 1호선", "인천지하철 2호선": "인천 2호선", "광주도시철도 1호선": "광주 1호선"}


def lines(s):
    out = []
    for x in s["l"]:
        if x == "경원선":
            x = "경의중앙선" if s["k"] in ("서빙고", "한남", "응봉", "옥수", "이촌", "왕십리") else "1호선"
        x = LINE.get(x, x.replace(" 도시철도 ", " "))
        if x not in out:
            out.append(x)
    return " · ".join(out + (["기차"] if s["t"] else []))


used, S, R = {}, [], {}


def sid(i):
    if i not in used:
        s = st[i]
        x, y = tr.transform(s["lo"], s["la"])
        used[i] = len(S)
        S.append([re.sub(r"\s*\(.*?\)", "", s["n"]), re.sub(r"\s*\(.*?\)", "", s["e"] or "").strip(), lines(s), s["x"], round((x - 746000) / 50), round((2069000 - y) / 50), round(s["la"], 5), round(s["lo"], 5)])
    return used[i]


drop = set()
for r in routes:
    if r.get("j"):
        R[r["n"]] = {"p": [round(v, 5) for v in r["p"]], "s": []}
        continue
    best = {}                                                       # 같은 역의 승강장(node) 여러 개 -> 가장 짧은 값
    for j, (n, la, lo) in enumerate(r["c"]):
        c = [i for i, s in enumerate(st) if (s["k"] == n or (n, s["k"]) in {("여수액스포", "여수엑스포"), ("김천", "김천구미")}) and km(s["la"], s["lo"], la, lo) < 1]
        if not c:
            drop.add(n)
            continue
        i = c[0]
        t, d = r["car"][0][j], r["car"][1][j]
        f = r.get("foot")
        w = f[0][j] if f and f[0][j] is not None and f[1][j] <= 3000 else None
        if t is None:
            continue
        b = best.setdefault(i, [d, t, w])
        if t < b[1]:
            b[0], b[1] = d, t
        if w is not None and (b[2] is None or w < b[2]):
            b[2] = w
    walk = lambda i: best[i][2]
    # 역 좌표가 고속도로 쪽에 붙어 차 경로가 크게 돌아가는 경우: 차 값은 버리고 도보만 표시
    for b in best.values():
        if b[2] and b[0] > 2 * b[2] * 1.25 + 1000:
            b[0] = b[1] = 0
    rank = sorted(best, key=lambda i: (walk(i) is None, walk(i) or best[i][0]))             # 걸어갈 수 있는 역 먼저, 그다음 차로 가까운 역
    row = lambda i: [sid(i), round(best[i][0] / 1000, 1), ceil(best[i][1] / 60), ceil(best[i][2] / 60) if best[i][2] else 0]
    near = [row(rank[0])]
    if len(rank) > 1 and (walk(rank[1]) or best[rank[1]][0] < best[rank[0]][0] + 3000):
        near.append(row(rank[1]))
    o = {"p": [round(v, 5) for v in r["p"]], "s": near}
    ktx = sorted((i for i in best if st[i]["x"] and 0 < best[i][0] <= 45000), key=lambda i: best[i][1])
    if ktx and not any(S[n[0]][3] for n in near):
        o["k"] = row(ktx[0])
    if r["n"][0] == "#":
        c = campus[int(r["n"][1:])]
        o["a"] = c[1]
        R[c[0]].setdefault("o", []).append(o)
    else:
        R[r["n"]] = o
(root / "web" / "stations.js").write_text("window.STATIONS=" + json.dumps({"S": S, "R": R}, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
print(len(R), "schools", len(S), "stations; not in station list:", sorted(drop))
if __name__ == "__main__":
    show = lambda r: " / ".join(f"{S[x[0]][0]}[{S[x[0]][2]}] {x[1]}km {x[2]}m w{x[3]}" for x in r["s"]) + " | KTX " + (f"{S[r['k'][0]][0]} {r['k'][1]}km {r['k'][2]}m" if r.get("k") else "-")
    for n, r in R.items():
        print(n, "|", show(r))
        for o in r.get("o", []):
            print("   +", o["a"], "|", show(o))
