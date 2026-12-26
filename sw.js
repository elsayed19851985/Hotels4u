/* Service worker للتطبيق: لا يخزن أي شيء.
   كل طلب يمر مباشرة إلى الشبكة، فأي تحديث للموقع يظهر فوراً. */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

/* بدون اعتراض وبدون تخزين: المتصفح يجلب كل طلب من الشبكة */
self.addEventListener('fetch', function () {
  return;
});
