/* English Lab — service worker: офлайн-кэш всего приложения.
   При обновлении файлов приложения увеличьте VERSION (например, elab-v2 -> elab-v3). */
const VERSION = "elab-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/store.js",
  "./js/views.js",
  "./js/views2.js",
  "./js/app.js",
  "./data/igor.js",
  "./data/wife.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      // Кэшируем каждый файл отдельно: если один необязательный файл не загрузится,
      // установка всё равно завершится и офлайн-режим будет работать.
      return Promise.all(ASSETS.map(function (url) {
        return fetch(new Request(url, { cache: "reload" })).then(function (resp) {
          if (resp && resp.ok) return cache.put(url, resp);
        }).catch(function () { /* пропускаем недоступный файл */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) {
          return k === VERSION ? Promise.resolve() : caches.delete(k);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (resp) {
        if (resp && resp.ok && resp.type === "basic") {
          const copy = resp.clone();
          caches.open(VERSION).then(function (cache) { cache.put(req, copy); });
        }
        return resp;
      }).catch(function () {
        if (req.mode === "navigate") return caches.match("./index.html");
        return new Response("Offline", { status: 503, statusText: "Offline" });
      });
    })
  );
});

self.addEventListener("message", function (event) {
  if (event.data === "skipWaiting") self.skipWaiting();
});
