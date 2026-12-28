// A waiting version takes over only between games or after all tabs close.
const cacheName = 'jasperdk-craps-4.3.0';
const root = new URL('./', self.location).href;
const shell = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(f=>root+f);
self.addEventListener('install', event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(shell.map(url=>new Request(url,{cache:'reload'})))));
});
self.addEventListener('message', event=>{
  if(event.data==='activate') event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('jasperdk-craps-')&&k!==cacheName).map(k=>caches.delete(k)))));
});
self.addEventListener('fetch', event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||!url.href.startsWith(root))return;
  url.search='';
  const key=url.href===root?shell[0]:url.href;
  if(shell.includes(key))event.respondWith(caches.open(cacheName).then(c=>c.match(key)).then(hit=>hit||fetch(event.request)));
});
