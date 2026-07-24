/* ==========================================================
   NAIKFX v3.0 PRO
   SERVICE WORKER
========================================================== */

const CACHE_NAME = "naikfx-v3.0.0";

const STATIC_ASSETS = [

"/",

"/index.html",

"/css/index.css",
"/css/gaming.css",

"/js/script.js",
"/js/gaming.js",
"/js/particles.js",

"/manifest.json",

"/assets/logo.png",
"/assets/favicon.png",
"/assets/icons/icon-192.png",
"/assets/icons/icon-512.png"

];

/* ==========================================================
   INSTALL
========================================================== */

self.addEventListener("install", event => {

event.waitUntil(

caches.open(CACHE_NAME)

.then(cache => cache.addAll(STATIC_ASSETS))

);

self.skipWaiting();

});

/* ==========================================================
   ACTIVATE
========================================================== */

self.addEventListener("activate", event => {

event.waitUntil(

caches.keys()

.then(keys=>{

return Promise.all(

keys.map(key=>{

if(key!==CACHE_NAME){

return caches.delete(key);

}

})

);

})

);

self.clients.claim();

});

/* ==========================================================
   FETCH
========================================================== */

self.addEventListener("fetch", event=>{

if(event.request.method!=="GET") return;

event.respondWith(

caches.match(event.request)

.then(cache=>{

if(cache){

return cache;

}

return fetch(event.request)

.then(network=>{

const clone=network.clone();

caches.open(CACHE_NAME)

.then(cache=>{

cache.put(event.request,clone);

});

return network;

})

.catch(()=>{

return caches.match("/index.html");

});

})

);

});

/* ==========================================================
   MESSAGE
========================================================== */

self.addEventListener("message",event=>{

if(event.data==="skipWaiting"){

self.skipWaiting();

}

});

