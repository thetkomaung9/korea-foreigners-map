"""
법무부 Excel သုံးဖိုင် -> web/data.js
  data/source.xlsx    5.1 မြို့နယ် x နိုင်ငံ
  data/visa.xlsx      5.2 မြို့နယ် x visa
  data/national.xlsx  နိုင်ငံ x visa (တစ်ပြည်လုံး၊ လစဉ် 통계월보)
  data/notices.json   ကိုရီးယားသံရုံး (ရန်ကုန်) ရဲ့ visa ကြေညာချက်များ

  python build.py            data/ ထဲက ဖိုင်တွေကိုသုံးပြီး web/data.js ပြန်ထုတ်
  python build.py --update   ဝန်ကြီးဌာန website က နောက်ဆုံးထွက် file ကို download ဆွဲပြီး ပြန်ထုတ်
"""
import argparse
import datetime as dt
import html
import json
import re
import sys
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).parent
FILES = {k: ROOT / "data" / f"{k}.xlsx" for k in ("source", "visa", "national")}
META = ROOT / "data" / "source.json"
SITE = "https://www.immigration.go.kr"
LIST = SITE + "/bbs/immigration/227/artclList.do"
NOTICE = "https://www.mofa.go.kr/mm-ko/brd/m_20822/"
NOTICES = ROOT / "data" / "notices.json"
MONTHLY = re.compile(r"(\d{4})년\s*(\d{1,2})월\s*출입국\s*외국인정책\s*통계월보")
TITLE = re.compile(r"지역별 외국인\s*\(등록\+거소\)\s*현황\s*\((\d{4})년\s*(\d{1,2})월말")
LINK = re.compile(r'<a[^>]*href="([^"]*)"[^>]*>(.*?)</a>', re.S)


def links(text):
    for href, label in LINK.findall(text):
        yield html.unescape(href), re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", label))).strip()


def find_post(text, title=TITLE):
    for href, label in links(text):
        m = title.search(label)
        if m and "artclView" in href:
            return SITE + href, f"{m[1]}-{int(m[2]):02d}"


def find_file(text, start="5.1"):
    for href, label in links(text):
        if "download.do" in href and (label.startswith(start) or start in label and label.endswith(".xlsx")):
            return SITE + href


def update():
    import requests
    s = requests.Session()
    s.headers["User-Agent"] = "Mozilla/5.0"

    def get(url, **kw):
        r = s.get(url, timeout=60, **kw)
        r.raise_for_status()
        return r

    post = month = None          # ဒေသစာရင်းက သုံးလတစ်ခါ၊ နိုင်ငံ x visa က လစဉ်
    for page in range(1, 9):
        text = get(LIST, params={"page": page}).text
        post, month = post or find_post(text), month or find_post(text, MONTHLY)
        if post and month:
            break
    if not post or not month:
        sys.exit(f"နောက်ဆုံးစာရင်းကို ရှာမတွေ့ပါ။ {LIST} မှာ ကိုယ်တိုင်ကြည့်ပါ။")
    area, monthly = get(post[0]).text, get(month[0]).text
    urls = {"source": find_file(area, "5.1"), "visa": find_file(area, "5.2"),
            "national": find_file(monthly, "체류외국인 원본 통계표")}
    new = {}
    for k, u in urls.items():
        if not u:
            sys.exit(f"{k} file ကို ရှာမတွေ့ပါ: {post[0]} / {month[0]}")
        body = get(u).content
        if not body.startswith(b"PK"):
            sys.exit(f"xlsx file မဟုတ်ပါ: {u}")
        new[k] = FILES[k].with_suffix(".new.xlsx")
        new[k].write_bytes(body)
    return new, {"period": post[1], "url": post[0], "visa_period": month[1], "visa_url": month[0]}


