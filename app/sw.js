// Offline-Betrieb: Nach dem ersten Laden kommt alles auch ohne Netz.
// Seiten und Artikelliste: zuerst Netz (kurz warten), sonst letzte gespeicherte Fassung.
// Schriften und Barcode-Leser: zuerst Speicher. Nach einer Änderung in vendor/ VERSION erhöhen.
const VERSION='1';
const PREFIX='vereinsbekleidung-';
const CACHE=PREFIX+VERSION;
const CORE=['./','katalog.json','vendor/fonts/barlow-400.woff2','vendor/fonts/barlow-600.woff2','vendor/fonts/barlow-condensed-700.woff2'];
const SCANNER=['vendor/zxing/reader.js','vendor/zxing/reader.wasm'];
const NETZ_WARTEN=4000;

self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'})))));
});
self.addEventListener('activate',e=>{
  // Auf derselben Domain liegt auch die Vereinswebsite: nur eigene Speicher aufräumen.
  e.waitUntil(caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
// Der grosse Barcode-Leser wird nur auf Geräten gespeichert, die ihn brauchen.
self.addEventListener('message',e=>{
  if(e.data!=='scanner')return;
  e.waitUntil(caches.open(CACHE).then(async c=>{
    for(const u of SCANNER)if(!await c.match(u))await c.add(u);
  }).catch(()=>{}));
});

async function netzZuerst(req,key,e){
  const c=await caches.open(CACHE);
  const netz=fetch(req).then(async r=>{
    if(r.ok&&!r.redirected)await c.put(key,r.clone());
    return r;
  });
  e.waitUntil(netz.catch(()=>{}));
  const alt=await c.match(key);
  if(!alt)return netz;
  const warten=new Promise(ok=>setTimeout(ok,NETZ_WARTEN,alt));
  return Promise.race([netz.then(r=>r.ok?r:alt,()=>alt),warten]);
}
async function speicherZuerst(req){
  const c=await caches.open(CACHE);
  const alt=await c.match(req,{ignoreSearch:true});
  if(alt)return alt;
  const r=await fetch(req);
  if(r.ok)await c.put(req,r.clone());
  return r;
}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),basis=new URL('./',self.location).href;
  if(e.request.method!=='GET'||!u.href.startsWith(basis))return;
  const pfad=u.href.slice(basis.length).split(/[?#]/)[0];
  if(pfad===''||pfad==='index.html')e.respondWith(netzZuerst(e.request,basis,e));
  else if(pfad==='katalog.json')e.respondWith(netzZuerst(e.request,basis+'katalog.json',e));
  else if(pfad.startsWith('vendor/'))e.respondWith(speicherZuerst(e.request));
});
