const base=self.registration.scope,prefix='fb:'+base+':',key=prefix+'1798513248424'
const urls=['index.html','manifest.webmanifest','icon-192.png','icon-180.png','icon-512.png','maskable.png'].map(f=>new URL(f,base).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(urls.map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const u=new URL(e.request.url);u.search=''
 const target=u.href===base?urls[0]:u.href
 if(urls.includes(target))e.respondWith(caches.open(key).then(c=>c.match(target)).then(r=>r||fetch(e.request)))
})