def parse_notices(text):
    """သံရုံး visa ဘုတ်ရဲ့ ကြေညာချက်စာရင်း (နံပါတ်၊ ခေါင်းစဉ်၊ ရက်စွဲ)၊ အသစ်ဆုံးအရင်"""
    found = {}
    for seq, title, date in re.findall(r"f_view\('(\d+)'\)[^>]*>([^<]+)<.*?(\d{4}-\d{2}-\d{2})", text, re.S):
        title = re.sub(r"[\s\u200b]+", " ", html.unescape(title)).strip()
        found[int(seq)] = {"t": title, "d": date, "u": f"{NOTICE}view.do?seq={seq}"}
    return [found[k] for k in sorted(found, key=lambda k: (found[k]["d"], k), reverse=True)][:8]


def update_notices():
    import requests
    r = requests.get(NOTICE + "list.do", headers={"User-Agent": "Mozilla/5.0"}, timeout=60)
    r.raise_for_status()
    items = parse_notices(r.text)
    if len(items) < 3:
        raise ValueError("ကြေညာချက်စာရင်း မတွေ့ပါ")
    NOTICES.write_text(json.dumps({"checked": today(), "items": items}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"[OK] သံရုံးကြေညာချက် {len(items)} ခု, အသစ်ဆုံး {items[0]['d']}")


def today():
    return dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).date().isoformat()


def read(path, key):
    """key (시도 / 대륙) နဲ့စတဲ့ row ကို header အဖြစ်ယူပြီး ဂဏန်းပြောင်း"""
    df = pd.read_excel(path, header=None)
    h = next((i for i in df.index if str(df.iat[i, 0]).strip().startswith(key)), None)
    if h is None:
        sys.exit(f"{path.name}: '{key}' header ကို ရှာမတွေ့ပါ။ file layout ပြောင်းသွားပုံရပါတယ်။")
    df.columns = [str(c).strip() for c in df.loc[h]]
    df = df.loc[h + 1:].copy()
    for c in df.columns[:3]:
        df[c] = df[c].fillna("").astype(str).str.strip()
    df[df.columns[3:]] = df[df.columns[3:]].apply(pd.to_numeric, errors="coerce").fillna(0).astype(int)
    return df


def table(path, regions):
    """မြို့နယ်ဇယားကို ဖတ်ပြီး စစ်: နာမည်၊ အလျားလိုက်၊ ဒေါင်လိုက် ပေါင်းလဒ်"""
    df = read(path, "시도")
    cols = list(df.columns[4:])
    grand = df[df["시도"] == "총합계"].iloc[0]
    # 시군구 မရှိတဲ့ 시도 (세종): 총계 row ကို မြို့နယ်အဖြစ်ယူ (5.1 မှာ နှစ်ခါပါ၊ 5.2 မှာ တစ်ခါပဲပါ)
    named = set(df.loc[~df["시군구"].isin(["총계", ""]), "시도"])
    single = ~df["시도"].isin(named)
    df.loc[single & (df["시도"] != "총합계"), "시군구"] = ""
    df = df[~(single & df.duplicated(["시도", "시군구", "성별", "총합계"]))]
    rows = df[(df["시도"] != "총합계") & (df["시군구"] != "총계")]
    total = rows[rows["성별"] == "총계"].set_index(["시도", "시군구"])
    male = rows[rows["성별"] == "남성"].set_index(["시도", "시군구"])
    on_map, in_data = {(r["sido"], r["name"]) for r in regions}, set(total.index)
    if on_map != in_data:
        sys.exit(f"မြို့နယ်နာမည် မကိုက်ပါ။\n data မှာပဲရှိ: {sorted(in_data - on_map)}\n map မှာပဲရှိ: {sorted(on_map - in_data)}")
    if total.index.duplicated().any():
        sys.exit("မြို့နယ်နာမည် ထပ်နေပါတယ်။")
    for c in ["총합계"] + cols:
        if total[c].sum() != grand[c]:
            sys.exit(f"{path.name}: စုစုပေါင်း မကိုက်ပါ ({c}): {total[c].sum()} != {grand[c]}")
    if (total[cols].sum(axis=1) != total["총합계"]).any():
        sys.exit(f"{path.name}: အလျားလိုက်ပေါင်းလဒ်က 총합계 နဲ့ မကိုက်ပါ။")
    return cols, grand, total, male


