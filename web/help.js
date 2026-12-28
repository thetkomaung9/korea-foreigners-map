/* Visa points, new-student checklist and Korean help. Checked against the sources named on each page on 2026-12-29. */
{
const $=i=>document.getElementById(i),f=n=>n.toLocaleString('en-US'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mem=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('kfm-'+k));localStorage.setItem('kfm-'+k,JSON.stringify(v))}catch{return null}};
const kst=()=>new Date(Date.now()+9*36e5).toISOString().slice(0,10);
const field=(id,label,opts,v)=>`<label class="fld">${label}<select id="${id}">${opts.map(([t],i)=>`<option value="${i}"${i===(v??0)?' selected':''}>${t}</option>`).join('')}</select></label>`;
const tick=(id,label,on)=>`<label class="tick"><input type="checkbox" id="${id}"${on?' checked':''}><span>${label}</span></label>`;

/* ---------- points ---------- */
const E74={
 basic:[['yrs','E-9, E-10, H-2 နဲ့ နောက်ဆုံး ၁၀ နှစ်အတွင်း စုစုပေါင်း ၄ နှစ်အထက် နေပြီးပြီ <small>(ဆိုးလ်ဒေသပြင်ပမှာ ၃ နှစ်အထက်နေပြီး 광역지자체 ထောက်ခံစာရှိရင်လည်း ရ)</small>'],['co','အခုကုမ္ပဏီမှာ ၁ နှစ်အထက် လုပ်ပြီး ကုမ္ပဏီက ထောက်ခံပေးမယ် <small>(+50)</small>'],['pay','နောက် ၂ နှစ်အထက် စာချုပ်၊ တစ်နှစ်လစာ ဝမ် သိန်း ၂၆၀ အထက် <small>(စိုက်ပျိုးမွေးမြူရေး၊ ငါးဖမ်း သိန်း ၂၅၀)</small>']],
 inc:[['ဝမ် သိန်း ၂၅၀ အောက်',0],['သိန်း ၂၅၀ – ၃၀၀',50],['သိန်း ၃၀၀ – ၃၅၀',65],['သိန်း ၃၅၀ – ၄၀၀',80],['သိန်း ၄၀၀ – ၄၅၀',95],['သိန်း ၄၅၀ – ၅၀၀',110],['သိန်း ၅၀၀ အထက်',120],['သိန်း ၂၄၀ – ၂၅၀ (စိုက်ပျိုး/ငါးဖမ်းသာ)',50]],
 kor:[['မရှိသေး',0],['TOPIK 2 / KIIP ၂ ဆင့်ပြီး / 사전평가 41–60',50],['TOPIK 3 / KIIP ၃ ဆင့်ပြီး / 61–80',80],['TOPIK 4+ / KIIP ၄ ဆင့်ပြီး / 81+',120]],
 age:[['19 – 26 နှစ်',40],['27 – 33 နှစ်',60],['34 – 40 နှစ်',30],['41 နှစ်အထက်',10]],
 plus:[['gov','ဝန်ကြီးဌာန သို့ 광역지자체 (မြို့တော်/ပြည်နယ်) ထောက်ခံစာ <small>(နှစ်ခုရှိလည်း တစ်ခုပဲတွက်)</small>',30],['stay','အခုကုမ္ပဏီမှာ ၃ နှစ်အထက် ဆက်တိုက်လုပ်',20],['rural','လူဦးရေကျဒေသ သို့ 읍·면 မှာ ၃ နှစ်အထက် အလုပ်လုပ်',20],['cert','ကိုရီးယားလိုင်စင် (기능사 အထက်) သို့ ကိုရီးယားဘွဲ့',20],['drive','ကိုရီးယား ယာဉ်မောင်းလိုင်စင်',10]],
 minus:[['m1','ဝမ် ၁၀ သိန်းအောက် ဒဏ်ငွေ (벌금)',[0,5,10,20]],['m2','အခွန်ကြွေးကြောင့် visa ကန့်သတ်ခံရ',[0,5,10,15]],['m3','လဝကဥပဒေချိုးဖောက် (과태료 အပါ)',[0,5,10,15]]],
 out:['ဝမ် ၁၀ သိန်းအထက် ဒဏ်ငွေ ကျဖူး','အခွန်မပေးရသေး (ပေးပြီးရင် လျှောက်လို့ရ)','လဝကဥပဒေ ၄ ကြိမ်အထက် ချိုးဖောက်','visa မဲ့ ၃ လအထက် နေဖူး']};
