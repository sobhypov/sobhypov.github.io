(function(){
if(window.GrintaAdMedia)return;
var social={facebook:['Facebook','f','#1877f2','https://facebook.com/'],youtube:['YouTube','▶','#ff0033','https://youtube.com/@'],tiktok:['TikTok','♪','#24242b','https://tiktok.com/@'],instagram:['Instagram','◎','#b52c83','https://instagram.com/']};
function url(k,v){v=String(v||'').trim();if(!v||!social[k])return '';if(/^https:\/\//i.test(v)){try{var u=new URL(v),h=u.hostname.toLowerCase().replace(/^www\./,'');if(h===k+'.com'||(k==='youtube'&&h==='youtu.be'))return u.href;}catch(e){}return '';}v=v.replace(/^@/,'');return /^[a-zA-Z0-9._-]{1,100}$/.test(v)?social[k][3]+v:'';}
function el(t,txt){var n=document.createElement(t);if(txt)n.textContent=txt;return n;}
function links(s){var box=el('div');box.style.cssText='display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:8px 0';Object.keys(social).forEach(function(k){var u=url(k,(s.social||{})[k]);if(!u)return;var a=el('a',social[k][1]+' '+social[k][0]);a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.style.cssText='color:white;background:'+social[k][2]+';padding:8px 14px;border-radius:10px;text-decoration:none;font-weight:bold';box.append(a);});return box;}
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
    var ads=acceptsAd(cfg,paid,platform)?validSlides(sp):[],plans=paid?[]:enabledPlans(sp),sig=JSON.stringify([ads,plans,cfg.duration,sp.instapay,sp.whatsapp,sp.phone]);
    var old = document.getElementById('grinta-mobile-offers');
    if (!ads.length && !plans.length) { if (old) old.remove(); clearInterval(timer); timer = null; signature = sig; return; }
    if (old && old.parentNode === home && signature === sig) return;
    signature = sig; index = Math.min(index, Math.max(0, ads.length - 1));
    if (old) old.remove();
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
    if (plans.length && !(ads.length && cfg.hidePlans!==false)) {
      var title = h('h3', 'gr-mobile-plans-title', 'باقات التجديد');
      var strip = h('div', 'gr-mobile-plan-strip');
      plans.forEach(function (p) {
        var b = h('button', 'gr-mobile-plan-card'); b.type = 'button';
        b.append(h('strong', '', names[p.type]), h('b', '', String(p.price) + ' ' + (p.currency || 'ج.م')));
        if (p.details) b.append(h('small', '', p.details));
        b.append(h('span', '', 'تفاصيل الاشتراك ›')); b.onclick = function () { openPlan(p); }; strip.append(b);
      });
      card.append(title, strip);
    }
    home.append(card);
    clearInterval(timer); timer = ads.length > 1 ? setInterval(function () { index = (index + 1) % ads.length; signature = ''; render(); }, Math.max(5, Math.min(60, Number((sp.freeAds || {}).duration) || 8)) * 1000) : null;
  }
  if (!home) return;
  if (window.MutationObserver) new MutationObserver(function () { render(); }).observe(home, { childList: true });
  document.addEventListener('grinta-cloud-sync', render);
  render();
  setInterval(render, 12000);
})();
