const C='muse-v3',F=['./','index.html','lumi.webp','lumi-anshin.webp','lumi-terewarai.webp','lumi-hotto.webp','lumi-uttori.webp','lumi-kyomi.webp','lumi-shuchu.webp','lumi-nemui.webp','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
