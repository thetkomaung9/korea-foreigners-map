/* Install as an app + AI chat. The chat button appears only when /api/chat is switched on. */
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),live=self===top&&isSecureContext&&/^https?:$/.test(location.protocol);
const mem=(k,v)=>{try{if(v===undefined)return localStorage.getItem('kfm-'+k);localStorage.setItem('kfm-'+k,v)}catch{return null}};

/* ---------- install ---------- */
const UA=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),inApp=/FBAN|FBAV|FB_IAB|Instagram|KAKAOTALK|Line\/|TikTok|musical_ly/i.test(UA),alone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(live&&'serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
let ask=null;
const offer=(t,go)=>{if(alone||mem('noinst')||!live)return;const b=$('inst');b.hidden=false;b.innerHTML=`<button class="btn go" id="inst-go">${t}</button><button class="btn" id="inst-no" aria-label="ပိတ်ရန်">×</button><div id="inst-how" hidden></div>`;$('inst-go').onclick=go;$('inst-no').onclick=()=>{b.hidden=true;mem('noinst','1')}};
const how=h=>()=>{$('inst-how').hidden=false;$('inst-how').innerHTML=h};
const NAME='ဖုန်းမှာ app လို ထည့်ရန်';
if(inApp)offer(NAME,how('<ol><li>အပေါ်ညာဘက် <b>⋯</b> ကို နှိပ်ပါ။</li><li><b>Open in browser</b> (Chrome / Safari) ကို ရွေးပါ။</li><li>အဲဒီမှာ ဒီခလုတ်ကို ထပ်နှိပ်ပါ။</li></ol>'));
else if(ios)offer(NAME,how('<ol><li>Safari မှာ <b>Share</b> (အပေါ်မြှားပါတဲ့ လေးထောင့်) ကို နှိပ်ပါ။</li><li><b>Add to Home Screen</b> ကို ရွေးပါ။</li><li><b>Add</b> ကို နှိပ်ပါ။</li></ol>'));
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;if(!inApp)offer(NAME,async()=>{if(!ask)return;ask.prompt();const r=await ask.userChoice;ask=null;if(r.outcome==='accepted')$('inst').hidden=true})});
addEventListener('appinstalled',()=>$('inst').hidden=true);
const net=()=>{$('off').hidden=navigator.onLine;$('ai')&&($('ai').disabled=!navigator.onLine)};addEventListener('online',net);addEventListener('offline',net);net();

