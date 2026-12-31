const C='muse-v83',F=['./','index.html','lumi.webp','lumi-blink.webp','sky.webp','home.webp','home-room.webp','home-mask.png','home-blink.webp','manifest.webmanifest','icon-192.png','icon-512.png'];
// 動きのコマ（motion/、約50MB）は版とは別のキャッシュに置き、版を上げても読み直さない。
// 1つの動きを差し替えるときは、M ではなく index.html の MOTION_CLIPS でその動きの v を上げる。古い版のコマは putMotion が消す。
const M='muse-motion-v66';
const isMotion=u=>new URL(u).pathname.includes('/motion/');
// 以前の版のキャッシュに入っているコマを M へ移す
async function keepMotion(name){
  const from=await caches.open(name),to=await caches.open(M);
  for(const q of await from.keys())if(isMotion(q.url)&&!await to.match(q)){const r=await from.match(q);if(r&&r.ok)await to.put(q,r)}
}
// コマを入れ、同じファイルの古い版（?v= 違い）を消す
async function putMotion(q,r){
  const c=await caches.open(M),u=new URL(q.url);
  await c.put(q,r);
  for(const k of await c.keys()){const o=new URL(k.url);if(o.pathname===u.pathname&&o.search!==u.search)await c.delete(k)}
}
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()){
    if(k===C||k===M)continue;
    if(/^muse-v\d+$/.test(k))await keepMotion(k).catch(()=>{});
    await caches.delete(k);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(C).then(k=>k.put('index.html',c));return r}).catch(()=>caches.match('index.html')));
  }else{
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
      if(res.ok&&isMotion(e.request.url)){const c=res.clone();e.waitUntil(putMotion(e.request,c).catch(()=>{}))}
      return res;
    })));
  }
});
