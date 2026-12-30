# ကိုရီးယား နိုင်ငံခြားသား မြေပုံ

`web/index.html` ကို double-click နှိပ်ရင် ကိုယ့်စက်မှာ တန်းကြည့်လို့ရပါတယ်။

## Data update
    python3 -m venv venv && source venv/bin/activate
    pip install pandas openpyxl requests
    python build.py --update

- မြို့နယ်စာရင်း: သုံးလတစ်ခါထွက်။ နိုင်ငံ x visa: လစဉ်ထွက်။ သံရုံးကြေညာချက်: နေ့စဉ်စစ်။
- `build.py` က စုစုပေါင်းနဲ့ မြို့နယ်နာမည်တွေကို စစ်ပြီး မကိုက်ရင် web ကို မပြောင်းဘဲ ရပ်ပါတယ်။

### ကိုယ်တိုင် စစ်ပြင်ရမယ့်အရာများ (auto-update မပါ)
- `geo/make_offices.py`: လဝကရုံး လိပ်စာ၊ ဖုန်း၊ တာဝန်ခံဒေသ (immigration.go.kr/immigration/2057~2061)။ ပြင်ပြီး `python geo/make_offices.py && python build.py`
- `geo/make_schools.py`: ECU (VCL) / e-visa ကျောင်းစာရင်း။ နှစ်တိုင်း ဖေဖော်ဝါရီမှာ 교육부 စာရင်းအသစ်ထွက်ရင် ပြင်ပြီး `pip install pyproj && python geo/make_schools.py`
- `geo/make_stations.py`: ကျောင်း → အနီးဆုံးဘူတာ/KTX (ကား km၊ မိနစ်၊ လမ်းလျှောက်) → `web/stations.js`။ `data/station_routes.json`, `data/campus_routes.json` က OSRM နဲ့ ကြိုတွက်ထားတာ (2026-12-30၊ ကားကြပ်ချိန် မပါ)
- `web/schoolmap.js`: မြို့နယ်အလိုက် ကျောင်းရှာရန် (D-4, D-2, ECU)
- `web/sos.js`: ပြဿနာအလိုက် အကူအညီ လမ်းညွှန် (2026-12-30 စစ်ထား; အချက်အလက်ပေါက်ကြားမှု သတိပေးစာက 2027-03-01 မှာ အလိုအလျောက် ပျောက်မယ်)
- `web/help.js`: visa အမှတ်ဇယား (E-7-4, F-2-7)၊ ကျောင်းသားစာရွက်စာရင်း၊ ရက်စွဲ၊ TB ဆေးရုံ၊ ကိုရီးယားစာကြောင်းများ။ E-7-4 ဇယားကို နှစ်တိုင်း ဇန်နဝါရီမှာ၊ ကျောင်းသားရက်စွဲကို စာသင်နှစ်တိုင်း ပြင်ပါ
- `web/index.html`: အလုပ်၊ အိမ်ငှား၊ ဖုန်းနံပါတ် စာမျက်နှာများ (2026-12-29 စစ်ထားသည်)

## Vercel
1. ဒီ folder ကို GitHub repo အဖြစ် push လုပ်ပါ။
2. vercel.com > Add New > Project > repo ကို Import > Deploy (setting ပြင်စရာမလို၊ `vercel.json` ပါပြီးသား)။
3. GitHub repo > Actions > Update data > Run workflow ကို တစ်ခါနှိပ်စမ်းပါ။ အဲဒီနောက် နေ့တိုင်း သူ့ဘာသာစစ်ပြီး data အသစ်ရှိရင် Vercel က ပြန် deploy လုပ်ပါမယ်။
4. Own domain: Vercel project > Settings > Domains မှာ ထည့်ပါ။

## Source
- လူဦးရေ: 법무부 출입국·외국인정책본부, 지역별 외국인(등록+거소) 현황, 출입국외국인정책 통계월보 — 공공누리 제4유형 (출처표시, 상업적 이용금지, 변경금지)
- တက္ကသိုလ်တည်နေရာ: 교육부 대학교 주소기반 좌표정보 (data.go.kr 15138981)
- ဘူတာ: 국가철도공단 도시철도역사정보 (2026.6.30) + © OpenStreetMap contributors (ODbL)၊ လမ်းကြောင်း: OSRM
- နယ်နိမိတ်: 통계청 SGIS (공공누리 제1유형), 가공 vuski/admdongkor (CC BY 4.0), https://github.com/vuski/admdongkor — ရိုးရှင်းအောင် ပြုပြင်ထား

## App (PWA) နဲ့ AI အကူ
- `web/manifest.webmanifest`, `web/sw.js`, `web/icons/`: Home Screen မှာ ထည့်လို့ရ၊ internet မရှိလည်း နောက်ဆုံးမြင်ခဲ့တာ ပေါ်မယ်။ ဖိုင်အသစ်တိုးရင် `sw.js` ရဲ့ `SHELL` မှာ ထည့်ပါ။
- `api/chat.mjs`: Google Gemini ကို ခေါ်တဲ့ server။ Vercel → Settings → Environment Variables မှာ `GEMINI_API_KEY` ထည့်မှ ခလုတ်ပေါ်မယ်။ ဖျက်လိုက်ရင် ပိတ်သွားမယ်။ **key ကို code/GitHub ထဲ မထည့်ပါနဲ့။**
- `api/facts.mjs`: AI သုံးခွင့်ရှိတဲ့ အချက်အလက်။ website စာမျက်နှာ ပြင်ရင် ဒါကိုလည်း ပြင်ပါ။
- `CHAT_MODELS` (မထည့်လည်းရ): model နာမည်များ၊ comma ခြား။