const F27={
 grp:[['မသေချာပါ / ဘယ်အုပ်စုမှ မဝင်',0],['ကိုရီးယားမာစတာ/ဒေါက်တာဘွဲ့ရပြီး ၅ နှစ်အတွင်း ပညာရှင်အလုပ်ရ',1],['D-5~D-9, E-1~E-7-1 နဲ့ ၃ နှစ်ဆက်တိုက်နေ (ဝင်ငွေ သိန်း ၄၀၀ အထက်ဆို ၃ နှစ် မလို)',1],['KOSPI/KOSDAQ ကုမ္ပဏီမှာ မန်နေဂျာ/ပညာရှင်',1],['နည်းပညာမြင့်လုပ်ငန်း၊ ဝင်ငွေ GNI ၁.၅ ဆအထက်',1]],
 age:[['18 – 24 နှစ်',23],['25 – 29 နှစ်',25],['30 – 34 နှစ်',23],['35 – 39 နှစ်',20],['40 – 44 နှစ်',12],['45 – 50 နှစ်',8],['51 နှစ်အထက်',3]],
 edu:[['ဒီပလိုမာ (전문학사)',10],['ဒီပလိုမာ – သိပ္ပံ/အင်ဂျင်နီယာ',15],['ဘွဲ့ (학사)',15],['ဘွဲ့ – သိပ္ပံ/အင်ဂျင်နီယာ သို့ ၂ ဘွဲ့',17],['မာစတာ',17],['မာစတာ – သိပ္ပံ/အင်ဂျင်နီယာ သို့ ၂ ဘွဲ့',20],['ဒေါက်တာ',20],['ဒေါက်တာ – သိပ္ပံ/အင်ဂျင်နီယာ သို့ ၂ ဘွဲ့',25]],
 kor:[['မရှိသေး',0],['TOPIK 1 / KIIP 1',3],['TOPIK 2 / KIIP 2',5],['TOPIK 3 / KIIP 3',10],['TOPIK 4 / KIIP 4',15],['TOPIK 5–6 / KIIP 5',20]],
 inc:[['ဝင်ငွေမရှိ / အနည်းဆုံးလစာအောက်',0],['အနည်းဆုံးလစာ – သိန်း ၃၀၀',10],['သိန်း ၃၀၀ – ၄၀၀',30],['သိန်း ၄၀၀ – ၅၀၀',40],['သိန်း ၅၀၀ – ၆၀၀',45],['သိန်း ၆၀၀ – ၇၀၀',50],['သိန်း ၇၀၀ – ၈၀၀',53],['သိန်း ၈၀၀ – ၉၀၀',56],['သိန်း ၉၀၀ – ၁၀၀၀',58],['သိန်း ၁၀၀၀ အထက်',60]],
 deg:[['မရှိ',0],['ကိုရီးယား ဘွဲ့',5],['ကိုရီးယား မာစတာ',7],['ကိုရီးယား ဒေါက်တာ',10],['ကမ္ဘာ့ထိပ်တန်းတက္ကသိုလ် ဘွဲ့ (QS 500 / THE 200)',15],['ထိပ်တန်း မာစတာ',20],['ထိပ်တန်း ဒေါက်တာ',30]],
 vol:[['မရှိ',0],['၁ နှစ်အထက် (၆ ကြိမ်၊ ၅၀ နာရီ)',1],['၂ နှစ်အထက် (၁၂ ကြိမ်၊ ၁၀၀ နာရီ)',5],['၃ နှစ်အထက် (၁၈ ကြိမ်၊ ၁၅၀ နာရီ)',7]],
 imm:[['မရှိ',0],['ဝမ် ၅ – ၁၀ သိန်း ဒဏ်ငွေ',10],['ဝမ် ၁၀ – ၃၀ သိန်း',20],['ဝမ် သိန်း ၃၀ အထက် / ထွက်ခွာမိန့်',30]],
 crim:[['မရှိ',0],['ဝမ် သိန်း ၂၀ အောက် 벌금',20],['ဝမ် သိန်း ၂၀ – ၃၀',30],['ဝမ် သိန်း ၃၀ အထက် (၃ နှစ်ကျော်)',40]]};
