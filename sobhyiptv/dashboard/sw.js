// Keeps the dashboard's own files for a fast start; live data always comes from the server.
var C = 'grinta-dash-v3601';
var FILES = ['./','estimates.js?v=3302','cloud-reports.js?v=3310','feed.js?v=3309','revenue.js?v=3308','revenue.css?v=3302', 'index.html', 'discover.js?v=3316','art/grinta-discover.webp','art/discover-library.webp','ops35.js?v=3601','app.js?v=3601','qrcode.js?v=3306','vault.js?v=3306','commerce-admin.js?v=3501','dashboard.css?v=3601','campaign.js?v=3225', 'manifest.json?v=3601', 'icon.svg', '../common.css', '../config.js', '../vendor/supabase.js', '../plans.js?v=3', '../plans.css?v=1'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x.indexOf('grinta-dash-')===0 && x !== C; }).map(function (x) { return caches.delete(x); })); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(C).then(function (c) { if(cp.ok)c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request); }));
});
