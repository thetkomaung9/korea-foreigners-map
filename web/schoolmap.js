/* Universities on the map: which visa route (VCL, e-visa, embassy) each one can use for Myanmar students.
   Rules: 법무부 사증발급 안내매뉴얼 2026.1, 유학(D-2)·일반연수(D-4-1) 대상별 사증 발급 유형표 */
{
const $=i=>document.getElementById(i),S=window.SCHOOLS,M=window.kfm,NS='http://www.w3.org/2000/svg';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const TYPE={a:['#0b5fa5','ECU: VCL + e-visa ရ'],b:['#e07b00','မာစတာ/ဒေါက်တာ e-visa'],e:['#5d6b70','သံရုံးကနေပဲ'],x:['#111','visa ကန့်သတ်']};
/* route[k] = [embassy, VCL, e-visa] */
const kind=s=>s.s==='x'?'x':s.s==='a'?'a':s.s==='b'&&s.k!=='c'?'b':'e';
const lang=s=>s.l===2||s.s==='x'?null:s.l===1?[1,s.s==='a',0]:0;
const deg=s=>s.k==='g'?0:s.s==='x'?null:[1,s.s==='a',s.s==='a'];
const grad=s=>s.k==='c'?0:s.s==='x'?null:[1,s.s==='a',s.s==='a'||s.s==='b'];
/* what to study: [label, course routes of a school] ; how: [label, test on those routes] */
const P=[['D-4, D-2 အားလုံး',s=>[lang(s),deg(s),grad(s)]],['D-4 ကိုရီးယားဘာသာစကား',s=>[lang(s)]],['D-2 ဒီပလိုမာ (전문대)',s=>s.k==='c'?[deg(s)]:[]],['D-2 ဘွဲ့ (학사)',s=>s.k==='u'?[deg(s)]:[]],['D-2 မာစတာ၊ ဒေါက်တာ',s=>[grad(s)]]];
const H=[['visa လမ်းကြောင်း အားလုံး',(r,s)=>st.p?r.some(x=>x):true],['VCL ရ (ECU ကျောင်း)',r=>r.some(x=>x&&x[1])],['e-visa ရ',r=>r.some(x=>x&&x[2])],['visa ကန့်သတ်ခံ ကျောင်း',(r,s)=>r.includes(null)]];
/* place of each campus: province + city (or metropolitan district), read from the address; the simplified district outlines are the fallback for renamed districts */
const R=M.R,cityOf=i=>R[i].name.split(' ')[0],keyOf=i=>i<0?'':R[i].sido+'|'+cityOf(i),cityName=k=>k.split('|')[1]||'세종시';
const EN={};R.forEach((r,i)=>{EN[keyOf(i)]??=r.en.split(' ')[0]});
const pip=(x,y)=>{const p=$('svg').createSVGPoint();p.x=x;p.y=y;let i=R.findIndex(r=>r.p.isPointInFill(p));if(i<0){let m=1e9;R.forEach((r,k)=>{const q=Math.hypot(Math.max(r.b[0]-x,0,x-r.b[2]),Math.max(r.b[1]-y,0,y-r.b[3]))*1e3+Math.hypot(r.c[0]-x,r.c[1]-y);if(q<m){m=q;i=k}})}return i};
const G=window.STATIONS||{S:[],R:{}};
const NEW={'광주광역시':'전남광주통합특별시','전라남도':'전남광주통합특별시','전라북도':'전북특별자치도','강원도':'강원특별자치도'};
const byAddr=a=>{const w=a.split(' '),d=NEW[w[0]]||w[0],k=d+'|'+(d==='세종특별자치시'?'':w[1]);return k in EN?k:''};
S.forEach(s=>{s.at=[[byAddr(s.a)||keyOf(pip(...s.c)),'']];for(const o of G.R[s.n]?.o||[]){const k=byAddr(o.a)||keyOf(M.locate(...o.p));if(!s.at.some(a=>a[0]===k))s.at.push([k,o.a])}});
let st={p:0,h:0,d:'',g:'',q:'',i:-1},on=false,T=null;
const layer=document.createElementNS(NS,'g');layer.id='pins';$('svg').append(layer);
S.forEach((s,i)=>{const g=document.createElementNS(NS,'g');g.dataset.s=i;const k=kind(s);g.innerHTML=`<circle r="14" fill="transparent"/>`+(k==='x'?'<circle r="7" fill="#111"/><path d="M-3-3L3 3M3-3L-3 3" class="cross"/>':`<circle r="${k==='a'?8:6}" fill="${TYPE[k][0]}"/>`);s.g=g});
[...S].sort((a,b)=>'xeba'.indexOf(kind(a))-'xeba'.indexOf(kind(b))).forEach(s=>layer.append(s.g));
const norm=t=>t.toLowerCase().replace(/[\s-]/g,'');
const pass=s=>H[st.h][1](P[st.p][1](s),s),inPlace=(s,d,g)=>s.at.some(([k])=>(!d||k.startsWith(d+'|'))&&(!g||k===g));
const shown=()=>{const q=norm(st.q);return S.map((s,i)=>i).filter(i=>{const s=S[i];return pass(s)&&inPlace(s,st.d,st.g)&&(!q||norm(s.n+s.e+s.a+s.at.map(a=>a[0]+EN[a[0]]+a[1]).join('')).includes(q))})};
function place(){if(!on||!T)return;layer.setAttribute('transform',`translate(${T.x} ${T.y})`);const b=T.k>.35?1.35:T.k>.15?1.15:.85;S.forEach(s=>s.g.setAttribute('transform',`translate(${(s.c[0]*T.k).toFixed(1)} ${(s.c[1]*T.k).toFixed(1)}) scale(${b})`));stops()}
const cell=(r,j)=>r[j]?'<b class="yes">✓ ရ</b>':'<span class="dim">✕</span>';
const line=(t,r)=>r===0?'':r===null?`<tr><td>${t}</td><td colspan="3"><b class="nope">visa ကန့်သတ်ထား</b></td></tr>`:`<tr><td>${t}</td><td>${cell(r,1)}</td><td>${cell(r,2)}</td><td>${cell(r,0)}</td></tr>`;
/* stations.js: S=[name,english,lines,ktx,x,y,lat,lon], R[school]={p:[lat,lon],s:[[station,km,min,walk min]],k:[station,km,min]} */
const rail=s=>G.R[s.n];
const kakao=(s,t,P)=>`https://map.kakao.com/link/by/traffic/${encodeURIComponent(t[0]+'역')},${t[6]},${t[7]}/${encodeURIComponent(s.n)},${P}`;
const stop=(s,r,ktx,P)=>{const t=G.S[r[0]];return `<li><b lang="ko">${esc(t[0])}역</b> <span class="dim">${esc(t[1])}</span>${ktx?'<em>KTX</em>':''}<br><span class="dim" lang="ko">${esc(t[2]||'기차')}</span><p>${[r[2]&&`<b>ကား ${r[1]} km · ${r[2]} မိနစ်ခန့်</b>`,r[3]&&`လမ်းလျှောက် ${r[3]} မိနစ်ခန့်`].filter(Boolean).join('<br>')}</p><a href="${kakao(s,t,P)}">ဘတ်စ်/ရထား လမ်းကြောင်းကြည့်ရန်</a></li>`};
const rails=s=>{const r=rail(s);if(!r)return '';if(!r.s.length)return '<div class="rail"><b>ရထားဘူတာ</b><p>ဂျေဂျူကျွန်းမှာ ရထား မရှိပါ။ ဘတ်စ်ကား သို့ taxi စီးရပါမယ်။</p></div>';const part=q=>`<b>အနီးဆုံး ရထားဘူတာ</b><ul>${q.s.map(x=>stop(s,x,G.S[x[0]][3],q.p)).join('')}</ul>${q.k?`<b>အနီးဆုံး KTX ဘူတာ</b><ul>${stop(s,q.k,1,q.p)}</ul>`:''}`;
return `<div class="rail">${part(r)}<p class="dim">ကားချိန်က လမ်းရှင်းချိန် ခန့်မှန်းပါ။ ကားကြပ်ချိန်မှာ ပိုကြာပါမယ်။ KTX က ဘူတာအလိုက် ရထားအရေအတွက် ကွာလို့ Korail မှာ စစ်ပါ။</p>${(r.o||[]).map(q=>`<details><summary>တခြားကျောင်းဝင်း: <span lang="ko">${esc(q.a)}</span></summary>${part(q)}</details>`).join('')}</div>`};
const near=s=>{const r=rail(s);if(!r||!r.s.length)return '';const x=r.s[0];return `<br><span class="dim"><span lang="ko">${esc(G.S[x[0]][0])}역</span> · ${x[3]&&(x[3]<=20||!x[2])?`လမ်းလျှောက် ${x[3]} မိနစ်`:`ကား ${x[2]} မိနစ်`}</span>`};
const stl=document.createElementNS(NS,'g');stl.id='stops';$('svg').insertBefore(stl,layer);
function stops(){const L=[],hit=(x,y)=>L.some(l=>Math.abs(l[0]-x)<62&&Math.abs(l[1]-y)<17),s=S[st.i],r=s&&rail(s);stl.innerHTML=!on||!T||!r?'':[...r.s,...(r.k?[r.k]:[])].map(x=>{const t=G.S[x[0]],X=t[4]*T.k+T.x,Y=t[5]*T.k+T.y,y=[21,-11,36,-26].map(d=>Y+d).find(v=>!hit(X,v));if(y)L.push([X,y]);return `<path d="M${s.c[0]*T.k+T.x} ${s.c[1]*T.k+T.y}L${X} ${Y}"/><rect x="${X-6}" y="${Y-6}" width="12" height="12" rx="2"/>${y?`<text x="${X}" y="${y}">${esc(t[0])}역</text>`:''}`}).join('')}
function card(){
  stops();
  const s=S[st.i];if(!s){$('sc').innerHTML='';return}
  const a=s.s==='a';
  $('sc').innerHTML=`<div class="box pick"><b class="sn">${esc(s.n)}</b><span class="dim">${esc(s.e)}</span><p>${esc(s.a)}</p>
<table class="rt"><thead><tr><th>သင်တန်း</th><th>VCL</th><th>e-visa</th><th>သံရုံး</th></tr></thead><tbody>${line('D-4 ဘာသာစကား',lang(s))}${line('D-2 ဘွဲ့/ဒီပလိုမာ',deg(s))}${line('D-2 မာစတာ/ဒေါက်တာ',grad(s))}</tbody></table>
${lang(s)===0?'<p class="dim">ဘာသာစကားသင်တန်း အသိအမှတ်ပြုစာရင်းထဲ မပါပါ။ D-4 ရမရ ကျောင်းကို မေးပါ။</p>':''}
<p>${s.s==='x'?'<b>၂၀၂၆ ဒုတိယစာသင်နှစ်ဝက်ကနေ ၁ နှစ် visa အသစ်ထုတ်ပေးတာ ကန့်သတ်ထားပါတယ်။</b>':a?'<b>ECU (우수 인증대)</b>: သံရုံးမှာ ငွေကြေးအထောက်အထား မလိုပါ။':s.s==='b'?'<b>인증대학</b>: မြန်မာကျောင်းသားက ငွေကြေးအထောက်အထား တင်ရပါမယ်။':''}</p>
${rails(s)}<a class="btn go" href="https://${esc(s.w)}">ကျောင်း website</a><a class="btn" href="tel:${esc(s.p)}">${esc(s.p)}</a><a class="btn" href="https://map.naver.com/p/search/${encodeURIComponent(s.n)}">Naver Map</a>${s.s==='x'?'':`<a class="btn" href="#student" id="s-go">စာရွက်စာရင်းကြည့်ရန်</a>`}</div>`;
  if($('s-go'))$('s-go').onclick=()=>window.kfmStudent?.(a);
}
const tags=s=>`<span class="tag${s.s==='x'?' no">visa ကန့်သတ်':s.s==='a'?' ecu">ECU':'">'+(s.s==='b'?'인증대':'သံရုံး')}</span>`+(lang(s)?'<span class="tag">D-4</span>':'')+(deg(s)||grad(s)?`<span class="tag">D-2${s.k==='c'?' ဒီပလိုမာ':s.k==='g'?' မာစတာ+':''}</span>`:'');
const row=(i,k,km)=>{const s=S[i],o=s.at.find(a=>a[0]===k)?.[1];return `<button class="srow" data-i="${i}"><i style="background:${TYPE[kind(s)][0]}"></i><span>${esc(s.n)}${o?` <span class="dim">(တခြားကျောင်းဝင်း)</span>`:''}<br><span class="dim">${esc(s.e)}${km?` · ${km} km ဝေး`:''}</span>${o?`<br><span class="dim" lang="ko">${esc(o)}</span>`:near(s)}<br>${tags(s)}</span></button>`};
const byKind=(a,b)=>'abex'.indexOf(kind(S[a]))-'abex'.indexOf(kind(S[b]))||S[a].n.localeCompare(S[b].n,'ko');
const order=[...new Set(R.map(r=>r.sido))];
function groups(L){const m={};for(const i of L)for(const [k] of S[i].at)if((!st.d||k.startsWith(st.d+'|'))&&(!st.g||k===st.g))(m[k]??=[]).push(i);return Object.entries(m).sort(([a],[b])=>order.indexOf(a.split('|')[0])-order.indexOf(b.split('|')[0])||a.localeCompare(b,'ko'))}
function options(){
  const ok=S.filter(pass),n=(d,g)=>ok.filter(s=>inPlace(s,d,g)).length;
  $('sr').innerHTML=`<option value="">ပြည်နယ်/မြို့ကြီး အားလုံး (${ok.length})</option>`+order.map(d=>`<option value="${esc(d)}">${esc(d)} (${n(d)})</option>`).join('');$('sr').value=st.d;
  const c=st.d?[...new Set(R.map((r,i)=>i).filter(i=>R[i].sido===st.d).map(keyOf))].sort((a,b)=>a.localeCompare(b,'ko')):[];
  $('sg').hidden=c.length<2;$('sg').innerHTML='<option value="">မြို့နယ် အားလုံး</option>'+c.map(k=>`<option value="${esc(k)}">${esc(cityName(k))} · ${esc(EN[k])} (${n('',k)})</option>`).join('');$('sg').value=st.g;
}
function draw(){
  const L=shown(),set=new Set(L);S.forEach((s,i)=>{s.g.style.display=set.has(i)?'':'none';s.g.classList.toggle('on',i===st.i)});
  R.forEach((r,i)=>r.p.classList.toggle('sg',on&&!!(st.g?keyOf(i)===st.g:st.d&&r.sido===st.d)));
  const gs=groups(L),name=st.g?st.g.split('|')[0]+' '+cityName(st.g):st.d;
  $('sn').textContent=(name?name+' · ':'')+`ကျောင်း ${L.length} ကျောင်း`;
  let h=st.d||st.q||st.g?'<button id="sback">← မြို့နယ်စာရင်း အားလုံး</button>':'';
  if(!L.length){
    h+='<p>ဒီရွေးချယ်မှုနဲ့ ကိုက်တဲ့ ကျောင်း မရှိပါ။</p>';
    const m=st.g&&R.filter((r,i)=>keyOf(i)===st.g);
    if(m&&!st.q){const x=m.reduce((a,r)=>a+r.c[0],0)/m.length,y=m.reduce((a,r)=>a+r.c[1],0)/m.length;
      h+='<h3 class="gh">အနီးဆုံး ကျောင်းများ (မျဉ်းဖြောင့်အကွာအဝေး)</h3>'+S.map((s,i)=>[i,Math.hypot(s.c[0]-x,s.c[1]-y)*.05]).filter(([i])=>pass(S[i])&&S[i].s!=='x').sort((a,b)=>a[1]-b[1]).slice(0,5).map(([i,d])=>row(i,'',Math.round(d))).join('')}
  }else if(!st.d&&!st.g&&!st.q){
    h+='<div class="dir">'+order.map(d=>{const c=gs.filter(([k])=>k.startsWith(d+'|'));return c.length?`<h3>${esc(d)}</h3>`+c.map(([k,v])=>`<button data-g="${esc(k)}">${esc(cityName(k))} <span class="dim">${esc(EN[k])}</span> <b>${v.length}</b></button>`).join(''):''}).join('')+'</div>';
  }else h+=gs.map(([k,v])=>(gs.length>1?`<h3 class="gh">${esc(k.split('|')[0])} ${esc(cityName(k))} (${v.length})</h3>`:'')+v.sort(byKind).map(i=>row(i,k)).join('')).join('');
  $('sl').innerHTML=h;
}
function pick(i,go){st.i=i;draw();card();if(i>=0){layer.append(S[i].g);if(go){const c=S[i].c,r=rail(S[i]),p=[c,...(r?[...r.s,...(r.k&&r.k[1]<15?[r.k]:[])]:[]).map(x=>[G.S[x[0]][4],G.S[x[0]][5]])],x=p.map(q=>q[0]),y=p.map(q=>q[1]),a=Math.min(...x),b=Math.max(...x),d=Math.min(...y),f=Math.max(...y),w=Math.max(130,(b-a)*.8),h=Math.max(130,(f-d)*.8);M.fit([(a+b)/2-w,(d+f)/2-h,(a+b)/2+w,(d+f)/2+h])}if(innerWidth<=860&&go)$('map').scrollIntoView({block:'nearest'});else $('sc').scrollIntoView({block:'nearest'})}}
$('box-schools').innerHTML=`<select id="sf" aria-label="ဘာတက်ချင်လဲ">${P.map((x,i)=>`<option value="${i}">${x[0]}</option>`).join('')}</select>
<select id="sv" aria-label="visa လမ်းကြောင်း">${H.map((x,i)=>`<option value="${i}">${x[0]}</option>`).join('')}</select>
<select id="sr" aria-label="ပြည်နယ်"></select><select id="sg" aria-label="မြို့နယ်"></select>
<input id="sq" type="search" placeholder="ကျောင်း သို့ မြို့နာမည် - 선문 / Asan" aria-label="ကျောင်းရှာရန်" autocomplete="off"><div id="sc" aria-live="polite"></div><h2 id="sn"></h2><div id="sl"></div>
<h2>ECU, VCL ဆိုတာ ဘာလဲ</h2>
<div class="box"><p><b>ECU</b> (Excellent Certified University) = <span lang="ko">우수 인증대학</span>။ ကိုရီးယားအစိုးရက အဆင့်အမြင့်ဆုံး အသိအမှတ်ပြုတဲ့ ကျောင်းပါ။ မြန်မာကျောင်းသားအတွက် VCL လျှောက်ပေးခွင့် ရှိတာ ECU ကျောင်းတွေပဲ ဖြစ်ပါတယ်။</p><p><b>VCL</b> (Visa Confirmation Letter) = <span lang="ko">사증발급인정서</span>။ VCI, CCVI, VICN လို့လည်း ခေါ်ပါတယ်။ ကျောင်းကိုမေးရင် ကိုရီးယားနာမည်နဲ့ မေးပါ။</p></div>
<h2>VCL နဲ့ e-visa ဘာကွာလဲ</h2>
<div class="box"><b>VCL (사증발급인정서)</b><ol class="steps"><li>ကျောင်းဝင်ခွင့်ရပြီး ကျောင်းကို စာရွက်တွေ ပို့ပါ။</li><li><b>ကျောင်းက</b> ကိုရီးယားလဝကရုံးမှာ လျှောက်ပေးပါတယ်။ ကိုယ်တိုင် လျှောက်လို့မရပါ။</li><li>VCL နံပါတ်ရရင် ရန်ကုန် ကိုရီးယားသံရုံးကို <b>အရင်ဆက်သွယ်ပြီး ရက်ချိန်းယူ</b>၊ visa လျှောက်ပါ။</li></ol><p><b>VCL ထုတ်တဲ့နေ့ကနေ ၃ လအတွင်း visa လျှောက်ရပါမယ်။</b> နောက်ကျရင် ပျက်ပါတယ်။</p><p>VCL ရတိုင်း visa သေချာတာ မဟုတ်ပါ။ သံရုံးက စာရွက်အစစ်အမှန် ထပ်စစ်ပါတယ်။</p></div>
<div class="box"><b>e-visa (전자비자)</b><ol class="steps"><li><b>ကျောင်းက</b> visa.go.kr မှာ online လျှောက်ပေးပါတယ်။</li><li>ခွင့်ပြုရင် visa.go.kr မှာ ထုတ်ယူပြီး print ထုတ်ပါ။ သံရုံးကို visa လျှောက်ဖို့ သွားစရာမလိုပါ။</li></ol><p><b>D-4 ဘာသာစကားသင်တန်းမှာ e-visa မရပါ။</b></p></div>
<div class="warn"><b>ကျောင်းကို အရင်မေးပါ။</b> ဒီမြေပုံက စည်းမျဉ်းအရ ကျောင်း <b>လျှောက်ပေးခွင့်ရှိမရှိ</b> ပြတာပါ။ မြန်မာကျောင်းသားအတွက် တကယ်လျှောက်ပေးမပေး ကျောင်းက ဆုံးဖြတ်ပါတယ်။ မေးရန်: <span lang="ko">"미얀마 학생에게 사증발급인정서나 전자비자를 신청해 주시나요?"</span></div>
<p>စာရင်းက ၂၀၂၆ မတ်လ – ၂၀၂၇ ဖေဖော်ဝါရီအတွက်ပါ။ ၂၀၂၇ မတ်လကစပြီး ပြောင်းနိုင်လို့ ၂၀၂၇ ဖေဖော်ဝါရီမှာ ပြန်စစ်ပါ။ အစက်က ပင်မကျောင်းဝင်းကို ပြထားပါတယ်။</p><p>ဒီစာရင်းက အစိုးရ အသိအမှတ်ပြု ကျောင်းတွေ (နဲ့ visa ကန့်သတ်ခံကျောင်း) ပဲ ပါပါတယ်။ စာရင်းမှာ မပါတဲ့ကျောင်းဆိုရင် visa စစ်ဆေးမှု ပိုတင်းကျပ်နိုင်လို့ ပိုက်ဆံမသွင်းခင် သံရုံးနဲ့ ကျောင်းကို အရင်မေးပါ။</p>
<p class="dim">အရင်းအမြစ်: <a href="https://www.moj.go.kr/bbs/moj/182/490757/download.do">법무부·교육부 인증대학 명단 (2026.2.12)</a>, <a href="https://www.mofa.go.kr/mm-ko/brd/m_20822/view.do?seq=39">သံရုံး 우수 인증대 စာရင်း (2026.10)</a>, <a href="https://www.cnfgc.or.kr/common/static/pdf/visa/visaIssuanceGuide.pdf">법무부 사증발급 매뉴얼 (2026.1)</a>, <a href="https://www.law.go.kr/LSW/flDownload.do?flSeq=170813357">사증발급인정서 ပုံစံ (၃ လသက်တမ်း)</a>, <a href="https://www.data.go.kr/data/15138981/fileData.do">교육부 대학 좌표</a>, <a href="https://data.kric.go.kr/rips/M_01_01/detail.do?id=32">국가철도공단 역사정보 (2026.6)</a>, <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a> (လမ်းနဲ့ ရထားဘူတာ), OSRM (ကြာချိန်)</p>`;
const again=()=>{st.i=-1;options();draw();card();zoomRegion()};
$('sf').onchange=e=>{st.p=+e.target.value;again()};$('sv').onchange=e=>{st.h=+e.target.value;again()};
$('sr').onchange=e=>{st.d=e.target.value;st.g='';again()};$('sg').onchange=e=>{st.g=e.target.value;again()};
$('sq').oninput=e=>{st.q=e.target.value;draw()};
function zoomRegion(){if(!on)return;const m=R.filter((r,i)=>st.g?keyOf(i)===st.g:st.d&&r.sido===st.d);if(!m.length){M.fit(M.home);return}const b=m.map(r=>r.b);M.fit(M.pad([Math.min(...b.map(x=>x[0])),Math.min(...b.map(x=>x[1])),Math.max(...b.map(x=>x[2])),Math.max(...b.map(x=>x[3]))],st.g?1.6:1.15))}
/* a district picked on the map or from the population card */
M.region=(i,tap)=>{if(i<0)return;const k=keyOf(i);st.d=R[i].sido;st.g=k;st.q=$('sq').value='';st.i=-1;options();draw();card();if(tap)$('sn').scrollIntoView({block:'nearest'});else setTimeout(zoomRegion)};
M.hint=i=>{const k=keyOf(i),n=S.filter(s=>pass(s)&&inPlace(s,'',k)).length;return `<b>${esc(R[i].sido+' '+cityName(k))}</b>${esc(EN[k])}<br><strong>${n?`ကျောင်း ${n} ကျောင်း`:'ကျောင်း မရှိပါ'}</strong>`};
$('sl').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='sback'){st.d=st.g=st.q=$('sq').value='';again()}else if(b.dataset.g){st.g=b.dataset.g;st.d=st.g.split('|')[0];again();$('sn').scrollIntoView({block:'nearest'})}else pick(+b.dataset.i,true)};
layer.addEventListener('click',e=>{const g=e.target.closest('[data-s]');if(g){$('tip').hidden=true;pick(+g.dataset.s)}});
layer.addEventListener('pointermove',e=>{const g=e.target.closest('[data-s]');if(!g||e.pointerType!=='mouse'||e.buttons)return;e.stopPropagation();const s=S[g.dataset.s],k=kind(s),t=$('tip'),b=$('map').getBoundingClientRect();t.innerHTML=`<b>${esc(s.n)}</b>${esc(s.e)}<br><strong>${TYPE[k][1]}</strong>`;t.hidden=false;const x=e.clientX-b.x,y=e.clientY-b.y;t.style.left=Math.max(8,x+16+t.offsetWidth>b.width?x-t.offsetWidth-16:x+16)+'px';t.style.top=Math.max(8,y+16+t.offsetHeight>b.height?y-t.offsetHeight-16:y+16)+'px'});
M.put=t=>{T=t;place()};
M.tab=t=>{const n=t==='schools';if(n===on)return;on=n;$('svg').classList.toggle('school',on);layer.style.display=on?'':'none';stops();if(on){place();options();draw();$('key').innerHTML='<p><b>ကျောင်း visa လမ်းကြောင်း</b></p>'+Object.values(TYPE).map(([c,x])=>`<p><i style="background:${c};border-radius:50%;width:13px;outline:1.5px solid #fff"></i>${x}</p>`).join('')}else{R.forEach(r=>r.p.classList.remove('sg'));M.key()}};
layer.style.display='none';M.refresh();
}
