const VERSION='95';
const CACHE='carnet-v'+VERSION;
const SHELL=['./','./index.html','./poissons.js?v='+VERSION,'./peintures.json','./unesco.json','./monde.json','./villes.json','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('carnet-v')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  // photos d'espèces (iNaturalist) : gardées sur le téléphone pour le hors ligne, d'une version à l'autre
  if(e.request.method==='GET'&&e.request.destination==='image'&&/^(inaturalist-open-data\.s3\.amazonaws\.com|static\.inaturalist\.org)$/.test(u.hostname)){
    e.respondWith(caches.open('stats-poissons').then(async c=>{const hit=await c.match(e.request.url);if(hit)return hit;const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request.url,r.clone()).catch(()=>{});return r}));return}
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // la synchro GitHub passe toujours par le réseau
  const page=e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html');
  e.respondWith(caches.open(CACHE).then(async c=>{
    if(page){ // réseau d'abord : toujours la dernière version, le cache seulement hors ligne
      try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok)c.put('./index.html',r.clone());return r}
      catch(_){return (await c.match('./index.html'))||Response.error()}
    }
    // poissons.js?v=… : la version demandée par la page, l'ancienne seulement hors ligne
    const old=()=>c.match(e.request,{ignoreSearch:true}),js=u.pathname.endsWith('/poissons.js');
    const hit=js?await c.match(e.request):await old();
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit||old());
    return hit||net;
  }));
});
