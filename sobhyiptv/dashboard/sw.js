// Keeps the dashboard's own files for a fast start; live data always comes from the server.
var C = 'grinta-dash-v6105';
var FILES = ['./','estimates.js?v=3302','cloud-reports.js?v=3310','feed.js?v=3309','revenue.js?v=3308','revenue.css?v=3302', 'index.html', 'discover.js?v=4240','art/grinta-discover.webp','art/discover-library.webp','ops35.js?v=3701','decision60.css?v=6010','features60.js?v=6013','app.js?v=6105','qrcode.js?v=3306','vault.js?v=6100','commerce-admin.js?v=3501','dashboard.css?v=6105','campaign.js?v=3225', 'manifest.json?v=3701', 'icon.svg', '../common.css', '../config.js', '../vendor/supabase.js', '../plans.js?v=3', '../plans.css?v=1'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.addAll(FILES); })); e.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x.indexOf('grinta-dash-')===0 && x !== C; }).map(function (x) { return caches.delete(x); })); })); });
const publicFiles=new Set(FILES.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!publicFiles.has(req.url)||req.headers.has('Authorization'))return;
 e.respondWith(fetch(req).then(async r=>{
   if(r.ok&&!r.redirected&&!/private|no-store/i.test(r.headers.get('Cache-Control')||'')){
     try{await (await caches.open(C)).put(req,r.clone())}catch(_){}
   }
   return r;
 },async()=> (await caches.open(C)).match(req)));
});
self.addEventListener('push',e=>{
 const kind=String(e.data?.json()?.kind||'');
 const id=/^support:([1-9][0-9]{0,18})$/.exec(kind)?.[1];
 const parts=/^(clients|codes|revenue|subscription|paid|void):([a-f0-9-]{36})$/.exec(kind);
 const key=id?'support':parts?.[1]||kind;
 const route=parts?(key==='clients'||key==='codes'?'license':'payment'):null;
 const titles={support:'رسالة من عميل',clients:'تم تفعيل اشتراك عميل',codes:'تم تجديد الاشتراك',subscription:'طلب اشتراك جديد',paid:'تم تأكيد الدفع',void:'تم إلغاء حركة مالية',revenue:'تسجيل حركة مالية'};
 if(!Object.prototype.hasOwnProperty.call(titles,key))return;
 const title=titles[key];
 const body=id?'اضغط لقراءة الرسالة والرد عليها':route==='license'?'اضغط لفتح بيانات العميل واشتراكه':key==='subscription'?'اضغط لمراجعة طلب الاشتراك':'اضغط لعرض تفاصيل العملية';
 e.waitUntil(self.registration.showNotification(title,{body,tag:'grinta-'+kind,data:{id,route,ref:parts?.[2]},icon:'icon-192.png'}));
});
self.addEventListener('notificationclick',e=>{
 const id=e.notification.data?.id;
 const target=new URL(self.registration.scope);
 if(/^[1-9][0-9]{0,18}$/.test(id))target.searchParams.set('feedback',id);
 const {route,ref}=e.notification.data||{};
 if(['license','payment'].includes(route)&&/^[a-f0-9-]{36}$/.test(ref))target.searchParams.set(route,ref);
 e.notification.close();
 e.waitUntil((async()=>{
   const windows=await self.clients.matchAll({type:'window'});
   const current=windows.find(c=>c.url.startsWith(self.registration.scope));
   if(!current)return self.clients.openWindow(target.href);
   await current.focus();
   if(target.search)current.postMessage(id?{openFeedback:id}:{route,ref});
 })());
});
