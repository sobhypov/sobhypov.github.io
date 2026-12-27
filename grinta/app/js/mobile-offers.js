(function(){
if(window.GrintaAdMedia)return;
var brandPaths={"facebook":"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z","youtube":"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z","tiktok":"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z","instagram":"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"};
var social={facebook:['Facebook','f','#1877f2','https://facebook.com/'],youtube:['YouTube','▶','#ff0033','https://youtube.com/@'],tiktok:['TikTok','♪','#24242b','https://tiktok.com/@'],instagram:['Instagram','◎','#b52c83','https://instagram.com/']};
function url(k,v){v=String(v||'').trim();if(!v||!social[k])return '';if(/^https:\/\//i.test(v)){try{var u=new URL(v),h=u.hostname.toLowerCase().replace(/^www\./,'');if(h===k+'.com'||(k==='youtube'&&h==='youtu.be'))return u.href;}catch(e){}return '';}v=v.replace(/^@/,'');return /^[a-zA-Z0-9._-]{1,100}$/.test(v)?social[k][3]+v:'';}
function el(t,txt){var n=document.createElement(t);if(txt)n.textContent=txt;return n;}
function links(s){var box=el('div');box.style.cssText='display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:8px 0';Object.keys(social).forEach(function(k){var u=url(k,(s.social||{})[k]);if(!u)return;var a=el('a'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),path=document.createElementNS('http://www.w3.org/2000/svg','path');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','20');svg.setAttribute('height','20');svg.setAttribute('fill','currentColor');path.setAttribute('d',brandPaths[k]);svg.appendChild(path);a.append(svg,document.createTextNode(' '+social[k][0]));a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.style.cssText='display:inline-flex;align-items:center;gap:7px;color:white;background:'+social[k][2]+';padding:8px 14px;border-radius:10px;text-decoration:none;font-weight:bold';box.append(a);});return box;}
function media(s,cls){var video=/^https:\/\//i.test(s.video||''),img=/^https:\/\//i.test(s.image||'');if(!video&&!img)return null;
var n=el(video?'video':'img');n.className=cls||'';n.style.objectFit='contain';n.src=video?s.video:s.image;
if(video){n.muted=true;n.loop=true;n.autoplay=true;n.playsInline=true;n.preload='metadata';if(img)n.poster=s.image;}else n.alt=s.text||'إعلان';
n.tabIndex=0;n.setAttribute('role','button');n.setAttribute('aria-label','تكبير الإعلان');n.style.cursor='pointer';
function open(){var d=el('dialog');d.style.cssText='background:#151827;color:white;border:1px solid #546078;border-radius:18px;width:min(90vw,900px);max-height:88vh;padding:18px;direction:rtl;z-index:10000';var close=el('button','إغلاق');close.onclick=function(){d.close()};d.append(close);var m=el(video?'video':'img');m.src=n.src;m.style.cssText='display:block;width:100%;max-height:65vh;object-fit:contain;margin:12px auto';if(video){m.controls=true;m.autoplay=true;m.playsInline=true;}d.append(m,el('h3',s.text||''),links(s));d.onclose=function(){if(video)m.pause();d.remove();if(n.isConnected)n.focus();};document.body.append(d);d.showModal();close.focus();}
n.onclick=open;n.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}};return n;}
window.GrintaAdMedia={media:media,links:links,url:url,social:social};
})();

/* Viewer-facing ad carousel and subscription cards for the responsive mobile home. */
(function () {
  'use strict';
  var home = document.getElementById('cinema-home'), index = 0, timer = null, signature = '';
  var names = { week: 'أسبوع', month: 'شهر', year: 'سنة', lifetime: 'مدى الحياة' };

  function support() { try { return window.Cloud ? Cloud.support() || {} : {}; } catch (e) { return {}; } }
  function enabledPlans(sp) {
    return (Array.isArray(sp.plans) ? sp.plans : []).filter(function (p) {
      return p && p.enabled !== false && p.price != null && String(p.price).trim() !== '' && names[p.type];
    });
  }
  function validSlides(sp) {
    var cfg = sp.freeAds || {};
    return cfg.enabled === false ? [] : (Array.isArray(cfg.slides) ? cfg.slides : []).filter(function (s) {
      return s && (/^https:\/\//i.test(String(s.video||'')) || String(s.text || '').trim() || /^https:\/\//i.test(String(s.image || '')));
    });
  }
  function h(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }
  function waNumber(raw) {
    var d = String(raw || '').replace(/[^0-9]/g, '');
    return /^01[0-9]{9}$/.test(d) ? '2' + d : d;
  }
  function orderId(plan, sp) {
    var key = 'grinta-order:' + JSON.stringify([plan.type, plan.price, plan.currency, sp.instapay]);
    try { var saved = sessionStorage.getItem(key); if (saved) return saved; } catch (e) { /* private mode */ }
    var id = 'GR-' + Date.now().toString(36).toUpperCase().slice(-7);
    try { sessionStorage.setItem(key, id); } catch (e) { /* private mode */ }
    return id;
  }
  function openPlan(plan) {
    var sp = support(), old = document.getElementById('grinta-mobile-payment');
    if (old) old.remove();
    var overlay = h('div', 'gr-mobile-payment-overlay'); overlay.id = 'grinta-mobile-payment';
    var box = h('section', 'gr-mobile-payment'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    var head = h('div', 'gr-mobile-payment-head');
    head.append(h('h2', '', 'تفاصيل باقة ' + names[plan.type]), h('button', 'gr-offer-close', 'إغلاق'));
    head.lastChild.type = 'button'; head.lastChild.onclick = function () { overlay.remove(); };
    box.append(head);
    box.append(h('div', 'gr-mobile-payment-price', String(plan.price) + ' ' + (plan.currency || 'ج.م')));
    if (plan.details) box.append(h('p', 'gr-mobile-payment-detail', plan.details));
    var id = orderId(plan, sp);
    box.append(h('p', 'gr-mobile-payment-ref', 'رقم الطلب: ' + id));
    if (sp.instapay) {
      var address = h('div', 'gr-mobile-instapay'); address.append(h('span', '', 'حوّل قيمة الباقة إلى InstaPay'), h('b', '', sp.instapay));
      var copy = h('button', 'gr-offer-action', 'نسخ عنوان التحويل'); copy.type = 'button'; copy.onclick = function () {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(sp.instapay).then(function () { copy.textContent = 'تم النسخ'; }, function () { copy.textContent = sp.instapay; });
        else copy.textContent = sp.instapay;
      };
      address.append(copy); box.append(address);
    } else box.append(h('p', 'gr-mobile-payment-note', 'بيانات InstaPay لسه مش مضافة في لوحة التحكم. تواصل مع الدعم لتأكيد طريقة التحويل قبل الدفع.'));
    box.append(h('p', 'gr-mobile-payment-note', 'بعد التحويل، ابعت صورة الإيصال للدعم. التفعيل بيتم بعد مراجعة التحويل.'));
    var phone = waNumber(sp.whatsapp || sp.phone);
    if (phone) {
      var message = 'مرحبًا، أريد تفعيل باقة ' + names[plan.type] + ' بمبلغ ' + plan.price + ' ' + (plan.currency || 'ج.م') + '.\nرقم الطلب: ' + id + '\nسأرفق صورة التحويل بعد الإرسال.';
      var wa = h('a', 'gr-mobile-whatsapp', 'إرسال صورة التحويل للدعم على واتساب');
      wa.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message); wa.target = '_blank'; wa.rel = 'noopener'; box.append(wa);
    } else {
      var contact = h('button', 'gr-mobile-whatsapp', 'بيانات واتساب غير مضافة · تواصل مع الدعم'); contact.type = 'button';
      contact.onclick = function () { if (window.Cloud) Cloud.openSupport(); };
      box.append(contact);
    }
    overlay.append(box); overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });
    document.body.append(overlay); box.querySelector('.gr-offer-close').focus();
  }
function acceptsAd(config,paid,platform){
 var audience=config.audience||'free',target=config.platform||'all';
 return config.enabled!==false && (audience==='all'||audience===(paid?'paid':'free')) &&
 (target==='all'||target===platform||(target==='tv'&&(platform==='samsung'||platform==='lg'))||(target==='mobile'&&(platform==='android'||platform==='ios')));
}
  function render() {
    if (!home) return;
    var sp=support(), cfg=sp.freeAds||{}, paid=document.documentElement.classList.contains('grinta-pro-mode');
    var platform='web';
    var ads=acceptsAd(cfg,paid,platform)?validSlides(sp):[],plans=enabledPlans(sp),sig=JSON.stringify([ads,plans,cfg.showPlans,cfg.duration,sp.instapay,sp.whatsapp,sp.phone]);
    var old = document.getElementById('grinta-mobile-offers');
    
    if (!ads.length && !plans.length) { var op=document.querySelector('.gr-mobile-plans-section');if(op)op.remove();if (old) old.remove(); clearInterval(timer); timer = null; signature = sig; return; }
    if (old && old.parentNode === home && signature === sig) return;
    signature = sig; index = Math.min(index, Math.max(0, ads.length - 1));
    if (old) old.remove();
    var oldPlans=document.querySelector('.gr-mobile-plans-section');if(oldPlans)oldPlans.remove();
    var card = h('section', 'gr-mobile-offers'); card.id = 'grinta-mobile-offers'; card.setAttribute('aria-label', 'العروض والباقات');
    if (ads.length) {
      var slide = ads[index], stage = h('div', 'gr-mobile-offer-stage'), media;
      media=GrintaAdMedia.media(slide,'gr-mobile-offer-art');
      if(!media)media=h('div','gr-mobile-offer-art gr-mobile-offer-placeholder','GRINTA');
      var copy = h('div', 'gr-mobile-offer-copy');
      copy.append(h('small', 'gr-mobile-offer-kicker', 'عروض GRINTA'), h('h2', '', slide.text || ''));
      copy.append(GrintaAdMedia.links(slide));stage.append(media, copy); card.append(stage);
      if (ads.length > 1) {
        var controls = h('div', 'gr-mobile-offer-controls');
        var prev = h('button', '', 'السابق'), next = h('button', '', 'التالي');
        prev.type = next.type = 'button';
        prev.onclick = function () { index = (index + ads.length - 1) % ads.length; signature = ''; render(); };
        next.onclick = function () { index = (index + 1) % ads.length; signature = ''; render(); };
        controls.append(prev, h('span', '', (index + 1) + ' / ' + ads.length), next); card.append(controls);
      }
    }
    if (plans.length && cfg.showPlans!==false) {
      var title = h('h3', 'gr-mobile-plans-title', 'باقات التجديد');
      var strip = h('div', 'gr-mobile-plan-strip');
      plans.forEach(function (p) {
        var b = h('button', 'gr-mobile-plan-card'); b.type = 'button';
        b.append(h('strong', '', names[p.type]), h('b', '', String(p.price) + ' ' + (p.currency || 'ج.م')));
        if (p.details) b.append(h('small', '', p.details));
        b.append(h('span', '', 'تفاصيل الاشتراك ›')); b.onclick = function () { openPlan(p); }; strip.append(b);
      });
      var planSection=h('section','gr-mobile-offers gr-mobile-plans-section');planSection.setAttribute('aria-label','باقات الاشتراك');planSection.append(title,strip);
    }
    home.prepend(card);if(plans.length && cfg.showPlans!==false){card.after(planSection);}
    clearInterval(timer); timer = ads.length > 1 ? setInterval(function () { index = (index + 1) % ads.length; signature = ''; render(); }, Math.max(5, Math.min(60, Number((sp.freeAds || {}).duration) || 8)) * 1000) : null;
  }
  if (!home) return;
  if (window.MutationObserver) new MutationObserver(function () { render(); }).observe(home, { childList: true });
  document.addEventListener('grinta-cloud-sync', render);
  render();
  setInterval(render, 12000);
})();