let P=Object.assign({k:'e',e:{inc:1,kor:1,age:0,yrs:0,co:0,pay:0},f:{age:1,edu:4,kor:4,inc:2,deg:2}},mem('points')||{});
const row=(a,b,ok)=>`<div class="req ${ok?'ok':'no'}"><b>${ok?'✓':'✕'}</b><span>${a}</span><strong>${b}</strong></div>`;
const meter=(n,need,max)=>`<div class="meter"><i style="width:${Math.max(0,Math.min(100,n/max*100))}%"></i><em style="left:${need/max*100}%"></em></div>`;
function e74(){
  const s=P.e,v=(k)=>E74[k][s[k]||0][1],inc=v('inc'),kor=v('kor'),age=v('age'),co=s.co?50:0;
  const plus=E74.plus.reduce((a,[k,,n])=>a+(s[k]?n:0),0),minus=E74.minus.reduce((a,[k,,n])=>a+n[s[k]||0],0),total=inc+kor+age+co+plus-minus,noK=total-kor;
  const defer=kst()<='2026-12-31',out=E74.out.some((_,i)=>s['x'+i]),base=s.yrs&&s.co&&s.pay&&!out&&inc>=50,ok=base&&kor>=50&&total>=200,okD=defer&&base&&kor<50&&noK>=150;
  const tips=[];
  if(!ok){
    if(!s.co)tips.push('ကုမ္ပဏီထောက်ခံစာက မဖြစ်မနေလိုပြီး +50 ရပါတယ်။');
    const K=E74.kor[(s.kor||0)+1];if(K)tips.push(`ကိုရီးယားစာ နောက်တစ်ဆင့် (${K[0].split(' / ')[0]}) ရရင် <b>+${K[1]-kor}</b>`);
    for(const [k,t,n] of E74.plus)if(!s[k]&&(k==='drive'||k==='cert'||k==='gov'))tips.push(`${t.replace(/ <small>.*/,'')} ရရင် <b>+${n}</b>`);
  }
  $('pres').innerHTML=`<div class="score"><strong>${total}</strong><span>/ 300 · လိုတာ <b>200</b></span></div>${meter(total,200,300)}
<p class="verdict ${ok||okD?'ok':'no'}">${ok?'အခြေခံစည်းမျဉ်းနဲ့ ကိုက်ပါတယ်':okD?'ကိုရီးယားစာမပါဘဲ ကာလတိုခွင့်ပြုချက်နဲ့ ကိုက်နိုင်ပါတယ်':total>=200&&!base?'အမှတ်ပြည့်ပေမဲ့ အခြေခံစည်းမျဉ်း မပြည့်သေးပါ':'မပြည့်သေးပါ'+(total<200?` (${200-total} မှတ် လို)`:'')}</p>
${row('နေထိုင်မှု ၄ နှစ်','',s.yrs)}${row('ကုမ္ပဏီ ၁ နှစ် + ထောက်ခံစာ','+'+co,s.co)}${row('စာချုပ် ၂ နှစ် + လစာ','',s.pay)}${row('ဝင်ငွေ (အနည်းဆုံး 50)',inc,inc>=50)}${row('ကိုရီးယားစာ (အနည်းဆုံး 50)',kor,kor>=50)}${row('တားမြစ်ချက် မရှိ','',!out)}
<p class="dim">အသက် ${age} · အပိုမှတ် ${plus} · နုတ်မှတ် −${minus}</p>${tips.length?`<h2>အမှတ်တိုးဖို့</h2><ul>${tips.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}`;
}
function f27(){
  const s=P.f,v=k=>F27[k][s[k]||0][1],b=v('age')+v('edu')+v('kor')+v('inc'),raw=v('deg')+v('vol')+(s.kiip?10:0)+(s.rec?20:0),plus=Math.min(40,raw),minus=v('imm')+v('crim'),total=b+plus-minus,g=v('grp');
  const tips=[];if(total<80){const K=F27.kor[(s.kor||0)+1];if(K)tips.push(`${K[0]} ရရင် <b>+${K[1]-v('kor')}</b>`);if(!s.kiip&&raw<40)tips.push(`KIIP ၅ ဆင့် ပြီးရင် အပိုမှတ် <b>+${Math.min(10,40-raw)}</b>`);const I=F27.inc[(s.inc||0)+1];if(I)tips.push(`ဝင်ငွေ ${I[0]} ဖြစ်ရင် <b>+${I[1]-v('inc')}</b>`)}
  $('pres').innerHTML=`<div class="score"><strong>${total}</strong><span>/ 170 · လိုတာ <b>80</b></span></div>${meter(total,80,170)}
<p class="verdict ${total>=80&&g?'ok':'no'}">${total>=80?(g?'အမှတ်နဲ့ အုပ်စု ကိုက်ပါတယ်':'အမှတ်ပြည့်ပေမဲ့ လျှောက်ခွင့်ရှိတဲ့ အုပ်စုထဲ ဝင်ဖို့ လိုပါသေးတယ်'):`မပြည့်သေးပါ (${80-total} မှတ် လို)`}</p>
${row('လျှောက်ခွင့်ရှိတဲ့ အုပ်စု','',g)}<p class="dim">အခြေခံ ${b} · အပိုမှတ် ${plus}${raw>40?' (အများဆုံး 40)':''} · နုတ်မှတ် −${minus}</p>${tips.length?`<h2>အမှတ်တိုးဖို့</h2><ul>${tips.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}`;
}
function points(){
  const e=P.k==='e',s=e?P.e:P.f;
  $('box-points').innerHTML=`<div class="seg pair"><button id="pk-e" aria-pressed="${e}">E-7-4 (အလုပ်သမား)</button><button id="pk-f" aria-pressed="${!e}">F-2-7 (ပညာရှင်)</button></div>`+(e?
`<p>E-9, E-10, H-2 ကနေ မိသားစုခေါ်လို့ရတဲ့ <b>ကျွမ်းကျင်အလုပ်သမား visa</b> ကို ပြောင်းဖို့ အမှတ်ပါ။ ဖြည့်လိုက်တာနဲ့ အောက်မှာ အမှတ်ပေါ်ပါမယ်။</p>
<h2>အခြေခံ (အားလုံးလို)</h2>${E74.basic.map(([k,t])=>tick('p-'+k,t,s[k])).join('')}
<h2>အမှတ်</h2>${field('p-inc','နောက်ဆုံး ၂ နှစ် ပျမ်းမျှ တစ်နှစ်ဝင်ငွေ (소득금액증명)',E74.inc,s.inc)}${field('p-kor','ကိုရီးယားစာ',E74.kor,s.kor)}${field('p-age','အသက်',E74.age,s.age)}
<h2>အပိုမှတ်</h2>${E74.plus.map(([k,t,n])=>tick('p-'+k,`${t} <b>+${n}</b>`,s[k])).join('')}
<details><summary>နုတ်မှတ်နဲ့ တားမြစ်ချက်</summary>${E74.minus.map(([k,t,n])=>field('p-'+k,t,n.map((x,i)=>[i?`${i===3?'၃ ကြိမ်အထက်':i===2?'၂ ကြိမ်':'၁ ကြိမ်'} (−${x})`:'မရှိ']),s[k])).join('')}<p>အောက်ကတစ်ခုခု ရှိရင် လျှောက်လို့မရပါ:</p>${E74.out.map((t,i)=>tick('p-x'+i,t,s['x'+i])).join('')}</details>`:
`<p>ကိုရီးယားမှာ ဘွဲ့ရပြီး အလုပ်ရသူ၊ ပညာရှင် visa နဲ့ နေသူတွေအတွက် <b>အလုပ်လွတ်လပ်စွာရွေးလို့ရတဲ့ နေထိုင်ခွင့်</b>ပါ။ E-7-4 နဲ့ နေသူတွေ ဒီအုပ်စုထဲ မပါပါ။</p>
${field('p-grp','ကိုယ်ဘယ်အုပ်စုလဲ',F27.grp,s.grp)}${field('p-age','အသက်',F27.age,s.age)}${field('p-edu','အမြင့်ဆုံးပညာ',F27.edu,s.edu)}${field('p-kor','ကိုရီးယားစာ',F27.kor,s.kor)}${field('p-inc','တစ်နှစ်ဝင်ငွေ (ဝမ်၊ 소득금액증명)',F27.inc,s.inc)}
<h2>အပိုမှတ် (အများဆုံး 40)</h2>${field('p-deg','ဘွဲ့ရတဲ့ကျောင်း',F27.deg,s.deg)}${field('p-vol','လူမှုကူညီရေး (봉사활동)',F27.vol,s.vol)}${tick('p-kiip','KIIP ၅ ဆင့် ပြီးပြီ <b>+10</b>',s.kiip)}${tick('p-rec','ဝန်ကြီးဌာန ထောက်ခံစာ <b>+20</b>',s.rec)}
<details><summary>နုတ်မှတ်</summary>${field('p-imm','လဝကဥပဒေချိုးဖောက်',F27.imm,s.imm)}${field('p-crim','ရာဇဝတ်ဒဏ်ငွေ',F27.crim,s.crim)}<p>၃ နှစ်အတွင်း ဝမ် သိန်း ၃၀ အထက် ဒဏ်ငွေ၊ ၅ နှစ်အတွင်း ထောင်ဒဏ် (ဆိုင်းငံ့အပါ)၊ စာရွက်အတု တင်ဖူးရင် လျှောက်လို့မရပါ။</p></details>`)+
`<div id="pres" class="result" aria-live="polite"></div>`+(e?
`${kst()<='2026-12-31'?'<div class="warn"><b>၂၀၂၆ ဒီဇင်ဘာ ၃၁ နောက်ဆုံး:</b> ကိုရီးယားစာမပါဘဲ ကျန်တာ 150 မှတ်ပြည့်ရင် လျှောက်ခွင့်ပေးတဲ့ ကာလတိုအစီအစဉ် ကုန်ပါမယ်။ ပထမ visa တိုးချိန် (၂ နှစ်) မတိုင်ခင် ကိုရီးယားစာ ဖြည့်ရပါမယ်။</div>':'<div class="warn">ဒီဇယားက ၂၀၂၆ အတွက်ပါ။ ၂၀၂၇ စည်းမျဉ်းကို HiKorea မှာ အတည်ပြုပါ။</div>'}
<p>၂၀၂၆ အောက်တိုဘာမှာ တရားရေးဝန်ကြီးဌာနက ကုမ္ပဏီတစ်ခုတည်းမှာ ကြာကြာလုပ်သူကို အပိုမှတ်တိုးပေးဖို့ ပြင်မယ်လို့ ကြေညာထားပါတယ်။</p>
<h2>လိုတဲ့စာရွက်များ</h2><ul><li>외국인등록증 နဲ့ passport</li><li>소득금액증명 (အခွန်ရုံး သို့ hometax.go.kr၊ နောက်ဆုံး ၂ နှစ်)</li><li>TOPIK / KIIP လက်မှတ်</li><li>အလုပ်စာချုပ်၊ ကုမ္ပဏီထောက်ခံစာ၊ 사업자등록증</li><li>အပိုမှတ်အထောက်အထား (လိုင်စင်၊ ထောက်ခံစာ)</li></ul>
<p class="dim">အရင်းအမြစ်: 법무부 <a href="https://www.moj.go.kr/bbs/moj/182/495359/download.do">2026.6.1 E-7-4 점수표</a>, <a href="https://www.moj.go.kr/bbs/moj/182/500970/download.do">2026.10.22 ပြင်ဆင်မှု</a></p>`:
`<p class="dim">အရင်းအမြစ်: <a href="https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000266296">법무부고시 제2025-408호</a> (2025.10.24 အသက်ဝင်)။ လိုအပ်ချက်အသေးစိတ်ကို HiKorea မှာ အတည်ပြုပါ။</p>`)+
`<div class="warn">ဒါက ကိုယ်တိုင်စမ်းတွက်ဖို့ပဲ ဖြစ်ပါတယ်။ အမှတ်ပြည့်တိုင်း visa မရပါ၊ လဝကရုံးက ဆုံးဖြတ်ပါတယ်။ 1345 မှာ မြန်မာလို မေးပါ။</div><a class="btn go" href="https://www.hikorea.go.kr">HiKorea</a><a class="btn" href="#korean">ကိုရီးယားစာ သင်ရန်</a>`;
  const go=()=>{P.k==='e'?e74():f27();mem('points',P)};
  $('box-points').querySelectorAll('select,input').forEach(x=>x.onchange=()=>{(P.k==='e'?P.e:P.f)[x.id.slice(2)]=x.type==='checkbox'?+x.checked:+x.value;go()});
  $('pk-e').onclick=()=>{P.k='e';points();$('pk-e').focus()};$('pk-f').onclick=()=>{P.k='f';points();$('pk-f').focus()};go();
}

/* ---------- new students ---------- */
const BANK=l=>`<b>ငွေကြေးအထောက်အထား ၂ စုံ</b>: ဘဏ်စာအုပ်မိတ္တူ၊ လက်ကျန်ငွေစာ၊ ၆ လအထက် ငွေဝင်/ထွက်မှတ်တမ်း မူရင်း။ လျှောက်ခင် ရက် ၃၀ အတွင်း ထုတ်ထားရမယ်၊ လက်ကျန်စာရက်စွဲနဲ့ မှတ်တမ်းနောက်ဆုံးရက် တူရမယ်။ လိုတဲ့ငွေ (တစ်နှစ်): <b>ဆိုးလ်ဒေသ ဝမ် ${l?'သိန်း ၂၀၀':'သိန်း ၁၀၀'}</b>၊ <b>ကျန်ဒေသ ဝမ် ${l?'သိန်း ၁၆၀':'သိန်း ၈၀'}</b>`;
const EDU={0:'<b>အထက်တန်းအောင်လက်မှတ်၊ တက္ကသိုလ်ဝင်တန်းအောင်လက်မှတ်နဲ့ အမှတ်စာရင်း</b>',1:'<b>ဘွဲ့လက်မှတ်</b> (အမှတ်စာရင်း မလို)',2:'<b>မာစတာဘွဲ့လက်မှတ်</b> (အမှတ်စာရင်း မလို)'};
const LV=[['D-4 ဘာသာစကားသင်တန်း'],['D-2 ဒီပလိုမာ / ဘွဲ့'],['D-2 မာစတာ'],['D-2 ဒေါက်တာ']];
const CERT='건국대 건양대 경북대 경성대 경희대 계명대 고려대 단국대 덕성여대 동국대 부산대 부산외대 서경대 서울시립대 서울신학대 서울여대 선문대 성결대 성균관대 성신여대 세종대 숙명여대 아주대 울산과학기술원 이화여대 인하대 제주대 중부대 중앙대 충남대 포항공대 한국항공대 한성대 한양대 홍익대 경복대 울산과학대 인하공업전문대'.split(' ');
let Q=Object.assign({lv:1,cert:0,par:1,low:0,done:{}},mem('student')||{});
function student(){
  const d2=Q.lv>0,L=[
   ['form','<b>visa လျှောက်လွှာ</b> (သံရုံးပုံစံ 붙임 1-1၊ ဓာတ်ပုံကပ်)။ ဖုန်း၊ email၊ မိသားစု၊ အလုပ်၊ ကိုရီးယားရောက်ဖူးမှု ကွက်လပ်မထားပါနဲ့'],
   ['pass','<b>Passport</b> (သက်တမ်း ၆ လအထက်ကျန်) + မိတ္တူ'],
   ['adm','<b>표준입학허가서</b> (ကျောင်းဝင်ခွင့်စာ) မိတ္တူ၊ သက်တမ်းအတွင်း။ <b>ဒါမပါရင် လျှောက်လွှာ လက်မခံပါ</b>'],
   ['biz','<b>ကျောင်းရဲ့ 사업자등록증</b> သို့ 고유번호증 မိတ္တူ (ကျောင်းက ပေးမယ်)'],
   ['edu',EDU[Math.max(0,Q.lv-1)]+(Q.lv===0?'၊ ဘွဲ့ရပြီးသူက ဘွဲ့လက်မှတ်ပါ ထပ်တင်':'')+'၊ မူရင်း + မိတ္တူ ၂ စုံ + အင်္ဂလိပ်ဘာသာပြန် notary']];
  if(!Q.cert){L.push(['bank',BANK(d2)]);if(Q.par)L.push(['par','မိဘဘဏ်စာရင်းဆိုရင် <b>မိဘမှတ်ပုံတင်မိတ္တူ + အလုပ်အထောက်အထား</b>။ ဝန်ထမ်း: အလုပ်ထောက်ခံစာမူရင်း၊ SSB ကတ်မိတ္တူ၊ ကုမ္ပဏီ DICA extract (၁ လအတွင်း)။ လုပ်ငန်းရှင်: မှတ်ပုံတင်/လိုင်စင်၊ DICA extract၊ ဝင်ငွေခွန်စာ (မိတ္တူ + notary)'])}
  if(!d2)L.push(['plan','<b>သင်တန်းအစီအစဉ်နဲ့ လုပ်ငန်းဆောင်ရွက်မှုစာ</b> (연수계획, 운영현황)၊ ကျောင်းက ပေးမယ်']);
  L.push(['tb','<b>အဆုတ်ရောဂါ (TB) ဆေးစစ်လက်မှတ် မူရင်း</b>၊ သံရုံးသတ်မှတ်ဆေးရုံကသာ'],['nrc','<b>မှတ်ပုံတင် (NRC)</b> မူရင်း + မိတ္တူ + အင်္ဂလိပ် notary'],['fam','<b>အိမ်ထောင်စုစာရင်း</b> မိတ္တူ + အင်္ဂလိပ် notary (မွေးနေ့တွေ ခရစ်နှစ်နဲ့)']);
  if(d2&&Q.low)L.push(['lang',`<b>ကိုရီးယားစာလက်မှတ်</b>: ဒီပလိုမာ TOPIK 3၊ ဘွဲ့/မာစတာ/ဒေါက်တာ TOPIK 4 (သို့ KIIP / 세종학당 တူညီတဲ့အဆင့်)`]);
  const n=L.filter(x=>Q.done[x[0]]).length,t=kst();
  const when=d2?[['2026-12-14','2027-01-28','D-2 နံပါတ်စာရွက်ယူရန်: သံရုံးဂိတ်ရှေ့မှာ တနင်္လာ–ကြာသပတေး မနက် ၉–၁၂၊ ညနေ ၂–၄ နာရီ']]:
   [['2026-11-13','2026-12-23','D-4 online ကြိုတင်စာရင်းသွင်း (အကြိမ် ၅ ကြိမ်)'],['2026-12-11','2027-01-27','D-4 လျှောက်လွှာတင်: ကိုယ်ရထားတဲ့ရက်မှာသာ၊ မနက် ၉–၁၀ နာရီ။ မသွားနိုင်ရင် ထပ်မရပါ']];
  $('box-student').innerHTML=`<div class="fields">${field('s-lv','ဘာတက်မှာလဲ',LV,Q.lv)}</div>
${tick('s-cert',`ကျောင်းက <b>ECU (우수 인증대)</b> စာရင်းထဲ ပါတယ် <small>(ငွေကြေးအထောက်အထား မလို)</small>`,Q.cert)}<p><a href="#schools">ECU ကျောင်းမြေပုံမှာ ကိုယ့်ကျောင်း VCL / e-visa ရမရ ကြည့်ရန်</a></p><details><summary>우수 인증대 ကျောင်းစာရင်း ကြည့်ရန်</summary><p>${CERT.join(', ')} နဲ့ 대학원대학 အချို့ (2026.10 သံရုံးစာရင်း)</p></details>
${Q.cert?'':tick('s-par','မိဘရဲ့ ဘဏ်စာရင်းကို သုံးမယ်',Q.par)}${d2?tick('s-low','ကျောင်းက 하위대학 / 컨설팅대 / 비자제한대 ဖြစ်တယ် <small>(ကျောင်းကို မေးပါ)</small>',Q.low):''}
<h2>ပြင်ဆင်ရမယ့် စာရွက်စာတမ်း (${n}/${L.length})</h2><div class="meter"><i style="width:${n/L.length*100}%"></i></div>
${L.map(([k,h])=>tick('d-'+k,h,Q.done[k])).join('')}
<div class="warn"><b>စာရွက်စည်းမျဉ်း:</b> အင်္ဂလိပ် သို့ ကိုရီးယားလို ဖြစ်ရမယ်၊ မဟုတ်ရင် အင်္ဂလိပ် notary ပါရမယ်။ မိတ္တူ A4 အရောင်၊ တစ်ဖက်တည်း။ ၃ လအတွင်း ထုတ်ထားတာသာ။ Agent သုံးရင် agent ရဲ့ လုပ်ငန်းလိုင်စင်မိတ္တူပါ တင်ရမယ်။</div>
<h2>၂၀၂၇ မတ်လ စာသင်နှစ် ရက်စွဲများ (ရန်ကုန် ကိုရီးယားသံရုံး)</h2>${when.map(([a,b,x])=>`<div class="req ${t<=b?'ok':'no'}"><b>${t<a?'…':t<=b?'●':'✕'}</b><span>${a} – ${b}<br>${x}</span><strong>${t<a?'မစသေး':t<=b?'ဖွင့်ထား':'ပိတ်ပြီး'}</strong></div>`).join('')}
<p>${d2?'':'visa စစ်ဆေးချိန် အလုပ်လုပ်ရက် ၃၀ လောက်ပါ။ '}ဘွဲ့/အောင်လက်မှတ် အစစ်အမှန်စစ်ဆေးရင် <b>၂ လထက်</b> ကြာနိုင်လို့ စောစောလျှောက်ပါ။ 사증발급인정서 (visa ခွင့်ပြုနံပါတ်) ရထားလည်း သံရုံးက ထပ်စစ်နိုင်ပါတယ်။</p>
<h2>သံရုံး ကြေညာချက်အသစ်များ</h2><p class="dim">နေ့စဉ်စစ်သည်၊ နောက်ဆုံး ${esc(DATA.notices.checked)}</p>${DATA.notices.items.slice(0,6).map(x=>`<a class="news" href="${esc(x.u)}"><span class="dim">${esc(x.d)}${/D-4|어학연수/.test(x.t)?' · D-4':''}${/D-2|유학/.test(x.t)?' · D-2':''}${/위조|허위|부정/.test(x.t)?' · အတုသတိပေး':''}${/포털/.test(x.t)?' · visa portal':''}</span>${esc(x.t)}</a>`).join('')}
<h2>TB ဆေးစစ်ဆေးရုံ (2026.4)</h2><ul><li>Nine Star Polyclinic, ကျောက်တံတား၊ ရန်ကုန်: 01-245014 (၃၇,၀၀၀ ကျပ်ခန့်)</li><li>Sakura Hospital, စမ်းချောင်း၊ ရန်ကုန်: 09-793437200 (၃၈,၀၀၀)</li><li>Mandalar Hospital, မန္တလေး: 09-796188100 (၅၇,၀၀၀)</li><li>Bawga Theiddhi, နေပြည်တော်: 067-432362 (၆၅,၀၀၀)</li></ul><p class="dim">သွားခင် ဖုန်းဆက်ပါ၊ ဈေးပြောင်းနိုင်ပါတယ်။</p>
<h2>ကိုရီးယားရောက်ရင်</h2><ol class="steps"><li><b>ရက် ၉၀ အတွင်း</b> 외국인등록 (မှတ်ပုံတင်) လုပ်ပါ။ <a href="#office">ကိုယ့်လဝကရုံး</a></li><li>အိမ်ပြောင်းရင် <b>၁၅ ရက်အတွင်း</b> လိပ်စာတင်ပါ။ <a href="#home">အိမ်ငှားလမ်းညွှန်</a></li><li>အချိန်ပိုင်းအလုပ် မလုပ်ခင် ခွင့်ပြုချက်ယူပါ။ <a href="#work">အလုပ်</a></li><li>KIIP နဲ့ ကိုရီးယားစာ စသင်ပါ။ နောင် visa ပြောင်းဖို့ အမှတ်ရပါတယ်။ <a href="#korean">ကိုရီးယားစာ</a></li></ol>
<div class="warn"><b>Agent သတိ:</b> "visa သေချာပေါက်ရမယ်" ဆိုတာ မမှန်ပါ။ စာရွက်အတုတင်ရင် visa ငြင်းခံရပြီး နောက်လည်း ခက်ပါမယ်။ သံရုံးက အတုတွေကို တင်းကျပ်စွာ အရေးယူနေပါတယ်။</div>
<a class="btn go" href="https://www.mofa.go.kr/mm-ko/brd/m_20822/view.do?seq=39">သံရုံးစာရင်းအပြည့် (မြန်မာ PDF ပါ)</a><a class="btn" href="https://www.visa.go.kr">Korea Visa Portal</a><a class="btn" href="https://www.studyinkorea.go.kr">Study in Korea</a>
<p class="dim">သံရုံး visa ဌာန: consulmm@mofa.go.kr၊ 01-7527142~4။ အရင်းအမြစ်: 주미얀마대사관 구비서류 목록 (2026.10), 2027.3월 학기 안내 (2026.11).</p>`;
  $('box-student').querySelectorAll('select,input').forEach(x=>x.onchange=()=>{const k=x.id.slice(2);if(x.id[0]==='d')Q.done[k]=x.checked;else Q[k]=x.type==='checkbox'?+x.checked:+x.value;mem('student',Q);const y=$('side').scrollTop;student();$('side').scrollTop=y;$(x.id)?.focus({preventScroll:true})});
}

/* ---------- Korean ---------- */
const PH={'ဆေးရုံ / အရေးပေါ်':[['여기가 아파요.','yeogiga apayo','ဒီနေရာ နာနေတယ်'],['열이 나고 기침을 해요.','yeori nago gichimeul haeyo','ဖျားပြီး ချောင်းဆိုးနေတယ်'],['약 알레르기가 있어요.','yak allereugiga isseoyo','ဆေးနဲ့ မတည့်တာ ရှိတယ်'],['일하다가 다쳤어요.','ilhadaga dachyeosseoyo','အလုပ်လုပ်ရင်း ဒဏ်ရာရတယ်'],['구급차를 불러 주세요.','gugeupchareul bulleo juseyo','ဆေးရုံကား ခေါ်ပေးပါ']],
'လဝကရုံး / မြို့နယ်ရုံး':[['미얀마어 통역이 필요해요.','miyanmaeo tongyeogi piryohaeyo','မြန်မာစကားပြန် လိုပါတယ်'],['비자를 연장하고 싶어요.','bijareul yeonjanghago sipeoyo','visa တိုးချင်ပါတယ်'],['주소가 바뀌었어요. 체류지 변경 신고를 하려고요.','jusoga bakkwieosseoyo. cheryuji byeongyeong singoreul haryeogoyo','လိပ်စာပြောင်းလို့ လာတင်တာပါ'],['필요한 서류를 종이에 써 주세요.','piryohan seoryureul jongie sseo juseyo','လိုတဲ့စာရွက်တွေကို ရေးပေးပါ']],
'အလုပ်':[['천천히 말씀해 주세요.','cheoncheonhi malsseumhae juseyo','ဖြည်းဖြည်း ပြောပေးပါ'],['월급을 아직 못 받았어요.','wolgeubeul ajik mot badasseoyo','လစာ မရသေးပါ'],['급여 명세서를 주세요.','geubyeo myeongseseoreul juseyo','လစာစာရွက် ပေးပါ'],['위험해서 안전 장비가 필요해요.','wiheomhaeseo anjeon jangbiga piryohaeyo','အန္တရာယ်ရှိလို့ ကာကွယ်ရေးပစ္စည်း လိုတယ်'],['여권은 제가 보관할게요.','yeogwoneun jega bogwanhalgeyo','passport ကို ကိုယ်တိုင် သိမ်းပါမယ်']],
'အိမ်ငှား':[['외국인도 계약할 수 있어요?','oegugindo gyeyakhal su isseoyo?','နိုင်ငံခြားသား ငှားလို့ရလား'],['등기부등본을 보여 주세요.','deunggibudeungboneul boyeo juseyo','အိမ်ပိုင်ဆိုင်မှုစာရွက် ပြပေးပါ'],['관리비에 뭐가 포함돼요?','gwallibie mwoga pohamdwaeyo?','ထိန်းသိမ်းခမှာ ဘာတွေ ပါလဲ'],['보일러가 고장 났어요.','boilleoga gojang nasseoyo','အပူပေးစက် ပျက်နေတယ်']],
'ကျောင်း':[['국제교류팀이 어디예요?','gukje gyoryutimi eodiyeyo?','နိုင်ငံခြားသားကျောင်းသားရုံး ဘယ်မှာလဲ'],['시간제취업 확인서가 필요해요.','siganje chwieop hwaginseoga piryohaeyo','အချိန်ပိုင်းအလုပ် အတည်ပြုစာ လိုပါတယ်'],['재학증명서를 떼고 싶어요.','jaehak jeungmyeongseoreul ttego sipeoyo','ကျောင်းသားထောက်ခံစာ ထုတ်ချင်ပါတယ်']]};
const n0=(v,p)=>v.trim()||p,won=v=>{const d=v.replace(/\D/g,'');return d?(+d).toLocaleString('en-US'):'○○○'};
const MSG=[['လစာမရလို့ အလုပ်ရှင်ကို တောင်းရန်',['လစာမရတဲ့လ (ဥပမာ 11월)','ငွေပမာဏ (ဝမ်)'],(a,b,me)=>`안녕하세요. ${me}입니다.\n${n0(a,'○월')} 임금 ${won(b)}원을 아직 받지 못했습니다.\n언제 지급되는지 날짜를 알려 주시기 바랍니다.\n지급되지 않으면 고용노동부에 상담할 예정입니다.\n감사합니다.`],
['အိမ်စရန် ပြန်တောင်းရန်',['စာချုပ်ကုန်တဲ့ရက် (ဥပမာ 2027년 2월 28일)','စရန်ငွေ (ဝမ်)'],(a,b,me)=>`안녕하세요. 세입자 ${me}입니다.\n임대차 계약이 ${n0(a,'○월 ○일')}에 끝납니다. 계약을 연장하지 않겠습니다.\n계약이 끝나는 날에 보증금 ${won(b)}원을 돌려주시기 바랍니다.\n확인하시면 답장 부탁드립니다.`],
['အိမ် ဆက်ငှားချင်ကြောင်း ပြောရန်',['စာချုပ်ကုန်တဲ့ရက်'],(a,b,me)=>`안녕하세요. 세입자 ${me}입니다.\n계약이 ${n0(a,'○월 ○일')}에 끝납니다. 주택임대차보호법에 따라 계약갱신을 요구합니다.\n확인하시면 답장 부탁드립니다.`],
['နေမကောင်းလို့ ခွင့်တိုင်ရန်',['ရက်စွဲ (ဥပမာ 오늘 / 1월 5일)'],(a,b,me)=>`안녕하세요. ${me}입니다.\n몸이 아파서 ${n0(a,'오늘')} 쉬어야 할 것 같습니다.\n병원에 다녀와서 다시 연락드리겠습니다. 죄송합니다.`],
['အိမ် ပြင်ပေးဖို့ ပြောရန်',['ပျက်နေတာ (ဥပမာ 보일러 / 수도 / 전기)'],(a,b,me)=>`안녕하세요. 세입자 ${me}입니다.\n${n0(a,'보일러')} 고장이 났습니다. 수리를 부탁드립니다.\n언제 오실 수 있는지 알려 주세요. 감사합니다.`]];
let mi=0;
function korean(){
  $('box-korean').innerHTML=`<h2>အသင့်သုံး စာကြောင်းများ</h2><p>စာကြောင်းကို နှိပ်ရင် အကြီးကြီးပေါ်ပါမယ်။ ကိုရီးယားလူမျိုးကို ပြလိုက်ပါ။</p>
${Object.entries(PH).map(([h,a],i)=>`<details${i?'':' open'}><summary>${h}</summary>${a.map(x=>`<button class="phr" data-k="${esc(x[0])}" data-m="${esc(x[2])}"><b lang="ko">${esc(x[0])}</b><span class="dim">${esc(x[1])}</span><span>${esc(x[2])}</span></button>`).join('')}</details>`).join('')}
<h2>ကိုရီးယားလို စာအလိုအလျောက်ရေးရန်</h2><label class="fld">ဘာပို့ချင်လဲ<select id="mk">${MSG.map((m,i)=>`<option value="${i}"${i===mi?' selected':''}>${m[0]}</option>`).join('')}</select></label><div id="mf"></div>
<p class="dim">ဖြည့်တာတွေ ဘယ်ကိုမှ မပို့ပါ၊ ကိုယ့်ဖုန်းထဲမှာပဲ ရှိပါတယ်။</p>
<h2>KIIP (사회통합프로그램)</h2><p>အစိုးရရဲ့ ကိုရီးယားစာနဲ့ လူမှုရေးသင်တန်းပါ။ <b>E-7-4 နဲ့ F-2-7 အမှတ်၊ F-5 (အမြဲနေ)၊ နိုင်ငံသား</b> လျှောက်တဲ့အခါ အသုံးဝင်ပါတယ်။</p>
<ol class="steps"><li><a href="https://www.socinet.go.kr">socinet.go.kr</a> မှာ အကောင့်ဖွင့်ပါ။</li><li>လုံးဝမတတ်ရင် အဆင့် ၀ ကို တိုက်ရိုက်ရွေးပါ။ တတ်ထားရင် <a href="https://www.kiiptest.org">အဆင့်ခွဲစာမေးပွဲ</a> (사전평가၊ ဝမ် 38,000) ဖြေပါ။</li><li>လျှောက်ချိန်ဖွင့်ရင် ကိုယ့်ဒေသက သင်တန်းကို စာရင်းသွင်းပါ။</li></ol>
<h2>ဘာသာပြန် အကူအညီ</h2><ul><li><a href="tel:1345">1345</a>: လဝက၊ visa ကိစ္စ မြန်မာလို (ကြားရက် ညနေ ၆ နာရီအထိ)။ ရုံးဝန်ထမ်းနဲ့ ၃ ယောက်ဖုန်းစကားပြန်လည်း ရပါတယ်။</li><li><a href="tel:1577-0071">1577-0071</a>: အလုပ်ကိစ္စ</li><li><a href="https://translate.google.com/?sl=my&tl=ko">Google Translate</a>: မြန်မာ → ကိုရီးယား။ စာချုပ်လို အရေးကြီးတာကို machine translation တစ်ခုတည်း မယုံပါနဲ့။</li></ul>`;
  const form=()=>{const m=MSG[mi];$('mf').innerHTML=`<label class="fld">ကိုယ့်နာမည်<input id="mn" autocomplete="off"></label>${m[1].map((l,i)=>`<label class="fld">${l}<input id="m${i}" autocomplete="off"></label>`).join('')}<label class="fld">ကိုရီးယားစာ<textarea id="mo" rows="7" lang="ko" readonly></textarea></label><button class="btn go" id="mc">ကူးယူရန်</button><span id="ms" role="status" class="dim"></span>`;
    const up=()=>{$('mo').value=m[2]($('m0')?.value||'',$('m1')?.value||'',n0($('mn').value,'○○○'))};$('mf').querySelectorAll('input').forEach(x=>x.oninput=up);up();
    $('mc').onclick=async()=>{try{await navigator.clipboard.writeText($('mo').value);$('ms').textContent='ကူးပြီးပါပြီ'}catch{$('mo').focus();$('mo').select();$('ms').textContent='စာကို ရွေးထားပါပြီ၊ copy နှိပ်ပါ'}}};
  $('mk').onchange=e=>{mi=+e.target.value;form()};form();
  $('box-korean').querySelectorAll('.phr').forEach(b=>b.onclick=()=>{$('big-k').textContent=b.dataset.k;$('big-m').textContent=b.dataset.m;$('big').showModal()});
}
const say=window.speechSynthesis;$('big-s').hidden=!say;
$('big-s').onclick=()=>{const u=new SpeechSynthesisUtterance($('big-k').textContent);u.lang='ko-KR';u.rate=.85;say.cancel();say.speak(u)};
$('big-x').onclick=()=>$('big').close();
window.kfmStudent=c=>{Q.cert=+c;mem('student',Q);student()};
points();student();korean();
}
