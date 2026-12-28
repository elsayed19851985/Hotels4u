/* Service worker للتطبيق: لا يخزن أي شيء.
   كل طلب يمر مباشرة إلى الشبكة، فأي تحديث للموقع يظهر فوراً.
   v3: يمسح أي نسخة قديمة محفوظة على الجهاز عند التحديث. */
var SW_VERSION = 'v3-2026-12-29';

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* بدون اعتراض وبدون تخزين: المتصفح يجلب كل طلب من الشبكة */
self.addEventListener('fetch', function () {
  return;
});
