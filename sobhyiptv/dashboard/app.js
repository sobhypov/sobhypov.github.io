/* Grinta IPTV dashboard. Works on a computer and as a phone app (Add to Home Screen). */
(function () {
  'use strict';
  var CFG = window.SOBHY_CLOUD || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FEATURES = [
    ['live', 'القنوات اللايف'], ['vod', 'الأفلام'], ['series', 'المسلسلات'], ['library', 'المكتبات والترشيحات'],
    ['matches', 'الماتشات'], ['tables', 'الجداول والهدافين'], ['radio', 'الراديو والقرآن'], ['news', 'الأخبار'], ['free', 'القنوات المجانية']
  ];
  var PLANS = { month: 'شهر', year: 'سنة', custom: 'مدة خاصة', lifetime: 'مدى الحياة' };
  var ONLINE_MS = 3 * 60 * 1000;

  var sb = null, S = { tab: 'home', lic: [], dev: [], fb: [], msg: [], ads: [], set: {}, stats: null, q: '' };

  function toast(t) {
    var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 2600);
  }
  function fmtCode(c) { c = String(c || ''); return c.replace(/(\d{4})(?=\d)/g, '$1-'); }
  function fmtDate(d) { if (!d) return '—'; return new Date(d).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function ago(d) {
    if (!d) return '—';
    var s = (Date.now() - new Date(d).getTime()) / 1000;
    if (s < 60) return 'دلوقتي';
    if (s < 3600) return 'من ' + Math.round(s / 60) + ' دقيقة';
    if (s < 86400) return 'من ' + Math.round(s / 3600) + ' ساعة';
    return 'من ' + Math.round(s / 86400) + ' يوم';
  }
  function hours(min) { min = +min || 0; if (min < 60) return min + ' دقيقة'; return (Math.round(min / 6) / 10).toLocaleString('en-US') + ' ساعة'; }
  function online(d) { return d && d.last_seen && Date.now() - new Date(d.last_seen).getTime() < ONLINE_MS; }
  function licState(l) {
    if (!l) return 'none';
    if (l.status === 'revoked') return 'revoked';
    if (l.status === 'new') return 'new';
    if (l.expires_at && new Date(l.expires_at) < new Date()) return 'expired';
    return 'active';
  }
  function daysLeft(l) { if (!l || !l.expires_at) return null; return Math.ceil((new Date(l.expires_at) - Date.now()) / 86400000); }
  function licBadge(l) {
    var st = licState(l), dl = daysLeft(l);
    if (st === 'new') return '<span class="badge blue">لسه ما اتفعّلش</span>';
    if (st === 'revoked') return '<span class="badge bad">موقوف</span>';
    if (st === 'expired') return '<span class="badge bad">خلص</span>';
    if (dl === null) return '<span class="badge ok">مدى الحياة</span>';
    if (dl <= 7) return '<span class="badge warn">فاضل ' + dl + ' يوم</span>';
    return '<span class="badge ok">شغال · فاضل ' + dl + ' يوم</span>';
  }
  function licOf(d) { return S.lic.find(function (l) { return l.id === d.license_id; }); }
  function devName(d) { var l = licOf(d); return d.label || (l && l.customer_name) || ('تليفزيون ' + shortId(d.id)); }
  function shortId(id) { return String(id || '').replace(/-/g, '').slice(0, 6).toUpperCase(); }
  function waPhone(p) {
    p = String(p || '').replace(/[^\d+]/g, '');
    if (p.charAt(0) === '+') return p.slice(1);
    if (p.indexOf('00') === 0) return p.slice(2);
    if (/^01\d{9}$/.test(p)) return '2' + p; // Egyptian mobile
    return p;
  }
  function siteBase() { return location.href.replace(/dashboard\/.*$/, ''); }
  function installUrl() { return siteBase() + 'install/'; }

  function err(e) { console.error(e); toast('حصلت مشكلة: ' + ((e && (e.message || e.error_description)) || e)); }
  function q(p) { return p.then(function (r) { if (r.error) throw r.error; return r.data; }); }

  // ------------------------------------------------------------ data
  function load() {
    return Promise.all([
      q(sb.rpc('admin_stats')),
      q(sb.from('licenses').select('*').order('created_at', { ascending: false }).limit(2000)),
      q(sb.from('devices').select('id,license_id,label,platform,model,app_version,first_seen,last_seen,watch_minutes,last_msg_id').order('last_seen', { ascending: false }).limit(2000)),
      q(sb.from('feedback').select('*').order('created_at', { ascending: false }).limit(300)),
      q(sb.from('messages').select('*').order('id', { ascending: false }).limit(100)),
      q(sb.from('ads').select('*').order('id', { ascending: false }).limit(200)),
      q(sb.from('settings').select('*'))
    ]).then(function (r) {
      S.stats = r[0]; S.lic = r[1]; S.dev = r[2]; S.fb = r[3]; S.msg = r[4]; S.ads = r[5];
      S.set = {}; r[6].forEach(function (x) { S.set[x.key] = x.value; });
      render();
    }).catch(err);
  }

  // ------------------------------------------------------------ tabs
  var ICONS = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
    codes: '<path d="M15 7a4 4 0 11-3.9 4.9L3 20v-3l1-1v-2h2l1.1-1.1A4 4 0 0115 7z"/><circle cx="16" cy="9" r="1"/>',
    tvs: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    msgs: '<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>',
    support: '<path d="M12 21s-7-4.4-9.3-9A5.4 5.4 0 0112 6a5.4 5.4 0 019.3 6c-2.3 4.6-9.3 9-9.3 9z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>'
  };
  var TABS = [['home', 'الرئيسية'], ['codes', 'الأكواد'], ['tvs', 'التليفزيونات'], ['msgs', 'الرسايل والإعلانات'], ['support', 'الدعم الفني'], ['settings', 'الإعدادات']];
  function renderTabs() {
    var open = S.fb.filter(function (f) { return !f.handled; }).length;
    $('#tabs').innerHTML = TABS.map(function (t) {
      var n = t[0] === 'support' && open ? '<span class="n">' + open + '</span>' : '';
      var label = t[0] === 'msgs' && innerWidth < 900 ? 'الرسايل' : t[1];
      return '<button data-t="' + t[0] + '" class="' + (S.tab === t[0] ? 'on' : '') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[t[0]] + '</svg><span>' + label + '</span>' + n + '</button>';
    }).join('');
    $$('#tabs button').forEach(function (b) { b.onclick = function () { S.tab = b.dataset.t; S.q = ''; render(); scrollTo(0, 0); }; });
  }
  function render() {
    renderTabs();
    var v = $('#view');
    ({ home: vHome, codes: vCodes, tvs: vTvs, msgs: vMsgs, support: vSupport, settings: vSettings })[S.tab](v);
  }

  // ------------------------------------------------------------ home
  function vHome(v) {
    var s = S.stats || {};
    var exp = S.lic.filter(function (l) { var d = daysLeft(l); return licState(l) === 'active' && d !== null && d <= 7; });
    var daily = s.daily || [];
    var days = [];
    for (var i = 13; i >= 0; i--) {
      var dt = new Date(Date.now() - i * 86400000); var key = dt.toISOString().slice(0, 10);
      var hit = daily.find(function (x) { return x.day === key; });
      days.push({ d: dt, m: hit ? hit.minutes : 0 });
    }
    var max = Math.max.apply(null, days.map(function (x) { return x.m; }).concat([1]));
    v.innerHTML =
      '<div class="stats">' +
      stat(s.online || 0, 'أونلاين دلوقتي', 1) + stat(s.devices || 0, 'تليفزيون نزّل البرنامج') +
      stat(s.activated || 0, 'اشتراك شغال') + stat(s.active_today || 0, 'اشتغلوا آخر 24 ساعة') +
      stat(hours(s.minutes_today), 'مشاهدة النهارده') + stat(hours(s.minutes_30d), 'مشاهدة آخر 30 يوم') +
      stat(s.rating_avg ? '★ ' + s.rating_avg : '—', 'متوسط التقييم (' + (s.rating_count || 0) + ')') +
      stat(s.feedback_open || 0, 'رسايل دعم جديدة') +
      '</div>' +
      '<h2>ساعات المشاهدة آخر 14 يوم</h2><div class="card"><div class="bars">' +
      days.map(function (x) {
        return '<div title="' + hours(x.m) + '"><i style="height:' + Math.round(x.m / max * 100) + '%"></i><span>' + x.d.getDate() + '</span></div>';
      }).join('') + '</div></div>' +
      '<h2>اشتراكات بتخلص خلال أسبوع</h2>' +
      (exp.length ? '<div class="list">' + exp.map(licItem).join('') + '</div>' : '<div class="card empty">مفيش اشتراكات قربت تخلص</div>') +
      '<h2>نسخ البرنامج على التليفزيونات</h2><div class="card">' +
      (Object.keys(s.versions || {}).map(function (k) { return '<span class="badge" style="margin:3px">' + esc(k) + ' : ' + s.versions[k] + '</span>'; }).join('') || '<span class="mut">لسه مفيش تليفزيونات</span>') +
      '</div>';
    bindLic(v);
  }
  function stat(val, k, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="v">' + esc(val) + '</div><div class="k">' + esc(k) + '</div></div>'; }

  // ------------------------------------------------------------ codes
  var draft = { plan: 'month', days: 30, feats: {} };
  function vCodes(v) {
    var list = S.lic.filter(function (l) {
      if (!S.q) return true;
      var t = (l.customer_name || '') + ' ' + (l.customer_phone || '') + ' ' + l.code + ' ' + (l.note || '');
      return t.toLowerCase().indexOf(S.q.toLowerCase().replace(/-/g, '')) >= 0 || t.indexOf(S.q) >= 0;
    });
    v.innerHTML =
      '<div class="card"><div class="row" style="justify-content:space-between"><b style="font-size:17px">كود تفعيل جديد</b></div>' +
      '<div class="grid2"><div><label>اسم العميل</label><input id="c-name"></div><div><label>موبايل العميل (واتساب)</label><input id="c-phone" class="ltr" inputmode="tel" placeholder="01xxxxxxxxx"></div></div>' +
      '<label>المدة</label><div class="seg" id="c-plan">' +
      ['month', 'year', 'custom', 'lifetime'].map(function (p) { return '<button data-p="' + p + '" class="' + (draft.plan === p ? 'on' : '') + '">' + PLANS[p] + '</button>'; }).join('') + '</div>' +
      '<div id="c-days-wrap" class="' + (draft.plan === 'custom' ? '' : 'hidden') + '"><label>عدد الأيام</label><input id="c-days" type="number" min="1" value="' + draft.days + '" inputmode="numeric"></div>' +
      '<div class="grid2"><div><label>عدد التليفزيونات على الكود</label><input id="c-max" type="number" min="1" value="1" inputmode="numeric"></div><div><label>ملاحظة (مبلغ التحويل مثلاً)</label><input id="c-note"></div></div>' +
      '<label>العميل يشوف إيه من البرنامج</label><div class="feats">' + featBoxes(draft.feats, 'cf') + '</div>' +
      '<label>عدد الأكواد بنفس الإعدادات (١ إلى ٢٠)</label><input type="number" min="1" max="20" id="c-count" value="1">' +
      '<button class="btn sm" id="c-trial">تجربة يوم واحد</button>' +
      '<button class="btn pri" id="c-go" style="width:100%;margin-top:14px">طلّع الكود</button>' +
      '<div id="c-out"></div></div>' +
      '<h2>كل الأكواد (' + S.lic.length + ')</h2>' +
      '<input class="search" id="c-q" placeholder="دوّر باسم العميل أو الموبايل أو الكود" value="' + esc(S.q) + '">' +
      (list.length ? '<div class="list">' + list.map(licItem).join('') + '</div>' : '<div class="card empty">لسه مفيش أكواد</div>');
    $$('#c-plan button', v).forEach(function (b) {
      b.onclick = function () { draft.plan = b.dataset.p; $$('#c-plan button', v).forEach(function (x) { x.classList.toggle('on', x === b); }); $('#c-days-wrap').classList.toggle('hidden', draft.plan !== 'custom'); };
    });
    $('#c-q').oninput = function () { S.q = this.value; var p = this.selectionStart; vCodes(v); var i = $('#c-q'); i.focus(); i.setSelectionRange(p, p); };
    $('#c-trial').onclick = function () {
      $('#c-plan [data-p="custom"]').click();
      $('#c-days').value = '1';
    };
    $('#c-go').onclick = createCode;
    bindLic(v);
  }
  function featBoxes(f, prefix) {
    return FEATURES.map(function (x) {
      return '<label><input type="checkbox" data-f="' + x[0] + '" class="' + prefix + '" ' + (f[x[0]] === false ? '' : 'checked') + '>' + x[1] + '</label>';
    }).join('');
  }
  function readFeats(prefix, root) {
    var f = {}; $$('input.' + prefix, root).forEach(function (i) { if (!i.checked) f[i.dataset.f] = false; }); return f;
  }
  var issuing = false;
  function createCode() {
    if (issuing) return;
    var count = Number($('#c-count').value);
    if (!Number.isInteger(count) || count < 1 || count > 20) return toast('اكتب عدد من 1 إلى 20');
    if (count > 1 && !confirm('إصدار ' + count + ' أكواد بنفس الإعدادات؟')) return;
    issuing = true;
    var b = $('#c-go'); b.disabled = true;
    var name = $('#c-name').value.trim(), phone = $('#c-phone').value.trim();
    var days = draft.plan === 'custom' ? Math.max(1, parseInt($('#c-days').value, 10) || 1) : null;
    if (draft.plan === 'custom') draft.days = days;
    var params = {
      p_plan: draft.plan, p_days: days, p_customer: name || null, p_phone: phone || null,
      p_note: $('#c-note').value.trim() || null, p_features: readFeats('cf'), p_max_devices: parseInt($('#c-max').value, 10) || 1
    };
    var completed = 0;
    function issue() {
      b.textContent = 'جاري الإصدار ' + (completed + 1) + ' / ' + count;
      return q(sb.rpc('admin_create_license', params)).then(function (l) {
        S.lic.unshift(l);
        completed++;
        if (completed < count) return issue();
      });
    }
    function finish(message) {
      issuing = false;
      b.disabled = false;
      b.textContent = 'طلّع الكود';
      toast(message);
      load();
    }
    issue().then(function () {
      finish('تم إصدار ' + completed + ' · الأكواد في أول القائمة');
    }, function () {
      finish('توقف الإصدار بعد تأكيد ' + completed + ' من ' + count + ' · راجع القائمة قبل إعادة المحاولة');
    });
  }
  function planText(l) { return l.plan === 'custom' ? l.days + ' يوم' : PLANS[l.plan] || l.plan; }
  function customerMsg(l) {
    return 'أهلاً' + (l.customer_name ? ' ' + l.customer_name : '') + '،\n' +
      'ده كود تفعيل برنامج Grinta IPTV: ' + fmtCode(l.code) + '\n' +
      'المدة: ' + planText(l) + '، وبتبدأ من أول ما تدخل الكود.\n' +
      'خطوات تثبيت البرنامج على تليفزيون سامسونج:\n' + installUrl() + '\n' +
      'لو احتجت أي حاجة كلّمني.';
  }
  function waLink(l) { return 'https://wa.me/' + waPhone(l.customer_phone) + '?text=' + encodeURIComponent(customerMsg(l)); }
  function licItem(l) {
    var devs = S.dev.filter(function (d) { return d.license_id === l.id; });
    var on = devs.some(online);
    var feats = FEATURES.filter(function (f) { return l.features && l.features[f[0]] === false; }).map(function (f) { return f[1]; });
    return '<div class="item" data-lic="' + l.id + '"><div class="top">' +
      (on ? '<span class="dot on" title="أونلاين"></span>' : '') +
      '<span class="name">' + esc(l.customer_name || 'بدون اسم') + '</span>' + licBadge(l) +
      '<span class="code" style="font-size:15px;margin-inline-start:auto">' + fmtCode(l.code) + '</span></div>' +
      '<div class="meta"><span>' + planText(l) + '</span>' +
      (l.customer_phone ? '<span class="ltr">' + esc(l.customer_phone) + '</span>' : '') +
      (l.activated_at ? '<span>اتفعّل ' + fmtDate(l.activated_at) + '</span>' : '') +
      (l.expires_at ? '<span>ينتهي ' + fmtDate(l.expires_at) + '</span>' : '') +
      '<span>تليفزيونات: ' + devs.length + ' من ' + l.max_devices + '</span>' +
      (feats.length ? '<span>مخفي: ' + esc(feats.join('، ')) + '</span>' : '') +
      (l.note ? '<span>' + esc(l.note) + '</span>' : '') + '</div>' +
      '<div class="acts">' +
      (l.plan !== 'lifetime' ? '<button class="btn sm ok" data-ext="30">+ شهر</button><button class="btn sm ok" data-ext="365">+ سنة</button><button class="btn sm" data-ext="?">+ أيام</button>' : '') +
      '<button class="btn sm" data-feat>المميزات</button>' +
      '<button class="btn sm" data-copymsg="' + l.id + '">رسالة للعميل</button>' +
      (l.customer_phone ? '<a class="btn sm wa" target="_blank" rel="noopener" href="' + waLink(l) + '">واتساب</a>' : '') +
      (devs.length ? '<button class="btn sm" data-unbind>فك التليفزيون</button>' : '') +
      (l.status === 'revoked' ? '<button class="btn sm ok" data-on>رجّعه</button>' : '<button class="btn sm bad" data-off>إيقاف</button>') +
      '<button class="btn sm bad" data-del>مسح</button>' +
      '</div></div>';
  }
  function bindLic(root) {
    $$('[data-copy]', root).forEach(function (b) { b.onclick = function () { copy(b.dataset.copy); }; });
    $$('[data-copymsg]', root).forEach(function (b) { b.onclick = function () { var l = S.lic.find(function (x) { return x.id === b.dataset.copymsg; }); if (l) copy(customerMsg(l)); }; });
    $$('[data-lic]', root).forEach(function (it) {
      var id = it.dataset.lic, l = S.lic.find(function (x) { return x.id === id; });
      $$('[data-ext]', it).forEach(function (b) {
        b.onclick = function () {
          var n = b.dataset.ext === '?' ? parseInt(prompt('كام يوم تزوّد؟', '7'), 10) : +b.dataset.ext;
          if (!n || n < 1) return;
          q(sb.rpc('admin_extend', { p_license: id, p_days: n })).then(function () { toast('اتزوّد ' + n + ' يوم'); load(); }).catch(err);
        };
      });
      var f = $('[data-feat]', it); if (f) f.onclick = function () { featSheet(l); };
      var off = $('[data-off]', it); if (off) off.onclick = function () {
        if (!confirm('توقف كود ' + (l.customer_name || '') + '؟ البرنامج هيقفل على التليفزيون في خلال دقيقة.')) return;
        q(sb.from('licenses').update({ status: 'revoked' }).eq('id', id)).then(load).catch(err);
      };
      var on = $('[data-on]', it); if (on) on.onclick = function () {
        q(sb.from('licenses').update({ status: l.activated_at ? 'active' : 'new' }).eq('id', id)).then(load).catch(err);
      };
      var ub = $('[data-unbind]', it); if (ub) ub.onclick = function () {
        if (!confirm('تفك الكود من التليفزيون؟ العميل يقدر يدخله على تليفزيون تاني بعدها.')) return;
        q(sb.from('devices').update({ license_id: null }).eq('license_id', id)).then(load).catch(err);
      };
      var del = $('[data-del]', it); if (del) del.onclick = function () {
        if (!confirm('تمسح الكود ده خالص؟ التليفزيون اللي عليه هيقفل.')) return;
        q(sb.from('licenses').delete().eq('id', id)).then(load).catch(err);
      };
    });
  }
  function featSheet(l) {
    sheet('<h3>المميزات اللي ' + esc(l.customer_name || 'العميل') + ' يشوفها</h3><div class="feats">' + featBoxes(l.features || {}, 'ef') + '</div>' +
      '<div class="row" style="margin-top:14px"><button class="btn pri" id="ef-save">حفظ</button><button class="btn" data-close>إلغاء</button></div>',
      function (root, close) {
        $('#ef-save', root).onclick = function () {
          q(sb.from('licenses').update({ features: readFeats('ef', root) }).eq('id', l.id)).then(function () { close(); toast('اتحفظ، وهيظهر على التليفزيون في خلال دقيقة'); load(); }).catch(err);
        };
      });
  }

  // ------------------------------------------------------------ tvs
  var deviceFilter = 'all';
  function vTvs(v) {
    var list = S.dev.filter(function (d) {
      if (deviceFilter === 'online' && !online(d)) return false;
      if (deviceFilter === 'offline' && online(d)) return false;
      if (deviceFilter === 'unlinked' && licOf(d)) return false;
      if (deviceFilter === 'expiry') {
        var license = licOf(d), days = daysLeft(license);
        if (days === null || days < 0 || days > 7 || licState(license) !== 'active') return false;
      }
      if (!S.q) return true;
      return (devName(d) + ' ' + shortId(d.id) + ' ' + (d.model || '')).toLowerCase().indexOf(S.q.toLowerCase()) >= 0;
    });
    var on = S.dev.filter(online).length;
    v.innerHTML = '<div class="row" style="justify-content:space-between"><h2 style="margin:4px 2px">التليفزيونات (' + S.dev.length + ') · <span style="color:#4ade80">' + on + ' أونلاين</span></h2>' +
      '<button class="btn sm pri" id="t-all">رسالة لكل التليفزيونات</button></div>' +
      '<div class="row"><select id="device-filter" class="search"><option value="all">كل الأجهزة</option><option value="online">متصل</option><option value="offline">غير متصل</option><option value="unlinked">بدون كود</option><option value="expiry">ينتهي خلال أسبوع</option></select><b>' + list.length + ' نتيجة</b></div>' +
      '<input class="search" id="t-q" placeholder="دوّر بالاسم أو رقم التليفزيون" value="' + esc(S.q) + '">' +
      (list.length ? '<div class="list">' + list.map(function (d) {
        var l = licOf(d);
        return '<div class="item" data-dev="' + d.id + '"><div class="top"><span class="dot ' + (online(d) ? 'on' : '') + '"></span><span class="name">' + esc(devName(d)) + '</span>' +
          (l ? licBadge(l) : '<span class="badge">من غير كود</span>') + '<span class="mut ltr" style="margin-inline-start:auto">#' + shortId(d.id) + '</span></div>' +
          '<div class="meta"><span>' + (online(d) ? 'أونلاين دلوقتي' : 'آخر ظهور ' + ago(d.last_seen)) + '</span><span>اتفرج ' + hours(d.watch_minutes) + '</span>' +
          '<span>نسخة ' + esc(d.app_version || '?') + '</span>' + (d.model ? '<span class="ltr">' + esc(d.model) + '</span>' : '') + '<span>أول تشغيل ' + fmtDate(d.first_seen) + '</span></div>' +
          '<div class="acts"><button class="btn sm pri" data-send>ابعت رسالة</button><button class="btn sm" data-ren>غيّر الاسم</button>' +
          (l ? '<button class="btn sm" data-unb>فك الكود</button>' : '') + '<button class="btn sm bad" data-rm>مسح</button></div></div>';
      }).join('') + '</div>' : '<div class="card empty">مفيش أجهزة مطابقة</div>');
    $('#device-filter').value = deviceFilter;
    $('#device-filter').onchange = function () { deviceFilter = this.value; vTvs(v); };
    $('#t-q').oninput = function () { S.q = this.value; var p = this.selectionStart; vTvs(v); var i = $('#t-q'); i.focus(); i.setSelectionRange(p, p); };
    $('#t-all').onclick = function () { msgSheet(null); };
    $$('[data-dev]', v).forEach(function (it) {
      var d = S.dev.find(function (x) { return x.id === it.dataset.dev; });
      $('[data-send]', it).onclick = function () { msgSheet(d); };
      $('[data-ren]', it).onclick = function () {
        var n = prompt('اسم التليفزيون', d.label || devName(d)); if (n === null) return;
        q(sb.from('devices').update({ label: n.trim() || null }).eq('id', d.id)).then(load).catch(err);
      };
      var u = $('[data-unb]', it); if (u) u.onclick = function () {
        if (!confirm('تفك الكود من التليفزيون ده؟ البرنامج هيقفل عليه.')) return;
        q(sb.from('devices').update({ license_id: null }).eq('id', d.id)).then(load).catch(err);
      };
      $('[data-rm]', it).onclick = function () {
        if (!confirm('تمسح التليفزيون ده من القايمة؟ لو شغّل البرنامج تاني هيظهر كتليفزيون جديد ومن غير كود.')) return;
        q(sb.from('devices').delete().eq('id', d.id)).then(load).catch(err);
      };
    });
  }

  // ------------------------------------------------------------ messages + ads
  function msgSheet(d) {
    sheet('<h3>' + (d ? 'رسالة لـ ' + esc(devName(d)) : 'رسالة لكل التليفزيونات') + '</h3>' +
      '<label>العنوان (اختياري)</label><input id="m-t" maxlength="80">' +
      '<label>الرسالة</label><textarea id="m-b" maxlength="600"></textarea>' +
      '<label>تفضل ظاهرة للي لسه ما فتحش البرنامج لمدة</label><select id="m-d"><option value="1">يوم</option><option value="3" selected>3 أيام</option><option value="7">أسبوع</option><option value="30">شهر</option></select>' +
      '<div class="row" style="margin-top:14px"><button class="btn pri" id="m-go">ابعت</button><button class="btn" data-close>إلغاء</button></div>',
      function (root, close) {
        $('#m-b', root).focus();
        $('#m-go', root).onclick = function () {
          var body = $('#m-b', root).value.trim(); if (!body) return toast('اكتب الرسالة الأول');
          var exp = new Date(Date.now() + (+$('#m-d', root).value) * 86400000).toISOString();
          q(sb.from('messages').insert({ device_id: d ? d.id : null, title: $('#m-t', root).value.trim() || null, body: body, expires_at: exp }))
            .then(function () { close(); toast('اتبعتت، وهتظهر في خلال دقيقة على ' + (d ? 'التليفزيون' : 'كل التليفزيونات الشغالة')); load(); }).catch(err);
        };
      });
  }
  function vMsgs(v) {
    var devOpts = S.dev.map(function (d) { return '<option value="' + d.id + '">' + esc(devName(d)) + ' #' + shortId(d.id) + '</option>'; }).join('');
    v.innerHTML =
      '<div class="card"><b style="font-size:17px">إعلان جديد في شريط الإعلانات</b>' +
      '<label>نص الإعلان</label><input id="a-t" maxlength="200" placeholder="مثلاً: عرض رأس السنة، اشتراك سنة بخصم">' +
      '<div class="grid2"><div><label>يظهر على</label><select id="a-to"><option value="">كل التليفزيونات</option>' + devOpts + '</select></div>' +
      '<div><label>لحد يوم (اختياري)</label><input id="a-until" type="date"></div></div>' +
      '<button class="btn pri" id="a-go" style="width:100%;margin-top:12px">ضيف الإعلان</button>' +
      '<p class="mut" style="font-size:13px;margin-bottom:0">الإعلان بيوصل لكل تليفزيون شغال في خلال دقيقة، من أي مكان.</p></div>' +
      '<h2>الإعلانات (' + S.ads.length + ')</h2>' +
      (S.ads.length ? '<div class="list">' + S.ads.map(function (a) {
        var d = a.device_id && S.dev.find(function (x) { return x.id === a.device_id; });
        var expd = a.expires_at && new Date(a.expires_at) < new Date();
        return '<div class="item" data-ad="' + a.id + '"><div class="top"><span class="name" style="font-size:15px">' + esc(a.text) + '</span></div>' +
          '<div class="meta"><span>' + (a.active && !expd ? '<span class="badge ok">ظاهر</span>' : '<span class="badge">مخفي</span>') + '</span>' +
          '<span>' + (d ? 'على ' + esc(devName(d)) : 'كل التليفزيونات') + '</span>' + (a.expires_at ? '<span>لحد ' + fmtDate(a.expires_at) + '</span>' : '') + '<span>' + fmtDate(a.created_at) + '</span></div>' +
          '<div class="acts"><button class="btn sm" data-tog>' + (a.active ? 'اخفيه' : 'اظهره') + '</button><button class="btn sm bad" data-rm>مسح</button></div></div>';
      }).join('') + '</div>' : '<div class="card empty">مفيش إعلانات</div>') +
      '<div class="row" style="justify-content:space-between;margin-top:22px"><h2 style="margin:0 2px">الرسايل</h2><button class="btn sm pri" id="m-new">رسالة جديدة</button></div>' +
      (S.msg.length ? '<div class="list" style="margin-top:10px">' + S.msg.map(function (m) {
        var d = m.device_id && S.dev.find(function (x) { return x.id === m.device_id; });
        var seen = m.device_id ? (d && d.last_msg_id >= m.id ? 'اتشافت' : 'لسه') :
          S.dev.filter(function (x) { return x.last_msg_id >= m.id; }).length + ' تليفزيون شافها';
        return '<div class="item"><div class="top">' + (m.title ? '<span class="name" style="font-size:15px">' + esc(m.title) + '</span>' : '') + '</div><div>' + esc(m.body) + '</div>' +
          '<div class="meta"><span>' + (d ? 'لـ ' + esc(devName(d)) : 'لكل التليفزيونات') + '</span><span>' + fmtDate(m.created_at) + '</span><span>' + seen + '</span></div></div>';
      }).join('') + '</div>' : '<div class="card empty" style="margin-top:10px">لسه ما بعتّش رسايل</div>');
    $('#a-go').onclick = function () {
      var t = $('#a-t').value.trim(); if (!t) return toast('اكتب نص الإعلان');
      var u = $('#a-until').value;
      q(sb.from('ads').insert({ text: t, device_id: $('#a-to').value || null, expires_at: u ? new Date(u + 'T23:59:59').toISOString() : null }))
        .then(function () { toast('الإعلان اتضاف'); load(); }).catch(err);
    };
    $('#m-new').onclick = function () { msgSheet(null); };
    $$('[data-ad]', v).forEach(function (it) {
      var a = S.ads.find(function (x) { return String(x.id) === it.dataset.ad; });
      $('[data-tog]', it).onclick = function () { q(sb.from('ads').update({ active: !a.active }).eq('id', a.id)).then(load).catch(err); };
      $('[data-rm]', it).onclick = function () { if (confirm('تمسح الإعلان؟')) q(sb.from('ads').delete().eq('id', a.id)).then(load).catch(err); };
    });
  }

  // ------------------------------------------------------------ support
  function vSupport(v) {
    var s = S.stats || {};
    v.innerHTML = '<div class="stats">' + stat(s.rating_avg ? '★ ' + s.rating_avg : '—', 'متوسط التقييم') + stat(s.rating_count || 0, 'عدد التقييمات') +
      stat(S.fb.filter(function (f) { return !f.handled; }).length, 'لسه ما اتردّش عليها') + stat(S.fb.filter(function (f) { return f.consent; }).length, 'سابوا بيانات تواصل') + '</div>' +
      '<h2>رسايل التواصل مع الدعم الفني</h2>' +
      (S.fb.length ? '<div class="list">' + S.fb.map(function (f) {
        var d = f.device_id && S.dev.find(function (x) { return x.id === f.device_id; });
        return '<div class="item" data-fb="' + f.id + '" style="' + (f.handled ? 'opacity:.6' : '') + '"><div class="top">' +
          (f.rating ? '<span class="stars">' + '★★★★★'.slice(0, f.rating) + '<span style="color:#475569">' + '★★★★★'.slice(f.rating) + '</span></span>' : '') +
          '<span class="name" style="font-size:15px">' + esc(f.contact_name || (d ? devName(d) : 'عميل')) + '</span>' +
          (f.handled ? '<span class="badge ok">اتردّ عليه</span>' : '<span class="badge warn">جديد</span>') +
          '<span class="mut" style="margin-inline-start:auto;font-size:13px">' + ago(f.created_at) + '</span></div>' +
          (f.comment ? '<div style="margin-top:6px">' + esc(f.comment) + '</div>' : '') +
          '<div class="meta">' + (d ? '<span>' + esc(devName(d)) + ' <span class="ltr">' + shortId(d.id) + '</span></span>' : '') +
          (f.contact_phone ? '<span class="ltr">' + esc(f.contact_phone) + '</span>' : (f.consent ? '' : '<span>ما سابش بيانات تواصل</span>')) + '</div>' +
          '<div class="acts">' + (f.contact_phone ? '<a class="btn sm wa" target="_blank" rel="noopener" href="https://wa.me/' + waPhone(f.contact_phone) + '">واتساب</a><a class="btn sm" href="tel:' + esc(f.contact_phone) + '">اتصال</a>' : '') +
          (d ? '<button class="btn sm" data-reply>رد على التليفزيون</button>' : '') +
          '<button class="btn sm ' + (f.handled ? '' : 'ok') + '" data-done>' + (f.handled ? 'رجّعها جديدة' : 'اتردّ عليها') + '</button><button class="btn sm bad" data-rm>مسح</button></div></div>';
      }).join('') + '</div>' : '<div class="card empty">لسه مفيش رسايل من العملاء</div>');
    $$('[data-fb]', v).forEach(function (it) {
      var f = S.fb.find(function (x) { return String(x.id) === it.dataset.fb; });
      var r = $('[data-reply]', it); if (r) r.onclick = function () { msgSheet(S.dev.find(function (x) { return x.id === f.device_id; })); };
      $('[data-done]', it).onclick = function () { q(sb.from('feedback').update({ handled: !f.handled }).eq('id', f.id)).then(load).catch(err); };
      $('[data-rm]', it).onclick = function () { if (confirm('تمسح الرسالة دي وبيانات صاحبها؟')) q(sb.from('feedback').delete().eq('id', f.id)).then(load).catch(err); };
    });
  }

  // ------------------------------------------------------------ settings
  function vSettings(v) {
    var sp = S.set.support || {}, lt = S.set.lock_text || '';
    v.innerHTML = '<div class="card"><b style="font-size:17px">بيانات الدعم اللي بتظهر على التليفزيون</b>' +
      '<p class="mut" style="font-size:13px;margin:4px 0 0">بتظهر في شاشة التفعيل، ولما الاشتراك يخلص، وفي صفحة التواصل مع الدعم الفني.</p>' +
      '<label>الاسم</label><input id="s-name" value="' + esc(sp.name || '') + '">' +
      '<div class="grid2"><div><label>رقم التليفون</label><input id="s-phone" class="ltr" inputmode="tel" value="' + esc(sp.phone || '') + '"></div>' +
      '<div><label>رقم الواتساب</label><input id="s-wa" class="ltr" inputmode="tel" value="' + esc(sp.whatsapp || '') + '"></div></div>' +
      '<label>جملة تحت الأرقام</label><input id="s-text" value="' + esc(sp.text || '') + '">' +
      '<label>الرسالة اللي تظهر لما الاشتراك يخلص</label><textarea id="s-lock">' + esc(lt) + '</textarea>' +
      '<button class="btn pri" id="s-save" style="width:100%;margin-top:12px">حفظ</button></div>' +
      '<h2>لينكات</h2><div class="card list">' +
      '<div class="row" style="justify-content:space-between"><span>صفحة خطوات التثبيت للعملاء</span><span class="row"><button class="btn sm" data-copy="' + esc(installUrl()) + '">انسخ اللينك</button><a class="btn sm" target="_blank" href="' + esc(installUrl()) + '">افتحها</a></span></div>' +
      '</div>' +
      '<h2>الحساب</h2><div class="card"><div class="row" style="justify-content:space-between"><span class="mut ltr" id="s-me"></span><button class="btn bad" id="s-out">خروج</button></div>' +
      '<p class="mut" style="font-size:13px">علشان تثبّت اللوحة على الموبايل زي التطبيق: افتحها من Safari أو Chrome، وبعدين Share أو القايمة، واختار Add to Home Screen.</p></div>';
    sb.auth.getUser().then(function (r) { if (r.data && r.data.user) $('#s-me').textContent = r.data.user.email; });
    $$('[data-copy]', v).forEach(function (b) { b.onclick = function () { copy(b.dataset.copy); }; });
    $('#s-save').onclick = function () {
      var rows = [
        { key: 'support', value: { name: $('#s-name').value.trim(), phone: $('#s-phone').value.trim(), whatsapp: $('#s-wa').value.trim(), text: $('#s-text').value.trim() } },
        { key: 'lock_text', value: $('#s-lock').value.trim() }
      ];
      q(sb.from('settings').upsert(rows)).then(function () { toast('اتحفظ'); load(); }).catch(err);
    };
    $('#s-out').onclick = function () { sb.auth.signOut().then(function () { location.reload(); }); };
  }

  // ------------------------------------------------------------ ui helpers
  function copy(t) {
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('اتنسخ'); }, function () {
      var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select();
      try { document.execCommand('copy'); toast('اتنسخ'); } catch (e) { prompt('انسخ من هنا', t); }
      a.remove();
    });
  }
  function sheet(html, init) {
    var w = document.createElement('div'); w.className = 'sheet'; w.innerHTML = '<div class="card">' + html + '</div>';
    document.body.appendChild(w);
    var close = function () { w.remove(); };
    w.onclick = function (e) { if (e.target === w) close(); };
    $$('[data-close]', w).forEach(function (b) { b.onclick = close; });
    init && init(w, close);
  }

  // ------------------------------------------------------------ start
  function showLogin(msg) {
    $('#app').classList.add('hidden'); $('#login').classList.remove('hidden');
    if (msg) $('#lg-err').textContent = msg;
  }
  function enter() {
    return q(sb.rpc('claim_admin')).then(function (ok) {
      if (!ok) { sb.auth.signOut(); showLogin('الحساب ده مش صاحب اللوحة. لازم تدخل بإيميل صاحب اللوحة، وتكون أكدته من اللينك اللي وصلك.'); return; }
      $('#login').classList.add('hidden'); $('#app').classList.remove('hidden');
      load();
    }).catch(function (e) { showLogin('مقدرتش أوصل للسيرفر: ' + (e.message || e)); });
  }
  function start() {
    if (!CFG.url || !CFG.anonKey) { showLogin(); $('#cfg-miss').classList.remove('hidden'); $('#lg-go').disabled = true; return; }
    sb = window.supabase.createClient(CFG.url, CFG.anonKey, { auth: { persistSession: true, autoRefreshToken: true } });
    $('#lg-go').onclick = function () {
      var b = this; b.disabled = true; $('#lg-err').textContent = '';
      sb.auth.signInWithPassword({ email: $('#lg-email').value.trim(), password: $('#lg-pass').value }).then(function (r) {
        b.disabled = false;
        if (r.error) { $('#lg-err').textContent = 'الإيميل أو الباسورد غلط.'; return; }
        enter();
      });
    };
    // First time: the owner makes his account here; the first account to sign in becomes the owner.
    $('#lg-new').onclick = function () {
      var b = this, email = $('#lg-email').value.trim(), pass = $('#lg-pass').value;
      if (!email || pass.length < 8) { $('#lg-err').textContent = 'اكتب إيميلك وباسورد 8 حروف أو أكتر، وبعدين اضغط الزرار ده.'; return; }
      b.disabled = true; $('#lg-err').textContent = '';
      sb.auth.signUp({ email: email, password: pass, options: { emailRedirectTo: location.href.split('#')[0] } }).then(function (r) {
        b.disabled = false;
        if (r.error) { $('#lg-err').textContent = /registered|exists/i.test(r.error.message) ? 'الإيميل ده عليه حساب خلاص، اضغط دخول.' : 'مقدرتش أعمل الحساب: ' + r.error.message; return; }
        if (r.data && r.data.session) { enter(); return; }
        $('#lg-err').style.color = '#86efac';
        $('#lg-err').textContent = 'اتعمل الحساب. افتح إيميلك واضغط لينك التأكيد اللي وصلك من Supabase، وبعدين ارجع هنا واضغط دخول.';
      });
    };
    $('#lg-pass').onkeydown = function (e) { if (e.key === 'Enter') $('#lg-go').click(); };
    $('#refresh').onclick = function () { load().then(function () { toast('اتحدّثت'); }); };
    sb.auth.getSession().then(function (r) { if (r.data && r.data.session) enter(); else showLogin(); });
    setInterval(function () { if (!issuing && !document.hidden && sb && !$('#app').classList.contains('hidden') && !$('.sheet') && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') load(); }, 60000);
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
  }
  start();
})();
