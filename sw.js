// AWS Study Hub — offline service worker (auto-generated).
// Precaches the app shell, question banks and UI images so the whole app opens offline.
const VERSION='v3-2026-12-18';
const CACHE='aws-study-hub-'+VERSION;
const PRECACHE=[
 "./",
 "academy-intelligence.js",
 "academy-labs.js",
 "academy-missions.js",
 "atelier-finish.css",
 "atelier-finish.js",
 "audio-learn.js",
 "coach.js",
 "crystal-glass.css",
 "dashboard-jewels.css",
 "exam-bank-2026.js",
 "exam-bank.js",
 "exam-papers.js",
 "flashcards.js",
 "frosted-premium.css",
 "icon-registry.js",
 "index.html",
 "mastery-notes.css",
 "mastery-notes.js",
 "mobile-adapt.css",
 "mobile-menu.js",
 "notifications.js",
 "podcast-data-local.js",
 "podcast-data.json",
 "podcast-timing.js",
 "podcast.js",
 "premium.js",
 "questions.js",
 "readability.css",
 "readability.js",
 "refined-glass.css",
 "saas-polish.css",
 "schema.css",
 "schema.js",
 "silk-upgrade.css",
 "silk-upgrade.js",
 "studyplan.js",
 "theme-v3.css",
 "assets/01-astronaut-hero.png",
 "assets/02-aws-learn-build-grow.png",
 "assets/03-achievement-trophy.png",
 "assets/04-aws-certified-badge.png",
 "assets/05-crown-achievement.png",
 "assets/06-mission-checklist.png",
 "assets/07-security-shield.png",
 "assets/08-aws-cloud-services.png",
 "assets/09-aws-rocket.png",
 "assets/10-play-learn-earn.png",
 "assets/cinematic-ocean-background.webp",
 "assets/cinematic-ocean.webp",
 "assets/cinematic-wave-original.svg",
 "assets/cinematic-wave-still.svg",
 "assets/cinematic-wave.svg"
];

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    // Fetch every file fresh and ignore individual failures so one missing asset cannot break install.
    await Promise.allSettled(PRECACHE.map(async url=>{
      try{
        const res=await fetch(new Request(url,{cache:'reload'}));
        if(res&&res.ok) await cache.put(url,res);
      }catch(e){}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.indexOf('aws-study-hub-')===0&&k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin) return;      // let fonts/CDNs go straight to the network
  if(req.headers.has('range')) return;                // let audio range requests stream from network

  // Pages: network first (so updates arrive), fall back to the cached app shell when offline.
  if(req.mode==='navigate'){
    event.respondWith((async()=>{
      try{
        const fresh=await fetch(req);
        if(fresh&&fresh.ok){ const c=await caches.open(CACHE); c.put('index.html',fresh.clone()).catch(()=>{}); }
        return fresh;
      }catch(e){
        const c=await caches.open(CACHE);
        return (await c.match('index.html')) || (await c.match('./')) || new Response('<h1>Offline</h1>',{status:503,headers:{'Content-Type':'text/html'}});
      }
    })());
    return;
  }

  // Static files: cache first (instant, works offline), refreshed in the background when online.
  const netUpdate=fetch(req).then(res=>{
    if(res&&res.ok&&res.type==='basic'){
      caches.open(CACHE).then(c=>c.put(req,res.clone())).catch(()=>{});
    }
    return res;
  });
  event.waitUntil(netUpdate.then(()=>{}).catch(()=>{}));
  event.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const cached=await c.match(req,{ignoreSearch:true});
    if(cached) return cached;
    try{
      return await netUpdate;
    }catch(e){
      return new Response('',{status:504,statusText:'Offline'});
    }
  })());
});