/* ---------- chat ---------- */
const TAB={schools:'ကျောင်းရှာရန်',student:'စာရွက်စာရင်း',points:'Visa အမှတ်တွက်ရန်',office:'လဝကရုံး',work:'အလုပ်',home:'အိမ်ငှား',korean:'ကိုရီးယားစာ',phone:'အကူအညီ',people:'လူဦးရေမြေပုံ'};
const TRY=['선문대학교 မှာ VCL ရလား','D-4 ကျောင်းလာဖို့ ဘာစာရွက်တွေလိုလဲ','လစာမရရင် ဘယ်လိုတိုင်ရမလဲ','E-7-4 ပြောင်းဖို့ ဘာတွေလိုလဲ'];
const ERR={slow:'မေးတာ မြန်လွန်းလို့ ခဏနားပြီး ထပ်မေးပါ။',busy:'အခု မေးသူများနေလို့ ခဏနေမှ ထပ်မေးပါ။',off:'AI အကူကို မဖွင့်ရသေးပါ။'};
/* shown at once, without waiting for the AI */
const HURT=/သေချင်|သေလိုက်|သတ်သေ|ဆက်မနေချင်|မနေချင်တော့|မရှင်ချင်|အသက်မရှင်|အဆုံးစီရင်|죽고\s*싶|자살|suicid|kill myself|want to die/i;
const CARE='ဒီလို ခံစားနေရတာ တကယ် ခက်ခဲပါတယ်။ တစ်ယောက်တည်း မခံပါနဲ့။\n**အခု အန္တရာယ်ရှိနေရင် 119 ကို ခေါ်ပါ။** 109 က ၂၄ နာရီ နားထောင်ပေးပါတယ် (ကိုရီးယားလို)။ ယုံကြည်ရတဲ့ သူငယ်ချင်း၊ မိသားစုကို အခုပဲ ဖုန်းဆက်ပြီး အနားမှာ ရှိနေခိုင်းပါ။ [[phone]]';
/* Which subjects people ask about: only the subject word is counted (at most two), never the question. Crisis and violence are not counted. */
const PRIV=/ရိုက်|နှိပ်စက်|ခြိမ်းခြောက်|စော်ကား|အဓမ္မ|폭행|성폭력|abuse|violen/i;
const SUBJ=[['agency',/ပွဲစား|အေးဂျင့်|အေဂျင်|အေးဂျင်|agen[ct]|broker|유학원/i],['bank-proof',/ဘဏ်|ငွေကြေးအထောက်|잔고|bank/i],['part-time',/အချိန်ပိုင်း|시간제|알바|part.?time/i],['points',/E-?7|F-?2|F-?5|အမှတ်(?!စာရင်း)|point/i],['extend-visa',/သက်တမ်း|တိုးချင်|တိုးဖို့|연장|extend|extension/i],['wage',/လစာ|လုပ်ခ|အနားယူကြေး|임금|월급|퇴직금|wage|salary/i],['scam',/လိမ်|ပေါက်ကြား|피싱|사기|scam|OTP/i],['card-passport',/ARC|등록증|မှတ်ပုံတင်|passport|ပတ်စပို့|နိုင်ငံကူး|여권/i],['health',/ဆေး|နေမကောင်း|ဖျား|ဒဏ်ရာ|ထိခိုက်|အာမခံ|산재|병원|보험|hospital|insurance/i],['home',/အိမ်|စပေါ်|စရန်|ငှား|보증금|월세|전세|\brent/i],['korean',/TOPIK|KIIP|ကိုရီးယားစာ|ကိုရီးယားစကား|한국어/i],['school',/တက္ကသိုလ်|ကျောင်း(?!သား)|ကောလိပ်|VC[LI]|ECU|univ|school|대학/i],['student-visa',/D-?[24](?!\d)|e-?visa|သံရုံး/i],['work',/အလုပ်|E-?9|취업|job/i],['people',/ဦးရေ|ဘယ်နှယောက်|လူဘယ်လောက်|인구|population/i]];
const subjects=t=>{const k=SUBJ.filter(x=>x[1].test(t)).slice(0,2).map(x=>x[0]);return k.length?k:['other']};
function count(t){
  if(TRY.includes(t)||HURT.test(t)||PRIV.test(t)||navigator.globalPrivacyControl)return;
  if(!window.va){window.va=(...a)=>(window.vaq=window.vaq||[]).push(a);const s=document.createElement('script');s.src='/_vercel/insights/script.js';s.defer=true;s.dataset.disableAutoTrack='1';document.head.append(s)}
  for(const k of subjects(t))window.va('pageview',{route:'/ask/[subject]',path:'/ask/'+k});
}
let log=[],busy=false;
const inline=s=>s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[^\d-])(119|112|109|132|1345|1350|1394|1332|1577-0071|1577-1366|1577-1000|1588-0075|02-790-3814)(?![\d,-])/g,'$1<a href="tel:$2">$2</a>');
function show(t){
  t=t.replace(/[0-9၀-၉]+(,[0-9၀-၉]+)+/g,x=>x.replace(/[၀-၉]/g,d=>'၀၁၂၃၄၅၆၇၈၉'.indexOf(d)));
  const cut=t.includes('[[CUT]]'),tabs=[...new Set([...t.matchAll(/\[\[(\w+)\]\]/g)].map(m=>m[1]).filter(k=>k in TAB))],L=esc(t.replace(/\s*\[\[?\w*\]?\]?/g,m=>/\[\[/.test(m)?'':m)).replace(/^#+\s*(.+)$/gm,'**$1**').split(/\n+/);let h='',tag='';
  const box=k=>{if(k!==tag){h+=(tag?`</${tag}>`:'')+(k?`<${k}>`:'');tag=k}};
  for(const l of L){
    const u=/^\s*[-•*]\s+(.*)/.exec(l),o=/^\s*(\d+|[၀-၉]+)[.)။]\s+(.*)/.exec(l);
    if(o){box('');h+=`<p class="step"><b>${o[1]}</b><span>${inline(o[2])}</span></p>`}
    else if(u){box('ul');h+=`<li>${inline(u[1])}</li>`}
    else if(l.trim()){box('');h+=/^\s*\*\*[^*]+\*\*:?\s*$/.test(l)?`<h4>${inline(l)}</h4>`:`<p>${inline(l)}</p>`}
  }
  box('');return h+(cut?'<p class="dim">အဖြေ ပြတ်သွားပါတယ်။ ထပ်မေးပါ။</p>':'')+tabs.map(k=>`<a class="btn" data-go href="#${k}">${TAB[k]}</a>`).join('');
}
function draw(){
  $('ai-log').innerHTML=`<div class="msg bot"><p>မင်္ဂလာပါ။ ကိုရီးယားက visa၊ ကျောင်း၊ အလုပ်၊ အိမ်ငှားအကြောင်း မြန်မာလို မေးနိုင်ပါတယ်။</p></div>`+(log.length?'':`<div class="try">${TRY.map(t=>`<button>${esc(t)}</button>`).join('')}</div>`)+log.map(m=>`<div class="msg ${m.role==='user'?'me':'bot'}">${m.role==='user'?`<p>${esc(m.text)}</p>`:show(m.text)}</div>`).join('')+(busy&&!log.at(-1)?.live?'<div class="msg bot wait" role="status">စဉ်းစားနေပါတယ်… (စက္ကန့် ၁၀ - ၂၀ ကြာနိုင်)<br>အရေးပေါ်ဆို မစောင့်ပါနဲ့: <a href="tel:119">119</a> · <a href="tel:112">112</a></div>':'');
  const m=log.at(-1),b=$('ai-log');if(m?.role==='model'&&!m.care){const e=b.lastElementChild;e.previousElementSibling&&(b.scrollTop=Math.min(b.scrollHeight,e.previousElementSibling.offsetTop-b.offsetTop-8))}else b.scrollTop=1e9;$('ai-send').disabled=busy;
}
async function send(t){
  t=t.trim();if(!t||busy)return;
  count(t);log=log.filter(m=>!m.err);log.push({role:'user',text:t});if(HURT.test(t))log.push({role:'model',text:CARE,care:1});busy=true;$('ai-in').value='';draw();let out;
  try{
    const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:log.filter(m=>!m.care).slice(-7).map(({role,text})=>({role,text:text.slice(0,5000)}))})});
    if(!r.ok){const j=await r.json().catch(()=>({}));out={role:'model',err:1,text:(ERR[j.error]||'အခု မဖြေနိုင်ပါ။ ခဏနေ ထပ်မေးပါ။')+' အရေးကြီးရင် 1345 ကို ဖုန်းဆက်ပါ။ [[phone]]'}}
    else{
      const m={role:'model',text:'',live:1},rd=r.body.getReader(),dec=new TextDecoder();let on=true;
      for(;;){const {done,value}=await rd.read();if(done)break;m.text+=dec.decode(value,{stream:true});if(on){log.push(m);on=false;draw()}else{const e=$('ai-log').lastElementChild;if(e)e.innerHTML=show(m.text)}}
      delete m.live;busy=false;draw();if(matchMedia('(pointer:fine)').matches)$('ai-in').focus();return;
    }
  }
  catch{log.forEach(m=>delete m.live);out={role:'model',err:1,text:'internet ချိတ်မရပါ။ အရေးကြီးရင် 1345 ကို ဖုန်းဆက်ပါ။ [[phone]]'}}
  if(out.err){const u=log.findLast(m=>m.role==='user');if(u)u.err=!log.some(m=>m.care)}
  log.push(out);busy=false;draw();if(matchMedia('(pointer:fine)').matches)$('ai-in').focus();
}
function chat(){
  document.body.insertAdjacentHTML('beforeend',`<button id="ai" class="ai">AI ကို မေးရန်</button><dialog id="aid" aria-label="AI အကူ"><header><b>AI အကူ</b><button id="ai-x" aria-label="ပိတ်ရန်">×</button></header><p class="note"><b>AI က မှားနိုင်ပါတယ်။</b> Visa၊ ငွေကိစ္စဆို 1345 မှာ အတည်ပြုပါ။ နာမည်၊ passport၊ ARC နံပါတ် <b>မရေးပါနဲ့</b>။ မေးခွန်းကို Google Gemini ဆီ ပို့ပြီး Google က သူ့ဝန်ဆောင်မှု တိုးတက်ဖို့ သုံးနိုင်ပါတယ်။ ဘယ်အကြောင်း အမေးများလဲ သိဖို့ <b>ခေါင်းစဉ်ကိုပဲ</b> ရေတွက်ပါတယ် (Vercel က အချိန်၊ မြို့၊ ဖုန်းအမျိုးအစားပါ မှတ်ပါတယ်)၊ မေးခွန်းစာသားကို ဒီ website က မသိမ်းပါ။ အသက် ၁၈ နှစ်အထက်များအတွက်။</p><div id="ai-log" aria-live="polite"></div><form id="ai-f"><textarea id="ai-in" rows="2" maxlength="600" placeholder="မြန်မာလို မေးပါ" aria-label="မေးခွန်း"></textarea><button class="btn go" id="ai-send">ပို့ရန်</button></form></dialog>`);
  $('ai').onclick=()=>{$('aid').showModal();draw()};$('ai-x').onclick=()=>$('aid').close();
  $('aid').onclick=e=>{if(e.target===$('aid')||e.target.closest('[data-go]'))$('aid').close()};
  $('ai-log').onclick=e=>{const b=e.target.closest('.try button');if(b)send(b.textContent)};
  $('ai-f').onsubmit=e=>{e.preventDefault();send($('ai-in').value)};
  $('ai-in').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(pointer:fine)').matches){e.preventDefault();send($('ai-in').value)}};
  net();
}
if(self===top&&/^https?:$/.test(location.protocol))fetch('/api/chat').then(r=>r.ok?r.json():{}).then(j=>j.on&&chat()).catch(()=>{});
}