def build(files, meta):
    regions = json.loads((ROOT / "geo" / "regions.json").read_text(encoding="utf-8"))
    offices = json.loads((ROOT / "geo" / "offices.json").read_text(encoding="utf-8"))
    countries, grand, total, male = table(files["source"], regions)
    visas, vgrand, vtotal, _ = table(files["visa"], regions)
    if (vtotal["총합계"] != total["총합계"].reindex(vtotal.index)).any():
        sys.exit("5.1 နဲ့ 5.2 ရဲ့ မြို့နယ်စုစုပေါင်း မကိုက်ပါ။")

    nat = read(files["national"], "대륙")
    mine = nat[(nat.iloc[:, 1] == "미얀마") & (nat.iloc[:, 2] == "총계")]
    if len(mine) != 1 or mine.iloc[0, 4:].sum() != mine.iloc[0]["총합계"]:
        sys.exit("လစဉ်စာရင်းထဲက မြန်မာ row မမှန်ပါ။")
    mine = mine.iloc[0]

    countries.sort(key=lambda c: -grand[c])
    visas.sort(key=lambda c: -vgrand[c])
    for r in regions:
        k = (r["sido"], r["name"])
        t, m, v = total.loc[k], male.loc[k], vtotal.loc[k]
        r["t"] = int(t["총합계"])
        r["m"] = [int(m["총합계"]), int(m["미얀마"])]       # ကျား: အားလုံး, မြန်မာ
        r["n"] = {i: int(t[c]) for i, c in enumerate(countries) if t[c]}
        r["v"] = {i: int(v[c]) for i, c in enumerate(visas) if v[c]}
        r["o"] = offices["area"]["|".join(k)]
    out = {**meta, "total": int(grand["총합계"]), "countries": countries,
           "sums": [int(grand[c]) for c in countries],
           "visas": visas, "vsums": [int(vgrand[c]) for c in visas],
           "myvisa": {"total": int(mine["총합계"]),
                      "n": sorted(([c, int(mine[c])] for c in nat.columns[4:] if mine[c]), key=lambda x: -x[1])},
           "notices": json.loads(NOTICES.read_text(encoding="utf-8")),
           "offices": offices["offices"], "checked": offices["checked"], "regions": regions}
    (ROOT / "web" / "data.js").write_text(
        "window.DATA=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"[OK] {meta['period']}: မြို့နယ် {len(regions)}, နိုင်ငံခြားသား {out['total']:,}, မြန်မာ {grand['미얀마']:,}, visa {len(visas)} မျိုး")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--update", action="store_true")
    if ap.parse_args().update:
        failed = []
        try:
            update_notices()
        except Exception as e:            # သံရုံးစာမျက်နှာ မရလည်း data ကို ဆက်လုပ်
            failed.append(f"သံရုံးကြေညာချက်: {e}")
        try:
            new, meta = update()
            meta["checked_on"] = today()  # web မှာ "နောက်ဆုံးစစ်ခဲ့တဲ့ရက်" အဖြစ်ပြ
            build(new, meta)              # စစ်ဆေးမှုအောင်မှ file ဟောင်းကို အစားထိုးတယ်
            for k, p in new.items():
                p.replace(FILES[k])
            META.write_text(json.dumps(meta), encoding="utf-8")
        except (Exception, SystemExit) as e:
            failed.append(f"လူဦးရေ data: {e}")
            build(FILES, json.loads(META.read_text(encoding="utf-8")))   # data ဟောင်းနဲ့ ဆက်သုံး
        if failed:
            sys.exit("[FAIL] " + " | ".join(failed))
    else:
        build(FILES, json.loads(META.read_text(encoding="utf-8")))
