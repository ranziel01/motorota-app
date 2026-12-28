self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('workbox-precache')&&key.includes('/motorota-app/'))await caches.delete(key);
 await self.clients.claim();
})()));
