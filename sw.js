var F=['./','index.html','manifest.json','icon.png','icon192.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open('v4').then(function(c){return c.addAll(F);}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||fetch(e.request);}));});
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(Promise.all([caches.delete('v1'),caches.delete('v2'),caches.delete('v3')]).then(function(){return clients.claim();}));});
