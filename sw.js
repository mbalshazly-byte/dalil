var F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open('v1').then(function(c){return c.addAll(F);}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||fetch(e.request);}));});
