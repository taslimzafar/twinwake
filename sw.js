const key='twinwake-v6'
const files=['./','index.html','install.js?v=6','sea.css?v=6','scene.js?v=4','music.js','game.js?v=6','routes.js?v=3','rank.js?v=3','levels.js?v=2','engine.js?v=2','app.webmanifest?v=5','icon.png','small.png']
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('twinwake-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(key).then(async c=>{
 let cached=await c.match(e.request,{ignoreSearch:true})
 try{let res=await fetch(e.request);if(res.ok&&cached)await c.put(e.request,res.clone());return res.ok?res:cached||res}
 catch{return cached||Response.error()}
 }))
}

