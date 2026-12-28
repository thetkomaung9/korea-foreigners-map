"""
법무부 Excel (5.1 지역별 외국인 등록+거소, 국적별) -> web/data.js

  python build.py            data/source.xlsx ကိုသုံးပြီး web/data.js ပြန်ထုတ်
  python build.py --update   ဝန်ကြီးဌာန website က နောက်ဆုံးထွက် file ကို download ဆွဲပြီး ပြန်ထုတ်
"""
import argparse
import html
import json
import re
import sys
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).parent
XLSX = ROOT / "data" / "source.xlsx"
META = ROOT / "data" / "source.json"
SITE = "https://www.immigration.go.kr"
LIST = SITE + "/bbs/immigration/227/artclList.do"
TITLE = re.compile(r"지역별 외국인\s*\(등록\+거소\)\s*현황\s*\((\d{4})년\s*(\d{1,2})월말")
LINK = re.compile(r'<a[^>]*href="([^"]*)"[^>]*>(.*?)</a>', re.S)


def links(text):
    for href, label in LINK.findall(text):
        yield html.unescape(href), re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", label))).strip()


def find_post(text):
    for href, label in links(text):
        m = TITLE.search(label)
        if m and "artclView" in href:
            return SITE + href, f"{m[1]}-{int(m[2]):02d}"


def find_file(text):
    for href, label in links(text):
        if "download.do" in href and label.startswith("5.1"):
            return SITE + href


def update():
    import requests
    s = requests.Session()
    s.headers["User-Agent"] = "Mozilla/5.0"

    def get(url, **kw):
        r = s.get(url, timeout=60, **kw)
        r.raise_for_status()
        return r

    post = None
    for page in range(1, 6):
        post = find_post(get(LIST, params={"page": page}).text)
        if post:
            break
    if not post:
        sys.exit(f"နောက်ဆုံးစာရင်းကို ရှာမတွေ့ပါ။ {LIST} မှာ ကိုယ်တိုင်ကြည့်ပါ။")
    url, period = post
    file_url = find_file(get(url).text)
    if not file_url:
        sys.exit(f"5.1 file ကို ရှာမတွေ့ပါ: {url}")
    body = get(file_url).content
    if not body.startswith(b"PK"):
        sys.exit(f"xlsx file မဟုတ်ပါ: {file_url}")
    new = XLSX.with_suffix(".new.xlsx")
    new.write_bytes(body)
    return new, {"period": period, "url": url}


def build(path, meta):
    df = pd.read_excel(path, header=None)
    # header row = "시도" နဲ့ စတဲ့ row
    h = next((i for i in df.index if str(df.iat[i, 0]).strip() == "시도"), None)
    if h is None:
        sys.exit("'시도' header ကို ရှာမတွေ့ပါ။ file layout ပြောင်းသွားပုံရပါတယ်။")
    df.columns = [str(c).strip() for c in df.loc[h]]
    df = df.loc[h + 1:]
    for c in ("시도", "시군구", "성별"):
        df[c] = df[c].fillna("").astype(str).str.strip()
    countries = list(df.columns[4:])
    df[df.columns[3:]] = df[df.columns[3:]].apply(pd.to_numeric, errors="coerce").fillna(0).astype(int)

    grand = df[df["시도"] == "총합계"].iloc[0]
    rows = df[(df["시도"] != "총합계") & (df["시군구"] != "총계")]
    total = rows[rows["성별"] == "총계"].set_index(["시도", "시군구"])
    male = rows[rows["성별"] == "남성"].set_index(["시도", "시군구"])

    # --- စစ်ဆေးခြင်း: မကိုက်ရင် web data ကို မပြောင်းဘူး ---
    regions = json.loads((ROOT / "geo" / "regions.json").read_text(encoding="utf-8"))
    on_map, in_data = {(r["sido"], r["name"]) for r in regions}, set(total.index)
    if on_map != in_data:
        sys.exit(f"မြို့နယ်နာမည် မကိုက်ပါ။\n data မှာပဲရှိ: {sorted(in_data - on_map)}\n map မှာပဲရှိ: {sorted(on_map - in_data)}")
    if total.index.duplicated().any():
        sys.exit("မြို့နယ်နာမည် ထပ်နေပါတယ်။")
    for c in ["총합계"] + countries:
        if total[c].sum() != grand[c]:
            sys.exit(f"စုစုပေါင်း မကိုက်ပါ ({c}): {total[c].sum()} != {grand[c]}")
    if (total[countries].sum(axis=1) != total["총합계"]).any():
        sys.exit("နိုင်ငံအလိုက်ပေါင်းလဒ်က 총합계 နဲ့ မကိုက်ပါ။")

    countries.sort(key=lambda c: -grand[c])
    for r in regions:
        t, m = total.loc[(r["sido"], r["name"])], male.loc[(r["sido"], r["name"])]
        r["t"] = int(t["총합계"])
        r["m"] = [int(m["총합계"]), int(m["미얀마"])]       # ကျား: အားလုံး, မြန်မာ
        r["n"] = {i: int(t[c]) for i, c in enumerate(countries) if t[c]}
    out = {**meta, "total": int(grand["총합계"]), "countries": countries,
           "sums": [int(grand[c]) for c in countries], "regions": regions}
    (ROOT / "web" / "data.js").write_text(
        "window.DATA=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"[OK] {meta['period']}: မြို့နယ် {len(regions)}, နိုင်ငံခြားသား {out['total']:,}, မြန်မာ {grand['미얀마']:,}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--update", action="store_true")
    if ap.parse_args().update:
        new, meta = update()
        build(new, meta)              # စစ်ဆေးမှုအောင်မှ file ဟောင်းကို အစားထိုးတယ်
        new.replace(XLSX)
        META.write_text(json.dumps(meta), encoding="utf-8")
    else:
        build(XLSX, json.loads(META.read_text(encoding="utf-8")))
