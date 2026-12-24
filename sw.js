const C='zad-v4';
const ASSETS=[
  './','./index.html','./manifest.webmanifest','./icon.svg',
  './assets/app-theme.css','./assets/app-shell.js',
  './assets/Tajawal-Regular.ttf','./assets/Tajawal-Bold.ttf',
  './assets/Amiri-Regular.ttf','./assets/AmiriQuran-Regular.ttf',
  './assets/cat_adhkar.png','./assets/cat_quran.png','./assets/cat_prayer.png','./assets/cat_audio.png',
  './assets/cat_worship.png','./assets/cat_library.png','./assets/cat_kids.png','./assets/cat_activity.png',
  './assets/cat_search.png','./assets/cat_settings.png',
  './assets/hc_morning.jpg','./assets/hc_evening.jpg','./assets/hc_quran.jpg','./assets/hc_prayer.jpg',
  './assets/radio_card_day.jpg','./assets/radio_card_night.jpg','./assets/salawat_card.jpg'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const isPage=e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('/index.html');if(isPage){e.respondWith(fetch(e.request).then(res=>{const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl));return res}).catch(()=>caches.match(e.request,{ignoreSearch:true})))}else{e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{const f=fetch(e.request).then(res=>{const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl));return res}).catch(()=>r);return r||f}))}});
