/* Newest version first; the saved copy is used when there is no connection. */
const C='kfm-7',SHELL=['./','data.js','help.js','schools.js','stations.js','schoolmap.js','sos.js','app.js','manifest.webmanifest','icons/192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const save=(q,r)=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k)).catch(()=>{})}return r};
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)){e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>save(q,r))));return}
  if(u.origin!==location.origin||/^\/(api|_vercel)\//.test(u.pathname))return;
  const key=q.mode==='navigate'?'./':q,old=()=>caches.match(key,{ignoreSearch:true});
  e.respondWith(new Promise(done=>{
    const t=setTimeout(async()=>{const h=await old();if(h)done(h)},4000);          // slow line: show the saved copy
    fetch(q).then(r=>{clearTimeout(t);done(save(key,r))}).catch(async()=>{clearTimeout(t);done(await old()||Response.error())});
  }));
});
