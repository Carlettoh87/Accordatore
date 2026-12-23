"use strict";
var CACHE = "accordatore-v1";
var SHELL = ["./", "./index.html", "./icon.png", "./icon-512.png", "./manifest.webmanifest"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); })
    .then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

/* Network-first con timeout di 4 secondi, poi cache: come Svuotafrigo. */
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; /* AI e ricerche: solo rete */
  e.respondWith(new Promise(function (resolve) {
    var done = false;
    var timer = setTimeout(function () {
      if (done) return;
      caches.match(e.request).then(function (hit) {
        if (hit && !done) { done = true; resolve(hit); }
      });
    }, 4000);
    fetch(e.request).then(function (res) {
      clearTimeout(timer);
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      if (!done) { done = true; resolve(res); }
    }).catch(function () {
      clearTimeout(timer);
      caches.match(e.request).then(function (hit) {
        if (!done) { done = true; resolve(hit || caches.match("./index.html")); }
      });
    });
  }));
});
