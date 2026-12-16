// 旧版手机版（Flet）留在手机里的缓存程序：这个版本一装上就把自己和旧缓存删掉，再刷新页面，换成新的轻量版
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll())
    .then(cs => cs.forEach(c => c.navigate(c.url)))));
