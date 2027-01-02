/* GRINTA Pro Player dashboard. Works on a computer and as a phone app (Add to Home Screen). */
(function () {
  'use strict';
  if(window.top!==window.self){document.documentElement.replaceChildren();return;}
  if(location.hostname==='sobhypov.github.io'){
    const dest=new URL('https://grinta-control-61.web.app/dashboard/');
    const query=new URLSearchParams(location.search);
    for(const k of ['feedback','route','ref'])if(query.has(k)&&/^[a-zA-Z0-9_-]{1,70}$/.test(query.get(k)))dest.searchParams.set(k,query.get(k));
    location.replace(dest.href);return;
  }
  var CFG = window.SOBHY_CLOUD || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FEATURES = [
    ['live', 'القنوات اللايف'], ['vod', 'الأفلام'], ['series', 'المسلسلات'], ['library', 'المكتبات والترشيحات'],
    ['matches', 'الماتشات'], ['tables', 'الجداول والهدافين'], ['radio','الراديو'],['quran','القرآن الكريم'],['stories','قصص الأنبياء'], ['young','قصص الأنبياء للأطفال'], ['news', 'الأخبار'], ['free', 'القنوات المجانية'], ['market','سوق جرينتا'],
    ['finder','اختار فيلم'],['adaptive','الجودة التكيفية عند التقطيع'],['form','حصيلة الفريق والمواجهات'],['voice','البحث الصوتي'],['guide','مساعد جرينتا'],['inbox','إشعارات الدعم على الأفاتار'],['aiFilms','المساعد · الأفلام'],['aiSeries','المساعد · المسلسلات'],['aiSport','المساعد · المباريات'],['aiBubble','المساعد · الفقاعة'],['aiQuality','المساعد · الجودة'],['aiResume','المساعد · الاستكمال'],['rewards','نجوم قصص الأطفال'],['pairqr','رمز ربط التلفزيون QR'],['resume','مشاركة التقدم للحسابات المؤهلة'],['handoff','كمّل من جهاز تاني'],['taste','ترشيحاتي وتفضيلات الأفلام'],['filmCast','الممثلون والمخرجون'],['filmTrailer','الإعلانات التشويقية الرسمية'],['filmMatch','نسبة توافق الذوق'],['filmVotes','عدد المصوتين على البطاقة'],['filmSimilar','الأعمال المشابهة']
  ];
  for(const key of window.GRINTA_FEATURE_KEYS||[])if(/^[a-zA-Z][a-zA-Z0-9]{0,48}$/.test(key)&&!FEATURES.some(x=>x[0]===key))FEATURES.push([key,key]);
  var PLANS = { week: 'أسبوع (7 أيام)', month: 'شهر', year: 'سنة', custom: 'مدة خاصة', lifetime: 'مدى الحياة' };
  var ONLINE_MS = 3 * 60 * 1000;

  var offerDraft=null, offerBase=null, settingsDirty=false, offerUploads=0;
  var sb = null, S = { tab: 'home', lic: [], dev: [], fb: [], msg: [], ads: [], set: {}, stats: null, q: '' };
  var demo=['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).get('demo')==='1';
  var notified={};
  try { notified=JSON.parse(sessionStorage.getItem('grintaSupportNotified')||'{}'); } catch(e){}

  function toast(t) {
    var d = document.createElement('div'); d.className = 'toast';d.setAttribute('role','status'); d.textContent = t; document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 2600);
  }
  function fmtCode(c) {
    var raw=String(c==null?'':c),digits=raw.replace(/[٠-٩۰-۹]/g,function(d){return String(d.charCodeAt(0)&15);}).replace(/[\s\u200e\u200f\u061c\u2010-\u2015\u2212-]/g,'');
    return /^\d{12}$/.test(digits)?digits:raw;
  }
  function fmtDate(d) { if (!d) return '—'; return new Date(d).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function fmtStamp(d){return d?fmtDate(d)+' · '+new Date(d).toLocaleTimeString('ar-EG-u-nu-latn',{hour:'2-digit',minute:'2-digit'}):'—';}
  function ago(d) {
    if (!d) return '—';
    var s = (Date.now() - new Date(d).getTime()) / 1000;
    if (s < 60) return 'دلوقتي';
    if (s < 3600) return 'من ' + Math.round(s / 60) + ' دقيقة';
    if (s < 86400) return 'من ' + Math.round(s / 3600) + ' ساعة';
    return 'من ' + Math.round(s / 86400) + ' يوم';
  }
  function hours(min) { min = +min || 0; if (min < 60) return min + ' دقيقة'; return (Math.round(min / 6) / 10).toLocaleString('en-US') + ' ساعة'; }
  function duration(min) {
    min=Math.max(0,Math.floor(Number(min)||0));
    var days=Math.floor(min/1440),h=Math.floor(min%1440/60),m=min%60;
    return [days?days+' يوم':'',h?h+' ساعة':'',m||(!days&&!h)?m+' دقيقة':''].filter(Boolean).join(' · ');
  }
  var observed={};
  function observedMinutes(d) {
    if(!online(d)){delete observed[d.id];return null;}
    var now=Date.now(),o=observed[d.id];
    if(!o||now-o.last>ONLINE_MS*2)o=observed[d.id]={start:now,last:now};
    o.last=now;return Math.floor((now-o.start)/60000);
  }
  function ratingSummary(rows) {
    var ratings=rows.map(function(f){return Number(f.rating);}).filter(function(n){return n>=1&&n<=5;});
    return ratings.length?(ratings.reduce(function(a,b){return a+b;},0)/ratings.length).toFixed(1)+' / 5 · '+ratings.length+' تقييم':'لسه مفيش تقييم';
  }
  function deviceRatings(d) {
    if(demo||!sb)return Promise.resolve(S.fb.filter(function(f){return f.device_id===d.id;}));
    function batch(offset,all){
      return q(sb.from('feedback').select('rating,created_at').eq('device_id',d.id)
        .not('rating','is',null).order('created_at',{ascending:false}).range(offset,offset+999)).then(function(rows){
          all=all.concat(rows||[]);return rows&&rows.length===1000?batch(offset+1000,all):all;
        });
    }
    return batch(0,[]);
  }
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
  function platformName(p) { return ({tizen:'Samsung / Tizen',lg:'LG webOS',webos:'LG webOS',android:'Android',ios:'iPhone / iPad',web:'Web / PWA'})[String(p||'').toLowerCase()]||'غير محدد'; }
  function installSourceName(s) { return ({play:'Google Play',galaxy:'Galaxy Store',manual:'تثبيت يدوي',brew:'TizenBrew',appstore:'Apple App Store',web:'Web / PWA',unknown:'غير محدد'})[String(s||'').toLowerCase()]||'غير محدد'; }
  function trialState(d) { if(!d||d.license_id||!d.trial_until)return 'none';return new Date(d.trial_until).getTime()>Date.now()?'active':'expired'; }
  function trialDaysLeft(d) { return d&&d.trial_until?Math.ceil((new Date(d.trial_until).getTime()-Date.now())/86400000):null; }
  function deviceStatus(d) {
    var l=licOf(d),dl=daysLeft(l),ts=trialState(d),td=trialDaysLeft(d);
    if(l)return 'اشتراك مدفوع · '+(dl===null?'مدى الحياة':dl<0?'انتهى':dl===0?'ينتهي اليوم':'فاضل '+dl+' يوم');
    if(ts==='active'&&/^9999-/.test(d.trial_until))return 'تجربة غير محدودة';
    if(ts==='active')return 'تجربة مجانية · فاضل '+Math.max(0,td)+' يوم';
    if(ts==='expired')return 'تجربة مجانية · انتهت';
    return 'بدون اشتراك';
  }
  function deviceBadge(d) {
    var l=licOf(d),ts=trialState(d),td=trialDaysLeft(d);
    if(l)return licBadge(l);
    if(ts==='active'&&/^9999-/.test(d.trial_until))return 'تجربة غير محدودة';
    if(ts==='active')return '<span class="badge warn">تجربة مجانية · فاضل '+Math.max(0,td)+' يوم</span>';
    if(ts==='expired')return '<span class="badge bad">انتهت التجربة</span>';
    return '<span class="badge">بدون اشتراك</span>';
  }
  function waPhone(p) {
    p = String(p || '').replace(/[^\d+]/g, '');
    if (p.charAt(0) === '+') return p.slice(1);
    if (p.indexOf('00') === 0) return p.slice(2);
    if (/^01\d{9}$/.test(p)) return '2' + p; // Egyptian mobile
    return p;
  }
  function siteBase() { return location.href.replace(/dashboard\/.*$/, ''); }
  function installUrl() { return siteBase() + 'install/'; }

  function err(e) { fault('خطأ في استجابة الخدمة'); toast('حصلت مشكلة: ' + ((e && (e.message || e.error_description)) || e)); }
  function q(p) { return p.then(function (r) { if (r.error) throw r.error; return r.data; }); }
  // Merge only the edited fields into the latest settings. Verify that RLS allowed
  // exactly one update and detect concurrent edits instead of reporting false success.
  function canonical(x) {
    if(Array.isArray(x)) return '['+x.map(canonical).join(',')+']';
    if(x && typeof x==='object') return '{'+Object.keys(x).sort().map(function(k){return JSON.stringify(k)+':'+canonical(x[k]);}).join(',')+'}';
    return JSON.stringify(x);
  }
  async function saveSupportPatch(patch, expected) {
    var check=null;
    if(expected){check={};Object.keys(expected).forEach(function(k){check[k]=JSON.parse(expected[k]);});}
    var saved;
    try{saved=await q(sb.rpc('admin_patch_support',{p_patch:patch,p_expected:check}));}
    catch(e){if(e.code==='40001')throw Error('الإعدادات اتغيرت من جهاز تاني. حدّث الصفحة وراجع المسودة.');throw e;}
    if(!saved || Object.keys(patch).some(function(k){return canonical(saved[k])!==canonical(patch[k]);}))
      throw Error('تعذّر تأكيد الحفظ. راجع صلاحية الإدارة وحاول تاني.');
    S.set.support=saved;
    return saved;
  }


  // ------------------------------------------------------------ data
  var revision=0;
  function load() {
    var req=++revision,started=performance.now();if(!$('#view').childElementCount&&!demo)$('#view').innerHTML='<div class="ccLoading" role="status">جارٍ قراءة البيانات…</div>';
    if(demo){render();notifySupport();return Promise.resolve();}
    return Promise.all([
      q(sb.rpc('admin_stats')),
      q(sb.from('licenses').select('*').order('created_at', { ascending: false }).limit(2000)),
      q(sb.from('devices').select('id,license_id,label,platform,model,app_version,first_seen,last_seen,watch_minutes,last_msg_id,install_source,trial_until').order('last_seen', { ascending: false }).limit(2000))
        .catch(function(){return q(sb.from('devices').select('id,license_id,label,platform,model,app_version,first_seen,last_seen,watch_minutes,last_msg_id').order('last_seen', { ascending: false }).limit(2000)).then(function(rows){return (rows||[]).map(function(d){d.install_source=d.install_source||null;d.trial_until=d.trial_until||null;return d;});});}),
      q(sb.from('feedback').select('*').order('created_at', { ascending: false }).limit(300)),
      q(sb.from('messages').select('*').order('id', { ascending: false }).limit(100)),
      q(sb.from('ads').select('*').order('id', { ascending: false }).limit(200)),
      q(sb.from('settings').select('*')),
      q(sb.from('grinta_installs').select('*')).catch(function(){return null;}),
      sb.from('feedback').select('*',{count:'exact'}).or('handled.eq.false,handled.is.null').order('created_at',{ascending:false}).limit(300).then(r=>{if(r.error)throw r.error;return r})
      ,q(sb.rpc('center_read')).catch(()=>null),q(sb.rpc('ops_report',{p_days:30})).catch(()=>null),q(sb.rpc('center_retention')).catch(()=>null),q(sb.rpc('decision60')).catch(()=>null)
    ]).then(function (r) {
      if(req!==revision)return;
      S.decision=r[12];if(r[9])r[9].retention=r[11];CC.accept(r[9],r[10]);
      S.latency=Math.round(performance.now()-started);S.installs=r[7]; S.stats = r[0]; S.lic = r[1]; S.dev = r[2]; S.openCount=r[8].count;lastSync=Date.now();S.fb=Array.from(new Map([...r[3],...r[8].data].map(f=>[f.id,f])).values()).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)); S.msg = r[4]; S.ads = r[5];
      S.set = {}; r[6].forEach(function (x) { S.set[x.key] = x.value; });
      if((offerDraft && S.tab==='offers') || settingsDirty){notifySupport();return;}
      render();
      openPushRecord();
      notifySupport();
    }).catch(e=>{const t=$('#workbar small');if(t)t.textContent='تعذرت المزامنة · الأرقام المعروضة قديمة';err(e)});
  }
  let picked=new Set(), inboxBusy=false, inboxLimit=50, lastSync=0;
  function unreadCount(){return S.openCount??S.fb.filter(f=>!f.handled).length}
  function sender(f){const d=S.dev.find(x=>x.id===f.device_id);return f.contact_name||(d?devName(d):'عميل')}
  function goInbox(filter='unread'){
    supportFilter=filter;supportQuery='';picked.clear();inboxLimit=50;jump('support')
  }
  function notifySupport(){
    const old=$('#incoming');
    if(old&&!S.fb.some(x=>!x.handled&&String(x.id)===old.dataset.id))old.remove();
    if(document.hidden||$('.sheet')||!$('#workbar'))return;
    const f=S.fb.find(x=>x.comment&&!x.handled&&!notified[String(x.id)]&&Date.now()-Date.parse(x.created_at)<=1800000);
    if(!f)return;
    S.fb.filter(x=>x.comment&&!x.handled).forEach(x=>notified[String(x.id)]=true);
    try{sessionStorage.setItem('grintaSupportNotified',JSON.stringify(notified))}catch{}
    old?.remove();
    const box=document.createElement('aside');box.id='incoming';box.dataset.id=f.id;box.setAttribute('role','status');
    box.innerHTML='<button class="inOpen"><small>أحدث رسالة واردة · '+ago(f.created_at)+'</small><b>'+esc(sender(f))+'</b><span>'+esc(f.comment)+'</span></button><div class="acts"><button class="btn sm pri">فتح الرسالة</button><button class="btn sm">تحديد كمقروءة</button><button aria-label="إخفاء التنبيه" class="btn sm">×</button></div>';
    const buttons=box.querySelectorAll('button');
    buttons[0].onclick=buttons[1].onclick=()=>{box.remove();detailFeedback(f)};
    buttons[2].onclick=()=>changeRead([f],true);buttons[3].onclick=()=>box.remove();
    $('#workbar').after(box);setTimeout(()=>box.remove(),14000)
  }
  async function changeRead(rows,read,done){
    if(inboxBusy||!rows.length)return;
    inboxBusy=true;
    try{
      const ids=rows.map(f=>f.id);
      const saved=demo?rows:await q(sb.from('feedback').update({handled:read}).in('id',ids).select('id'));
      const ok=new Set(saved.map(x=>String(x.id)));
      if(!ok.size)throw Error('لم يتم تأكيد الحفظ');
      S.fb.forEach(f=>{if(ok.has(String(f.id))){f.handled=read;notified[String(f.id)]=true;picked.delete(String(f.id))}});
      revision++;if(!demo)S.openCount=Math.max(0,unreadCount()+(read?-1:1)*ok.size);
      $('#incoming')?.remove();done?.();
      if(!settingsDirty&&!offerDraft)render();else{renderTabs();tools()}
      toast((read?'تم تحديد كمقروءة · ':'عاد إلى الوارد · ')+ok.size+' / '+ids.length);
      if(!demo&&!settingsDirty&&!offerDraft)await load()
    }catch(e){err(e)}finally{inboxBusy=false}
  }
  function drawInbox(list){
    const filtered=S.fb.filter(f=>(supportFilter==='read'?f.handled:!f.handled)&&norm([sender(f),f.comment,f.contact_phone,f.id].join(' ')).includes(norm(supportQuery)));
    const shown=filtered.slice(0,inboxLimit),read=supportFilter!=='read';
    const id=f=>String(f.id);
    list.innerHTML='<div class="inTools"><label><input type="checkbox" id="pickPage"> تحديد المعروض</label><button class="btn sm pri" id="markPage"></button><span class="mut">'+shown.length+' من '+filtered.length+' في القائمة</span></div>'+
    shown.map((f,i)=>'<article class="inItem"><input aria-label="تحديد الرسالة '+(i+1)+'" type="checkbox" '+(picked.has(id(f))?'checked':'')+'><button class="inOpen"><small>'+ago(f.created_at)+' · '+fmtStamp(f.created_at)+'</small><b>'+esc(sender(f))+(f.rating?' · ★ '+esc(f.rating)+'/5':'')+'</b><span>'+esc(f.comment||'تقييم بدون تعليق')+'</span></button><div class="acts"><button class="btn sm" data-single>'+(read?'مقروءة ✓':'إرجاع للوارد')+'</button>'+(S.dev.some(d=>d.id===f.device_id)?'<button class="btn sm pri" data-inreply>رد</button>':'')+'</div></article>').join('')+
    (!shown.length?'<div class="card empty">'+(supportQuery?'لا توجد نتيجة في السجلات المحمّلة':'لا توجد رسائل في هذا العرض')+'</div>':'')+
    (shown.length<filtered.length?'<button class="btn" id="moreInbox">عرض ٥٠ أخرى</button>':'');
    const all=$('#pickPage',list),apply=$('#markPage',list);
    const selected=()=>shown.filter(f=>picked.has(id(f)));
    function update(){const n=selected().length;apply.disabled=!n;apply.textContent=(read?'تحديد كمقروءة':'إرجاع للوارد')+' ('+n+')';all.checked=!!n&&n===shown.length;all.indeterminate=!!n&&n<shown.length;all.disabled=!shown.length}
    all.onchange=()=>{shown.forEach(f=>all.checked?picked.add(id(f)):picked.delete(id(f)));drawInbox(list)};
    apply.onclick=()=>changeRead(selected(),read);
    $$('.inItem',list).forEach((el,i)=>{
      const f=shown[i];if(CC.get('case',f.id)?.priority==='urgent')el.classList.add('ccUrgent');$('input',el).onchange=e=>{e.target.checked?picked.add(id(f)):picked.delete(id(f));update()};
      $('.inOpen',el).onclick=()=>detailFeedback(f);
      $('[data-single]',el).onclick=()=>changeRead([f],read);
      const reply=$('[data-inreply]',el);if(reply)reply.onclick=()=>{const device=S.dev.find(d=>d.id===f.device_id);if(device)msgSheet(device,null,f.spot_ref?null:f.id);else toast('تعذر تحديد الجهاز')}
    });
    const more=$('#moreInbox',list);if(more)more.onclick=()=>{inboxLimit+=50;drawInbox(list)};update()
  }
  function tools(){
    $('#workbar')?.remove();
    const row=document.createElement('div');row.id='workbar';
    row.innerHTML='<button class="findPage">⌕　ابحث عن قسم أو إجراء <kbd>Ctrl K</kbd></button><button class="inboxLink">الوارد <b>'+unreadCount()+'</b></button><small>'+ (demo?'معاينة محلية':lastSync?'آخر مزامنة '+new Date(lastSync).toLocaleTimeString('ar-EG'):'بانتظار المزامنة')+'</small>';
    ($('#localNav')||$('#view')).before(row);
    CC.toolbar(row);
    $('.inboxLink',row).onclick=()=>goInbox();
    $('.findPage',row).onclick=()=>{
      sheet('<h3>الوصول السريع</h3><input id="findPage" placeholder="مثلاً تجديد، مكتبة، رسالة، السوق"><div id="foundPages"></div><button class="btn" data-close>إغلاق</button>',(w,close)=>{
        const input=$('#findPage',w),result=$('#foundPages',w);
        const actions=[['وارد الدعم · غير مقروء',()=>goInbox()],['مكتبة الأفلام · GRINTA Score',()=>{jump('settings');const d=$('#scoreSettings');if(d){d.open=true;d._grFrame=remember(()=>{d.open=false;scrollTo(0,0)});d.scrollIntoView()}}],['تجديد ترخيص أو كود',()=>jump('codes')],['بحث عن عميل بالهاتف أو الكود',()=>{jump('clients');$('#view input[type=search]')?.focus()}],...TABS.map(([k,t])=>[t,()=>jump(k)])];
        input.oninput=()=>{result.replaceChildren();for(const [title,fn] of actions.filter(a=>norm(a[0]).includes(norm(input.value)))){
          const b=document.createElement('button');b.className='btn';b.textContent=title;b.onclick=()=>{close();fn()};result.append(b)
        }CC.search(input.value,result,close);if(!result.children.length)result.textContent='لا توجد نتائج'};
        input.onkeydown=e=>{if(e.key==='Enter')result.firstElementChild?.click();if(e.key==='Escape')close()};input.oninput();input.focus()
      })
    }
  }
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'&&!$('.sheet')&&!$('#app').classList.contains('hidden')){e.preventDefault();$('.findPage')?.click()}});
  // ------------------------------------------------------------ tabs
  var ICONS = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
    codes: '<path d="M15 7a4 4 0 11-3.9 4.9L3 20v-3l1-1v-2h2l1.1-1.1A4 4 0 0115 7z"/><circle cx="16" cy="9" r="1"/>',
    tvs: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    trials: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    offers: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h10"/>',
    msgs: '<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>',
    support: '<path d="M12 21s-7-4.4-9.3-9A5.4 5.4 0 0112 6a5.4 5.4 0 019.3 6c-2.3 4.6-9.3 9-9.3 9z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>'
  };
  var faults=[];
  window.addEventListener('error',()=>fault('تعذّر تنفيذ عملية بالواجهة'));
  window.addEventListener('unhandledrejection',()=>fault('عملية غير مكتملة'));
  function fault(label){faults.unshift(new Date().toLocaleTimeString('ar-EG')+' · '+label);faults.length=Math.min(20,faults.length)}
  var TABS=[['home','الرئيسية'],['insights','التحليلات والفريق'],['clients','العملاء'],['tvs','الأجهزة'],['codes','المدفوعة والتجديد'],['trials','التجارب المجانية'],['revenue','مركز الأرباح'],['commerce','الأسعار وطرق الدفع'],['vault','خزنة البنك'],['campaigns','الإعلانات'],['offers','العروض'],['marketing','التسويق'],['support','الدعم الوارد'],['msgs','إرسال وشريط الأخبار'],['monitor','مراقبة النظام'],['security','الأمان'],['settings','الإعدادات والخدمات وسوق جرينتا']];
  const extraTabs=[['releases60','الإصدارات والتراجع'],['studio4','استوديو الرئيسية'],['agenda','المهام والتقويم'],['liveDesk','متابعة مباشرة'],['services','خدمات Free وPro'],['catalog','المحتوى'],['marketDesk','سوق جرينتا'],['adsLab','مقارنة الحملات'],['moneyDesk','التقرير المالي']];
  TABS.push(...extraTabs);
  const centerGroups=[['نظرة عامة','home','agenda'],['العملاء','clients','tvs','liveDesk'],['الاشتراكات','codes','trials','services'],['الوارد','support','msgs'],['المحتوى','catalog','studio4','offers'],['التسويق','campaigns','adsLab','marketing'],['سوق جرينتا','marketDesk'],['المالية','moneyDesk','revenue','commerce','vault'],['التحليلات','insights'],['النظام','releases60','monitor','security'],['الإعدادات','settings']];
  const originalGroups=[
 ['الرئيسية','home'],['الوارد','support','msgs'],['العملاء','clients','tvs','codes','trials'],['المالية','revenue','insights','commerce','vault'],['الإدارة','settings','campaigns','offers','marketing','monitor','security','releases60']];
function norm(s){return String(s||'').toLowerCase().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[أإآ]/g,'ا').replace(/[ى]/g,'ي').replace(/[ـً-ْ]/g,'').replace(/[-()+ ]/g,'')}
function jump(key){$('#tabs [data-t="'+key+'"]').click()}
  function soon(l){let days=daysLeft(l);return licState(l)==='active'&&days!==null&&days>=0&&days<=3}
  function clients(v){
    v.innerHTML='<article class="card ccFilter"><h2>ملفات العملاء</h2><input type="search" placeholder="الاسم أو الهاتف أو رقم الجهاز"><p>التجميع حسب رقم التواصل المسجل. افتح الاشتراك أو الجهاز لعرض التفاصيل.</p></article><section class="list"></section>';
    const groups=new Map(),byId=new Map();
    const replies=S.fb.filter(f=>f.spot_ref),panel=document.createElement('details');panel.className='card';
    var label=document.createElement('summary');label.textContent='ردود الإعلانات والتقييمات الأخيرة · '+replies.length;panel.append(label);
    replies.forEach(f=>{const line=document.createElement('div'),d=S.dev.find(x=>x.id===f.device_id);
      line.className='item';line.textContent=(d?devName(d):'جهاز سابق')+' · '+fmtStamp(f.created_at)+' · '+(f.rating?f.rating+' من 5 ★ · ':'')+(f.comment||'');
      if(d){const b=document.createElement('button');b.className='btn sm';b.textContent='رد على العميل';b.onclick=()=>msgSheet(d,f.rating?'شكرًا على رأيك، نفّذنا اقتراحك. جرّب التحديث وقل لنا رأيك.':'');line.append(b)}panel.append(line)});
    v.append(panel);
    for(const l of S.lic){
      const k=(l.customer_phone||'').replace(/\D/g,'')||l.id;
      if(!groups.has(k))groups.set(k,{plans:[],devices:[]});
      groups.get(k).plans.push(l);byId.set(l.id,groups.get(k));
    }
    for(const d of S.dev){const g=byId.get(d.license_id);if(g)g.devices.push(d);else groups.set(d.id,{plans:[],devices:[d]})}
    const filter=document.createElement('select');filter.setAttribute('aria-label','فلتر العملاء');filter.innerHTML='<option value="">كل العملاء</option><option value="active">اشتراك نشط</option><option value="soon">ينتهي خلال ٣ أيام</option><option value="expired">منتهي</option><option value="online">متصل الآن</option><option value="trial">تجربة نشطة</option>';
    $('input',v).placeholder='اسم أو هاتف أو كود أو رقم جهاز أو منصة';$('input',v).after(filter);
    const draw=()=>{
      const root=$('section',v),term=norm($('input',v).value);root.replaceChildren();
      for(const {plans,devices} of CC.sorted(groups)){
        const title=plans.map(l=>l.customer_name||shortId(l.id)).join(' · ')||devName(devices[0]);
        if(![title,...plans.flatMap(l=>[l.customer_phone,l.code]),...devices.flatMap(d=>[shortId(d.id),devName(d),platformName(d.platform),d.model])].some(x=>norm(x).includes(term)))continue;
        if(filter.value&&!({active:plans.some(l=>licState(l)==='active'),soon:plans.some(soon),expired:plans.some(l=>licState(l)==='expired')||devices.some(d=>trialState(d)==='expired'),online:devices.some(online),trial:devices.some(d=>trialState(d)==='active')})[filter.value])continue;
        const box=document.createElement('details'),head=document.createElement('summary');box.className='card';head.textContent=title+' · '+plans.length+' اشتراك · '+devices.length+' جهاز';box.append(head);
        CC.decorate(box,head,plans,devices,title);
        for(const row of [...plans,...devices]){
          const b=document.createElement('button'),paid=plans.includes(row);b.className='btn sm';
          b.textContent=paid?(row.customer_name||'اشتراك')+' · '+({expired:'منتهي',active:'نشط',new:'جديد',revoked:'موقوف'}[licState(row)])+' · '+(row.expires_at?fmtStamp(row.expires_at):PLANS[row.plan]||'تفاصيل'):platformName(row.platform)+' #'+shortId(row.id)+' · '+deviceStatus(row);
          b.onclick=()=>paid?detailLicense(row):detailDevice(row);box.append(b);
          if(!paid){const send=document.createElement('button');send.className='btn sm pri';send.textContent='إرسال إعلان · '+platformName(row.platform)+' #'+shortId(row.id);send.onclick=()=>composeSpot([String(row.id)],false);box.append(send)}
        }root.append(box)
      }
    if(!root.children.length)root.textContent='مفيش نتائج مطابقة للفلاتر دي';
    };filter.onchange=draw;$('input',v).oninput=draw;CC.clientTools(filter,draw);draw()
  }
  function download(name,body,type){
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  }
  async function recentFactor7(){
    const {totp}=await q(sb.auth.mfa.listFactors());
    const f=totp.find(x=>x.status==='verified');
    if(!f)throw Error('MFA');
    const modal=document.createElement('dialog');
    modal.dir='rtl';modal.className='card guard7';
    modal.innerHTML='<form method="dialog"><h3>تأكيد العملية الحساسة</h3><label>رمز جديد من تطبيق المصادقة<input type="password" inputmode="numeric" autocomplete="off" required pattern="[0-9]{6}" maxlength="6"></label><button class="btn pri" value="ok">تأكيد</button> <button class="btn" formnovalidate value="cancel">إلغاء</button></form>';
    document.body.append(modal);
    const code=await new Promise(resolve=>{
      modal.onclose=()=>{resolve(modal.returnValue==='ok'?modal.querySelector('input').value:null);modal.remove()};
      modal.showModal();modal.querySelector('input').focus();
    });
    if(!code)return false;
    await q(sb.auth.mfa.challengeAndVerify({factorId:f.id,code}));
    return true;
  }
  async function guardPanel7(card){
    const box=document.createElement('section');box.className='sec61 guard7';card.append(box);
    function add(t,s){const el=document.createElement(t);el.textContent=s;box.append(el);return el}
    try{
      const state=await q(sb.rpc('gr_manage7',{p_action:'view'}));
      if(!box.isConnected)return;
      add('h3','حماية التفعيل والأجهزة');
      add('p',state.paused?'التفعيل متوقف مؤقتًا. الاشتراكات الحالية مستمرة.':'التفعيل متاح').className=state.paused?'sec61-warning':'';
      add('p','محاولات متكررة خلال يوم · '+state.attempts+' أجهزة  |  أجهزة مجمّدة · '+state.frozen.length);
      async function change(action,id,question,b){
        if(!confirm(question))return;
        b.disabled=true;
        try{
          if(!await recentFactor7())return;
          await q(sb.rpc('gr_manage7',{p_action:action,p_device:id}));
          box.remove();await guardPanel7(card);toast('تم الحفظ ومراجعة الحالة');
        }catch{toast('تعذّر التأكيد. استخدم رمزًا جديدًا وراجع الاتصال.')}finally{b.disabled=false}
      }
      const toggle=add('button',state.paused?'استئناف التفعيل':'إيقاف التفعيلات الجديدة');toggle.className='btn';
      toggle.onclick=()=>change(state.paused?'resume':'pause',null,state.paused?'استئناف قبول الأكواد؟':'إيقاف إدخال الأكواد، بما فيها التجديد، بدون قطع الاشتراكات السارية؟',toggle);
      const list=add('select','');list.setAttribute('aria-label','اختيار جهاز');list.add(new Option('اختار جهازًا لمراجعة حالته',''));
      const devices=new Map(S.dev.map(d=>[d.id,devName(d)+' · '+d.platform+' · '+shortId(d.id)]));
      for(const id of state.frozen)if(!devices.has(id))devices.set(id,shortId(id));
      for(const [id,label] of devices)list.add(new Option((state.frozen.includes(id)?'مجمّد · ':'')+label,id));
      const freeze=add('button','تجميد جهاز');freeze.className='btn';freeze.disabled=true;
      list.onchange=()=>{freeze.disabled=!list.value;freeze.textContent=state.frozen.includes(list.value)?'رفع التجميد':'تجميد جهاز'};
      freeze.onclick=()=>{if(list.value)change(state.frozen.includes(list.value)?'unfreeze':'freeze',list.value,freeze.textContent+' · '+devices.get(list.value)+'؟ التغيير يظهر عند المزامنة ولا يحذف الاشتراك.',freeze)};
      add('h3','جلسات حسابك المسجّلة · '+state.sessions.length);
      for(const session of state.sessions)add('p',(session.current?'الحالية · ':'')+session.client+' · '+(session.aal||'')+' · '+fmtStamp(session.seen||session.created));
      add('p','خروج تلقائي بعد ١٥ دقيقة خمول. تأكد من حفظ تعديلاتك.');
      const events={devices_update:'تغيير ارتباط جهاز',devices_delete:'حذف جهاز مرتبط',licenses_insert:'إنشاء كود',licenses_delete:'حذف كود',licenses_update:'تعديل كود',pause:'إيقاف التفعيل',resume:'استئناف التفعيل',freeze:'تجميد جهاز',unfreeze:'رفع التجميد'};
      add('h3','أحدث تغييرات الحماية والاشتراكات');
      for(const ev of state.events)add('p',fmtStamp(ev.at)+' · '+(events[ev.event]||ev.event)+' · '+ev.ref);
      const refresh=add('button','تحديث الجلسات والأحداث');refresh.className='btn';refresh.onclick=()=>{box.remove();guardPanel7(card)};
    }catch{add('p','تعذر تحميل أدوات الحماية. راجع التحقق بخطوتين.').className='sec61-warning'}
  }
  let monitoring7=false;
  function watch7(owner=true){
    if(monitoring7||demo)return;
    monitoring7=true;
    let last=Date.now(),seq=null,busy=false,locked=false;
    function idle(){
      if(!locked&&Date.now()-last>=900000){
        locked=true;document.body.replaceChildren();window.grForgetGoogle?.();
        sb.auth.signOut({scope:'local'}).catch(()=>{}).finally(()=>{sessionStorage.removeItem('grinta-admin7');location.replace(location.pathname)});
      }
    }
    for(const event of ['pointerdown','keydown','touchstart','wheel'])window.addEventListener(event,e=>{if(e.isTrusted){idle();if(!locked)last=Date.now()}},true);
    document.addEventListener('visibilitychange',idle);setInterval(idle,5000);
    async function poll(){
      if(locked||busy||document.hidden)return;
      busy=true;
      try{
        const info=await q(sb.rpc('gr_manage7',{p_action:'view'}));
        const current=info.events[0]?.seq||0;
        if(seq!==null&&current>seq)toast('تغيير في الأجهزة أو الاشتراكات. راجع مركز الأمان.');
        seq=current;
      }catch{}finally{busy=false}
    }
    if(owner){poll();setInterval(poll,60000);}
  }

  function securityWarnings(s){
    const msgs=[],now=Date.parse(s.serverTime);
    if(!s.verified||now-Date.parse(s.verified.at)>36*3600000)msgs.push('مفيش استرجاع ناجح خلال آخر ٣٦ ساعة. راجع جهاز النسخ الاحتياطي.');
    if(s.latest?.phase==='failed')msgs.push('آخر محاولة للنسخ أو الاسترجاع فشلت.');
    if(s.latest?.phase==='running'&&now-Date.parse(s.latest.at)>45*60000)msgs.push('محاولة النسخ اتأخرت. راجع الاتصال وحالة Docker.');
    if(s.tables!==s.protected)msgs.push('راجع حماية صفوف الجداول العامة فورًا.');
    if(s.locked)msgs.push('أجهزة عليها حظر تفعيل مؤقت · '+s.locked);
    if(s.limits)msgs.push('أجهزة وصلت لحد المزامنة الحالي · '+s.limits);
    return msgs;
  }
  async function securitySummary(host,compact){
    if(demo)return;
    const section=document.createElement('section');
    section.className='card sec61';section.setAttribute('aria-live','polite');host.append(section);
    function item(tag,text){const el=document.createElement(tag);el.textContent=text;section.append(el);return el}
    item('p','جارٍ قراءة مؤشرات الأمان…');
    try{
      const s=await q(sb.rpc('gr_security_status_61'));
      if(!section.isConnected)return;
      section.replaceChildren();
      const warnings=securityWarnings(s);
      if(compact&&!warnings.length){section.remove();return}
      item('h3',compact?'تنبيهات الأمان':'حالة الأمان والنسخ الاحتياطي');
      for(const warning of warnings)item('p',warning).className='sec61-warning';
      if(compact){item('button','فتح مركز الأمان').onclick=()=>jump('security');return}
      const phases={failed:'فشلت',running:'جارية',verified:'تم النسخ والاسترجاع'};
      const stages={start:'البداية',docker:'بيئة الاختبار',export:'التصدير',storage:'ملفات التخزين',restore:'الاسترجاع',verify:'التحقق',done:'اكتملت'};
      const stamp=v=>new Date(v).toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'});
      if(s.latest)item('p','آخر محاولة · '+stamp(s.latest.at)+' · '+phases[s.latest.phase]+' · '+stages[s.latest.stage]);
      if(s.verified)item('p','آخر استرجاع ناجح · '+stamp(s.verified.at)+' · '+s.verified.files+' ملفات تخزين · '+(s.verified.bytes/1048576).toFixed(1)+' ميجابايت بعد التشفير');
      const grid=item('div','');grid.className='sec61-grid';
      for(const [name,value] of [['جداول عامة بحماية الصفوف',s.protected+' / '+s.tables],['أجهزة خلال ٢٤ ساعة',s.recent],['تجارب مجانية سارية',s.trials],['حظر تفعيل مؤقت',s.locked],['أكواد نشطة خارج الأرشيف',s.enabled],['أكواد التجربة المؤرشفة',s.archived]]){
        const cell=item('div',''),n=document.createElement('b');n.dir='ltr';n.textContent=String(value);cell.append(n,document.createTextNode(name));grid.append(cell);
      }
      item('h3','إصدارات التوزيع المباشر');
      for(const [k,label] of Object.entries({web:'الويب وSafari',android:'أندرويد',tv:'Samsung',lg:'LG'}))item('span',label+' · '+(s.channels?.[k]||'غير متاح')).className='sec61-pill';
      const log=item('details',''),summary=document.createElement('summary');summary.textContent='آخر محاولات النسخ المكتملة';log.append(summary);
      for(const h of s.history||[]){const p=document.createElement('p');p.textContent=stamp(h.at)+' · '+phases[h.phase]+' · '+stages[h.stage];log.append(p)}
      item('p','التحديث اليومي يعتمد على تشغيل جهاز النسخ وتسجيل الدخول واتصال الإنترنت. ملفات النسخ نفسها لا تُعرض هنا.');
    }catch(e){section.replaceChildren();item('p','تعذّر قراءة مؤشرات الأمان. راجع الاتصال والتحقق بخطوتين.').className='sec61-warning'}
    item('button','تحديث الحالة').onclick=()=>{section.remove();securitySummary(host,compact)};
  }
  async function ops(v){
    const key=S.tab,card=document.createElement('article');v.replaceChildren(card);card.className='card';
    const line=(s,t='p')=>{let el=document.createElement(t);el.textContent=s;card.append(el);return el};
    const action=(s,fn)=>{const b=line(s,'button');b.className='btn sm';b.onclick=fn};
    if(key==='campaigns'){
      line('الحملات المرئية','h2');line('استهدف الأجهزة المسجلة أو حدّد مجموعة من قسم الأجهزة. التفاعل يُحسب مرة لكل ظهور عند الضغط على «مهتم».');
      action('إنشاء حملة',()=>composeSpot(S.dev.map(d=>d.id),false));action('تحديد أجهزة',()=>jump('tvs'));action('إرسال لأرقام أجهزة',sendByID);action('شرائح الرئيسية',()=>jump('offers'));
      spotLog(v);v.prepend(card);if($('details',v))$('details',v).open=true;return
    }
    if(key==='monitor'){
      line('حالة الخدمات الآن','h2');line('آخر تحديث للوحة · '+(S.latency||'—')+' مللي ثانية · '+S.dev.filter(online).length+' جهاز متصل');
      line('أعطال جلسة الإدارة','h3');line(faults.join(' · ')||'لم تُسجل أعطال في هذه الجلسة');if(demo)return;
      for(const [name,table,col] of [['الاشتراكات','licenses','id'],['الدعم','feedback','id'],['الإعلانات','screen_spots','id'],['الحسابات','grinta_revenue','id'],['الخزنة','grinta_bank_vault','revision']]){
        const start=performance.now(),el=line(name+' · جارٍ الفحص');
        q(sb.from(table).select(col).limit(1)).then(()=>el.textContent=name+' · متاح · '+Math.round(performance.now()-start)+' مللي ثانية').catch(()=>el.textContent=name+' · تعذر الاتصال أو الوصول')
      }return
    }
    if(key==='security'){
      line('مركز أمان جرينتا','h2');
      const status=line(demo?'بيانات توضيحية فقط':'جارٍ التحقق من صلاحية الجلسة…');
      status.setAttribute('role','status');
      if(!demo){
        try{
          const state=await q(sb.auth.mfa.getAuthenticatorAssuranceLevel());
          if(state.currentLevel!=='aal2'||await q(sb.rpc('is_admin'))!==true){
            status.textContent='يتطلب مركز الأمان حساب مدير وتحققًا بخطوتين.';
            return;
          }
          const factors=await q(sb.auth.mfa.listFactors());
          const count=(factors.totp||[]).filter(x=>x.status==='verified').length;
          status.textContent='مدير · الجلسة موثقة بخطوتين';
          line('وسائل المصادقة المؤكدة على الحساب · '+count);
          if(count<2)line('راجع وسيلة الاسترداد قبل تغيير هاتفك أو حذف تطبيق المصادقة.');
        }catch(e){status.textContent='تعذّر تأكيد صلاحيات الجلسة. أعد تسجيل الدخول.';return}
      }
      if(!card.isConnected)return;
      securitySummary(card,false);if(!demo)guardPanel7(card);
      line('مراجعة الأكواد قبل التنظيف','h3');
      line('أرشيف التجربة · '+S.lic.filter(l=>l.test_archive_61).length+'   |   أكواد خارج الأرشيف · '+S.lic.filter(l=>!l.test_archive_61).length);
      action('عرض أكواد التجربة',()=>{S.showTestArchive=S.lic.some(l=>l.test_archive_61);S.q='';S.licenseFilter='';jump('codes')});
      const linked=new Set(S.dev.filter(d=>d.license_id!=null).map(d=>String(d.license_id)));
      const active=S.lic.filter(l=>l.status==='active'&&(!l.expires_at||Date.parse(l.expires_at)>Date.now())).length;
      const inactive=S.lic.filter(l=>!linked.has(String(l.id))&&(l.status==='revoked'||Date.parse(l.expires_at)<=Date.now()));
      const partial=S.dev.length>=2000||S.lic.length>=2000;
      line('نشط · '+active+'   |   مرتبط بأجهزة · '+linked.size+'   |   إجمالي الأكواد المعروضة · '+S.lic.length);
      line(partial?'القائمة جزئية. لا تعتمد عليها لاتخاذ قرار تنظيف.':'منتهٍ أو موقوف وغير مرتبط · '+inactive.length);
      line('هذه معاينة فقط. إيقاف كود مرتبط قد يوقف تشغيل الجهاز.');
      action('مراجعة الأجهزة',()=>jump('tvs'));
      line('النسخ والاسترجاع','h3');
      line('ملف الأسعار لا يشمل الاشتراكات أو الأجهزة أو رسائل الدعم.');
      action('تنزيل الأسعار فقط',()=>{const sp=S.set.support||{};download('grinta-prices.json',JSON.stringify({date:new Date(),prices:(sp.plans||[]).map(x=>[x.type,x.price,sp.commerce?.usd?.[x.type]])}),'application/json')});
      if(demo)return;
      line('الجلسات وسجل الإدارة','h3');
      action('تسجيل الخروج من كل الجلسات',async()=>{
        if(!confirm('إنهاء كل جلسات هذا الحساب بما فيها الجلسة الحالية؟'))return;
        try{await q(sb.auth.signOut({scope:'global'}))}catch{line('تعذّر إنهاء الجلسات')}
      });
      action('إنهاء جلسات الإدارة الأخرى',async()=>{
        if(!confirm('تسجيل الخروج من الجلسات الأخرى لهذا الحساب مع الإبقاء على الجلسة الحالية؟'))return;
        try{await q(sb.auth.signOut({scope:'others'}));line('تم إلغاء تجديد الجلسات الأخرى. تنتهي الصلاحية الحالية عند انتهاء رمز الجلسة.')}
        catch(e){line('تعذّر إنهاء الجلسات الأخرى. حاول مرة أخرى.')}
      });
      try{
        const logs=await q(sb.from('grinta_log').select('id,at_time,actor,entity,action,record_id').order('id',{ascending:false}).limit(50));
        if(!logs.length)line('لا توجد عمليات مسجلة بعد.');
        for(const x of logs)line(fmtStamp(x.at_time)+' · '+shortId(x.actor)+' · '+x.entity+' · '+x.action+' '+shortId(x.record_id));
      }catch(e){line('تعذر قراءة سجل الإدارة')}
      return;
    }
    line('الإحالات والكوبونات','h2');line('سجّل الكود مع المبلغ بعد الخصم في دفتر الحركات. يُطبّق الخصم يدويًا عند مراجعة الطلب.');
    const form=document.createElement('form');form.className='grid2';
    form.innerHTML='<label>الكود<input required name="code" pattern="[A-Za-z0-9_\\x2D]{2,32}"></label><label>النوع<select name="kind"><option value="coupon">كوبون</option><option value="referral">إحالة</option></select></label><label>خصم %<input required name="discount" type="number" min="0" max="100" value="0"></label><label>آخر يوم<input required name="until_date" type="date"></label><button class="btn pri">حفظ الكود</button>';card.append(form);
    action('عروض الصفحة الرئيسية',()=>jump('offers'));form.oninput=()=>settingsDirty=true;
    form.onsubmit=async e=>{e.preventDefault();if(demo)return toast('معاينة');let r=Object.fromEntries(new FormData(form));r.code=r.code.toUpperCase();try{await q(sb.from('grinta_promos').insert(r).select('code').single());settingsDirty=false;ops(v)}catch(e){line('راجع الكود والصلاحيات. لم يتأكد الحفظ.')}};
    if(!demo)try{for(const x of await q(sb.from('grinta_promos').select('*').order('until_date',{ascending:false})))line(x.code+' · '+(x.kind==='coupon'?'كوبون':'إحالة')+' · '+x.discount+'% · '+x.until_date)}catch(e){line('تعذّر جلب الأكواد')}
  }
  function renderTabs() {
    var open=unreadCount();
    $('#tabs').innerHTML = TABS.map(function (t) {
      var n = t[0] === 'support' && open ? '<span class="n">' + open + '</span>' : '';
      var label = t[0] === 'msgs' && innerWidth < 900 ? 'الرسايل' : t[0] === 'offers' && innerWidth < 900 ? 'العروض' : t[1];
      return ({home:'<small class="nav-group">نظرة عامة</small>',codes:'<small class="nav-group">الاشتراكات</small>',revenue:'<small class="nav-group">الحسابات</small>',campaigns:'<small class="nav-group">الحملات والتواصل</small>',monitor:'<small class="nav-group">النظام</small>'}[t[0]]||'')+'<button data-t="' + t[0] + '" class="' + (S.tab === t[0] ? 'on' : '') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (t[0]==='revenue'?'<path d="M3 3v18h18M6 15l5-5 4 3 6-8"/>':t[0]==='commerce'?'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>':ICONS[t[0]]||ICONS[({insights:'home',clients:'tvs',campaigns:'msgs',security:'settings',marketing:'offers',monitor:'home'})[t[0]]]) + '</svg><span>' + label + '</span>' + n + '</button>';
    }).join('');
    const nav=$('#tabs');
    const sections=CC.legacy&&!extraTabs.some(t=>t[0]===S.tab)?originalGroups:centerGroups;
    const group=sections.find(g=>g.slice(1).includes(S.tab))||sections[0];
    const icons=['M3 11l9-8 9 8v10h-6v-7H9v7H3z','M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4a4 4 0 0 1 0 7M18 15q4 0 4 6','M13 14a6 6 0 1 1 2-3L7 19H3v-4l7-7M16 7h.1','M2 5h20v14H2zM2 10h20M6 15h4','M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M9 16v4'];
    sections.forEach((g,i)=>{let b=nav.querySelector('[data-t='+g[1]+']');b.classList.add('major');b.classList.toggle('on',g===group);b.setAttribute('aria-current',g===group?'page':'false');b.querySelector('span').textContent=g[0];b.querySelector('svg').innerHTML='<path d="'+(icons[i%icons.length])+'"/>';if(g[1]==='support'&&open&&!b.querySelector('.n')){let n=document.createElement('span');n.className='n';n.textContent=open;b.append(n)}nav.append(b)});
    document.querySelector('#localNav')?.remove();
    if(group.length>2){
     const row=document.createElement('div');row.id='localNav';row.setAttribute('dir','rtl');

     for(const key of group.slice(1)){const b=document.createElement('button');b.className='btn sm'+(key===S.tab?' pri':'');b.textContent=TABS.find(t=>t[0]===key)[1];b.onclick=()=>jump(key);b.dataset.page=key;
     row.append(b)}
     $('#view').before(row)
    }
    const current=TABS.find(x=>x[0]===S.tab);
    document.getElementById('hdr-sub').textContent=group[0]+(group[0]===current[1]?'':' / '+current[1]);
    nav.setAttribute('aria-label','أقسام لوحة التحكم');
    nav.classList.remove('expanded');
    const more=document.createElement('button');more.className='more-nav';more.textContent='••• المزيد';more.setAttribute('aria-expanded','false');
    more.onclick=()=>{let open=nav.classList.toggle('expanded');more.textContent=open?'إغلاق':'••• المزيد';more.setAttribute('aria-expanded',String(open))};
    nav.append(more);
    if(!CC.legacy){
      const marks=['M3 11l9-8 9 8v10h-6v-7H9v7H3z',icons[1],icons[2],'M3 4h18v13H9l-5 4v-4H3zM4 5l8 7 8-7','M3 4h7v16H3zM14 4h7v16h-7z','M4 9v6h4l12 5V4L8 9zM8 15v6h4l-2-5','M3 9l2-6h14l2 6M4 10v11h16V10M9 21v-7h6v7',icons[3],'M3 3v18h18M7 17v-6M12 17V5M17 17V8','M12 2l9 4v6q-1 6-9 10-8-4-9-10V6zM8 12l3 3 5-6',icons[4]];
      sections.forEach((g,i)=>{nav.querySelector('[data-t='+g[1]+'] svg path').setAttribute('d',marks[i])});
      more.textContent='••• المزيد';more.onclick=()=>sheet('<h3>كل الأقسام</h3><div class="ccMenu"></div>',(w,close)=>{
        const menu=$('.ccMenu',w);
        centerGroups.forEach(([label,...keys])=>{const h=document.createElement('strong');h.textContent=label;menu.append(h);keys.forEach(key=>{const b=document.createElement('button');b.className='btn sm';b.textContent=TABS.find(t=>t[0]===key)[1];b.onclick=()=>{close();jump(key)};menu.append(b)})})
      });
    }
    $$('#tabs button[data-t]').forEach(function (b) { b.onclick = function () { if(settingsDirty && b.dataset.t===S.tab)return;if(!canLeave())return;if(S.tab!==b.dataset.t)savePage(); if(b.dataset.t==='support'&&S.tab!=='support'&&!b.dataset.direct){supportFilter='unread';supportQuery='';picked.clear()} if(S.tab==='support'&&b.dataset.t!=='support')picked.clear();$('#incoming')?.remove();S.tab = b.dataset.t; S.q = ''; render(); scrollTo(0, 0); }; });
  }
  function render() {
    S.dev.sort((a,b)=>(Number(!!online(b))-Number(!!online(a)))||(Date.parse(b.last_seen)||0)-(Date.parse(a.last_seen)||0));S.dev.forEach(observedMinutes);
    renderTabs();
    var v = $('#view');v.oninput=null;tools();
    if(extraTabs.some(t=>t[0]===S.tab))CC.pages(v);else ({ insights:v=>GrintaOps(v,demo?null:sb,'owner',id=>detailLicense(S.lic.find(l=>l.id===id))), vault:v=>bankPanel(v,demo?null:sb,x=>settingsDirty=x),clients, campaigns:ops,monitor:ops,security:ops,marketing:ops,home: vHome, revenue: function(v){GrintaRevenue(v,demo?null:sb,S.set.support||{},function(x){settingsDirty=x},S.dev.map(d=>({id:d.id,trialEnd:d.trial_until,paidActive:!!licOf(d)&&licState(licOf(d))==="active",label:devName(d)+" · "+platformName(d.platform)+" #"+shortId(d.id)})))}, codes: vCodes, trials: vTrials, offers: vOffers, tvs: vTvs, msgs: vMsgs, support: vSupport, commerce: vCommerce, settings: vSettings })[S.tab](v);
    if(S.tab==='home'){
      const archive=document.createElement('details');archive.className='explore';archive.innerHTML='<summary>تفاصيل التشغيل · الأجهزة والتثبيتات والمشاهدة والتجديدات</summary>';while(v.firstChild)archive.append(v.firstChild);v.append(archive);
      const hero=document.createElement('div');hero.className='brief';v.prepend(hero);securitySummary(hero,true);
      const quick=document.createElement('div');quick.className='quickRow';
      for(const [id,txt] of [['insights','التحليلات والفريق'],['clients','بحث عن عميل'],['codes','إدارة الأكواد'],['campaigns','الحملات'],['support','صندوق الوارد'],['vault','خزنة البنك']]){
        let b=document.createElement('button');b.className='btn';b.textContent=txt;b.onclick=()=>id==='support'?goInbox():jump(id);quick.append(b)
      }
      hero.after(quick);
      const heading=document.createElement('div');heading.className='dailyHeading';
      heading.innerHTML='<div><small>نظرة عامة</small><h2>أولويات اليوم</h2></div><span></span>';heading.lastChild.textContent=new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});hero.before(heading);
      function metric(title,num,fn){const b=document.createElement('button');b.innerHTML='<span></span><strong></strong>';b.firstChild.textContent=title;b.lastChild.textContent=num;b.onclick=fn;hero.append(b);return b.lastChild}
      function showClients(key){jump('clients');let f=$('#view select');if(f){f.value=key;f.dispatchEvent(new Event('change'))}}
      metric('عملاء نشطون في القائمة',new Set(S.lic.filter(l=>!l.test_archive_61&&licState(l)==='active').map(l=>String(l.customer_phone||'').replace(/\D/g,'')||l.id)).size,()=>showClients('active'));
      metric('تجديد خلال ٣ أيام',S.lic.filter(l=>!l.test_archive_61&&soon(l)).length,()=>showClients('soon'));
      const focus=document.createElement('section');focus.className='focusBoard';
      const newRows=S.fb.filter(f=>!f.handled),old=newRows.filter(f=>Date.now()-Date.parse(f.created_at)>86400000).length;
      const near=S.lic.filter(l=>!l.test_archive_61&&soon(l)).sort((a,b)=>daysLeft(a)-daysLeft(b));
      focus.innerHTML='<div class="card"><div class="top"><h3>وارد الدعم · '+unreadCount()+'</h3><button class="btn sm" id="allOpen">فتح الوارد</button></div><p class="mut">مرّ عليها أكثر من يوم في القائمة · '+old+'</p><div id="newRows"></div></div><div class="card"><h3>أقرب التجديدات</h3><p class="mut">تراخيص نشطة تنتهي خلال ٣ أيام</p><div id="nearRows"></div></div>';
      quick.after(focus);$('#allOpen',focus).onclick=()=>goInbox();
      const recent=$('#newRows',focus);recent.innerHTML=newRows.length?'':'لا يوجد وارد ينتظر المراجعة';
      newRows.slice(0,3).forEach(f=>{const b=document.createElement('button');b.className='inOpen';b.innerHTML='<small>'+ago(f.created_at)+'</small><b>'+esc(sender(f))+'</b><span>'+esc(f.comment||'تقييم')+'</span>';b.onclick=()=>detailFeedback(f);recent.append(b)});
      const nearBox=$('#nearRows',focus);
      if(!near.length)nearBox.textContent='لا توجد تجديدات قريبة';
      near.slice(0,3).forEach(l=>{const b=document.createElement('button');b.className='inOpen';b.innerHTML='<small>'+fmtStamp(l.expires_at)+'</small><b>'+esc(l.customer_name||shortId(l.id))+'</b><span>عرض الترخيص وإجراءات التجديد ←</span>';b.onclick=()=>sheet('<h3>تجديد الاشتراك</h3>'+licItem(l)+'<button class="btn" data-close>إغلاق</button>',w=>bindLic(w));nearBox.append(b)});

      const note=document.createElement('p');note.className='scopeNote';note.textContent='نطاق القائمة · '+S.lic.length+' ترخيص و'+S.dev.length+' جهاز محمّل. العميل يُحسب برقم الهاتف أو بمعرّف الترخيص عند غيابه. الوارد يشمل التقييمات. صافي الشهر منفصل لكل عملة.';focus.after(note);

      const pulse=document.createElement('div');pulse.className='pulseOps';
      const onlineNow=S.dev.filter(online),activeDay=S.dev.filter(d=>d.last_seen&&Date.now()-new Date(d.last_seen).getTime()<86400000);
      const rows=[['اتصال آخر ٣ دقائق',onlineNow],['نشاط آخر ٢٤ ساعة',activeDay],['تجارب نشطة',S.dev.filter(d=>trialState(d)==='active')],['تجارب انتهت',S.dev.filter(d=>trialState(d)==='expired')]];
      for(const [name,items] of rows){const b=document.createElement('button');b.innerHTML='<span>'+name+'</span><b>'+items.length+'</b><i><em style="width:'+(S.dev.length?100*items.length/S.dev.length:0)+'%"></em></i>';b.onclick=()=>deviceList(name,items);pulse.append(b)}
      focus.after(pulse);
      const bar=metric('صافي دخل الشهر',demo?'معاينة':'جارٍ الحساب…',()=>jump('revenue'));
      if(!demo)q(sb.rpc('grinta_this_month')).then(rows=>bar.textContent=(rows.map(x=>x.currency+' '+Number(x.net).toLocaleString('ar-EG',{maximumFractionDigits:2})).join(' · ')||'لا توجد حركات')).catch(()=>bar.textContent='تعذّر جلب صافي الشهر · افتح السجل');CC.home(v)
    }
  }

  // ------------------------------------------------------------ home
  function vHome(v) {
    var s = S.stats || {};
    var exp = S.lic.filter(function (l) { var d = daysLeft(l); return licState(l) === 'active' && d !== null && d <= 3; });
    var daily = s.daily || [];
    var days = [];
    for (var i = 13; i >= 0; i--) {
      var today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Cairo'}).format(new Date());var dt=new Date(Date.parse(today+'T00:00:00Z')-i*86400000);var key=dt.toISOString().slice(0,10);
      var hit = daily.find(function (x) { return x.day === key; });
      days.push({ d: dt, m: hit ? hit.minutes : null });
    }
    var max = Math.max.apply(null, days.map(function (x) { return x.m; }).concat([1]));
    v.innerHTML =
      '<div class="stats">' + homeStatCards(s) + '</div>' +
      installSummary() +
      '<h2>المشاهدة خلال ١٤ يومًا · توقيت القاهرة</h2><div class="card"><div class="bars">' +
      days.map(function (x) {
        return '<button class="day-bar" data-day="' + x.d.toISOString().slice(0,10) + '" title="' + (x.m==null?'لا يوجد سجل':hours(x.m)) + '"><i style="height:' + Math.round(x.m / max * 100) + '%"></i><span>' + x.d.getUTCDate() + '</span></button>';
      }).join('') + '</div></div>' +
      '<h2>تنبيه · اشتراكات بتنتهي خلال ٣ أيام</h2>' +
      (exp.length ? '<div class="list">' + exp.map(licItem).join('') + '</div>' : '<div class="card empty">مفيش اشتراكات قربت تخلص</div>') +
      '<h2>نسخ البرنامج على التليفزيونات</h2><div class="card">' +
      (Object.keys(s.versions || {}).map(function (k) { return '<button class="badge" data-version="'+esc(k)+'" style="margin:3px">' + esc(k) + ' : ' + esc(s.versions[k]) + '</button>'; }).join('') || '<span class="mut">لسه مفيش تليفزيونات</span>') +
      '</div>';
    bindLic(v); bindHomeStats(v);
    $$('[data-version]',v).forEach(function(b){b.onclick=function(){
      deviceList('الإصدار '+b.dataset.version,S.dev.filter(function(d){return d.app_version===b.dataset.version;}));
    };});
    $$('[data-install-platform]',v).forEach(function(b){b.onclick=function(){
      var p=b.dataset.installPlatform,src=b.dataset.installSource;
      deviceList('التثبيتات · '+(p?platformName(p):'كل المنصات')+(src?' · '+installSourceName(src):''),S.dev.filter(function(d){return (!p||d.platform===p)&&(!src||d.install_source===src);}));
    };});
    $$('[data-day]',v).forEach(function(b){b.onclick=function(){
      var d=daily.find(function(x){return x.day===b.dataset.day;});
      sheet('<h3>'+esc(b.dataset.day)+'</h3><p>إجمالي المشاهدة '+(d?hours(d.minutes):'لا يوجد سجل لهذا اليوم')+'</p><button class="btn" data-close>إغلاق</button>');
    };});
  }
  function installSummary() {
    var names={play:'Google Play',galaxy:'Galaxy Store',manual:'تثبيت يدوي',brew:'TizenBrew',unknown:'غير محدد'};
    var data=S.installs,total=0,recent=0,trials=0;
    if(!data)return '<section class="card"><h2>تسجيلات التطبيق</h2>المعروض في قائمة الأجهزة '+S.dev.length+' جهاز · إحصاء المصادر غير متاح حاليًا</section>';
    var rows=data.map(function(d){
      total+=Number(d.total);recent+=Number(d.recent);trials+=Number(d.trials);
      return '<button class="item install-row" data-install-platform="'+esc(d.platform||'')+'" data-install-source="'+esc(d.source||'')+'"><span>'+esc(platformName(d.platform))+' · '+esc(installSourceName(d.source))+'</span><b>'+Number(d.total)+' جهاز</b></button>';
    }).join('');
    return '<section class="card" style="margin-top:14px"><h2>أول تشغيل مسجل للتطبيق حسب المنصة والمصدر</h2><p>إجمالي الأجهزة '+total+' · أول ظهور خلال ٣٠ يوم '+recent+' · تجارب مجانية نشطة '+trials+'</p>'+rows+'<p class="mut">كل جهاز يظهر بعد أول فتح ومزامنة ناجحة؛ التنزيل الذي لم يفتح التطبيق لا يصل للوحة.</p></section>';
  }
  function homeStatCards(s) {
    var cards=[
      ['online',S.dev.filter(online).length,'أونلاين دلوقتي'],
      ['devices',S.dev.length,'الأجهزة المسجلة'],
      ['paid',S.lic.filter(function(l){return !l.test_archive_61&&licState(l)==='active';}).length,'اشتراكات مدفوعة شغالة'],
      ['trials',S.dev.filter(function(d){return trialState(d)==='active';}).length,'تجارب مجانية شغالة'],
      ['trialEnded',S.dev.filter(function(d){return trialState(d)==='expired';}).length,'تجارب مجانية انتهت'],
      ['today',S.dev.filter(function(d){return d.last_seen && Date.now()-new Date(d.last_seen).getTime()<86400000;}).length,'اشتغلوا آخر 24 ساعة'],
      ['minutesToday',hours(s.minutes_today),'مشاهدة النهارده'],
      ['minutesMonth',hours(s.minutes_30d),'مشاهدة آخر 30 يوم'],
      ['usage',duration(S.dev.reduce(function(n,d){return n+(Number(d.watch_minutes)||0);},0)),'إجمالي مشاهدة الأجهزة'],
      ['ratings',s.rating_avg?'★ '+s.rating_avg:'—','متوسط التقييم ('+(s.rating_count||0)+')'],
      ['support',S.fb.filter(function(f){return !f.handled && f.comment;}).length,'رسايل دعم جديدة']
    ];
    return cards.map(function(c){return '<button class="stat stat-link" data-stat="'+c[0]+'"><div class="v">'+esc(c[1])+'</div><div class="k">'+esc(c[2])+' ‹</div></button>';}).join('');
  }
  function detailLicense(l) {
    if (!l) return toast('بيانات الاشتراك مش متاحة');
    var devices=S.dev.filter(function(d){return d.license_id===l.id;});
    sheet('<h3>'+esc(l.customer_name||'عميل')+'</h3><div class="meta"><span>'+licBadge(l)+'</span></div>'+
      '<p>التواصل: <span class="ltr">'+esc(l.customer_phone||'غير مسجل')+'</span></p>'+
      '<p>ينتهي: '+(l.expires_at?fmtDate(l.expires_at):'مدى الحياة')+'</p>'+
      '<p>التفعيل: '+fmtDate(l.activated_at)+'</p><p>الأجهزة: '+devices.length+' من '+esc(l.max_devices)+'</p>'+
      (l.note?'<p>'+esc(l.note)+'</p>':'')+
      devices.map(function(d,i){return '<button class="item" data-device="'+i+'">'+esc(devName(d))+' · '+esc(d.platform||'')+' · '+(online(d)?'أونلاين':'آخر ظهور '+ago(d.last_seen))+'</button>';}).join('')+
      '<div class="acts">'+(l.customer_phone?'<a class="btn sm wa" target="_blank" rel="noopener" href="'+waLink(l)+'">واتساب</a><a class="btn sm" href="tel:'+esc(l.customer_phone)+'">اتصال</a>':'')+
      (l.plan!=='lifetime'&&l.status!=='revoked'&&l.expires_at?'<button class="btn sm ok" data-extend-license>تمديد الاشتراك</button>':'')+
      '<button class="btn sm" data-message>رسالة للجهاز</button><button class="btn sm" data-close>إغلاق</button></div>',function(w,close){
        $('[data-message]',w).onclick=function(){if(!devices.length)return toast('مفيش جهاز مرتبط');msgSheet(devices[0]);};
        var ext=$('[data-extend-license]',w);if(ext)ext.onclick=function(){extendLicenseSheet(l);};
        $$('[data-device]',w).forEach(function(b){b.onclick=function(){detailDevice(devices[+b.dataset.device]);};});
      });
  }
  function detailDevice(d) {
    var l=licOf(d),seen=observedMinutes(d);
    sheet('<h3>'+esc(devName(d))+'</h3><p>'+esc(d.platform||'جهاز')+' · '+(online(d)?'أونلاين':'آخر ظهور '+ago(d.last_seen))+'</p>'+
      '<p>المنصة: '+esc(platformName(d.platform))+' · مصدر التثبيت: '+esc(installSourceName(d.install_source))+'</p>'+
      '<p>الإصدار '+esc(d.app_version||'—')+'</p><p>العميل '+esc(l&&l.customer_name||'غير مسجل')+'</p>'+
      '<p>أول ظهور '+fmtDate(d.first_seen)+' · من أول ظهور '+(d.first_seen?duration((Date.now()-new Date(d.first_seen).getTime())/60000):'—')+'</p>'+
      '<p>آخر ظهور '+fmtStamp(d.last_seen)+' · '+ago(d.last_seen)+'</p>'+
      '<p>مدة الاتصال المرصودة من اللوحة '+(seen===null?'غير متصل':duration(seen))+'</p>'+
      '<p>إجمالي المشاهدة '+duration(d.watch_minutes)+'</p><p>التقييم <span data-device-rating>جاري التحميل…</span></p>'+
      '<p>الحالة: '+esc(deviceStatus(d))+'</p>'+
      '<p>انتهاء الاشتراك '+(l?(l.expires_at?fmtDate(l.expires_at):'مدى الحياة'):(/^9999-/.test(d.trial_until)?'غير محدودة':d.trial_until?fmtStamp(d.trial_until):'—'))+'</p>'+
      '<p>التواصل <span class="ltr">'+esc(l&&l.customer_phone||'غير مسجل')+'</span></p>'+
      '<div class="acts">'+(l&&l.customer_phone?'<a class="btn sm wa" target="_blank" rel="noopener" href="'+waLink(l)+'">واتساب</a><a class="btn sm" href="tel:'+esc(l.customer_phone)+'">اتصال</a>':'')+
      (!l&&d.trial_until&&!/^9999-/.test(d.trial_until)?'<button class="btn sm ok" data-trial-manage>'+(trialState(d)==='expired'?'إعادة تفعيل التجربة':'تمديد التجربة')+'</button>':'')+
      (l&&l.plan!=='lifetime'&&l.status!=='revoked'&&l.expires_at?'<button class="btn sm ok" data-extend-license>تمديد الاشتراك</button>':'')+
      (l?'<button class="btn sm" data-license>تفاصيل الاشتراك</button>':'')+
      '<button class="btn sm" data-message>إرسال رسالة</button><button class="btn sm" data-close>إغلاق</button></div>',function(w,close){
        deviceRatings(d).then(function(rows){$('[data-device-rating]',w).textContent=ratingSummary(rows);},
          function(){$('[data-device-rating]',w).textContent='تعذّر تحميل التقييم';});
        var b=$('[data-license]',w); if(b)b.onclick=function(){detailLicense(l);};
        var trial=$('[data-trial-manage]',w);if(trial)trial.onclick=function(){extendTrialSheet(d);};
        var ext=$('[data-extend-license]',w);if(ext)ext.onclick=function(){extendLicenseSheet(l);};
        $('[data-message]',w).onclick=function(){msgSheet(d);};
      });
  }
  function periodSheet(title,currentEnd,onApply){
    var old=Date.parse(currentEnd);
    sheet('<h3>'+esc(title)+'</h3><p>اختار المدة. لو الفترة الحالية لسه سارية، الأيام الجديدة هتضاف بعد نهايتها؛ لو انتهت، هتبدأ من دلوقتي.</p>'+
      '<label for="period-preset">المدة</label><select id="period-preset"><option value="7">٧ أيام</option><option value="14">١٤ يومًا</option><option value="30" selected>٣٠ يومًا</option><option value="custom">مدة مخصصة</option></select>'+
      '<label id="period-custom-label" hidden for="period-custom">عدد الأيام · من ١ إلى ٣٦٥</label><input id="period-custom" type="number" min="1" max="365" value="30" hidden>'+
      '<section class="card" id="period-preview" aria-live="polite">اعمل معاينة قبل التأكيد.</section>'+
      '<div class="acts"><button class="btn" id="period-preview-btn">معاينة</button><button class="btn pri" id="period-apply-btn" disabled>تأكيد التمديد</button><button class="btn" data-close>إلغاء</button></div>',function(root,close){
        var preset=$('#period-preset',root),custom=$('#period-custom',root),customLabel=$('#period-custom-label',root),preview=$('#period-preview',root),previewBtn=$('#period-preview-btn',root),apply=$('#period-apply-btn',root),next=null,days=0;
        function clearPreview(){next=null;apply.disabled=true;preview.textContent='اعمل معاينة قبل التأكيد.';}
        function readDays(){var n=preset.value==='custom'?Number(custom.value):Number(preset.value);return Number.isInteger(n)&&n>=1&&n<=365?n:0;}
        function drawPreview(){
          days=readDays();if(!days)return toast('المدة لازم تكون من يوم إلى ٣٦٥ يومًا');
          var now=Date.now(),start=Number.isFinite(old)&&old>now?old:now;next=new Date(start+days*86400000).toISOString();
          preview.innerHTML='<p>الانتهاء الحالي: '+fmtStamp(currentEnd)+'</p><p>بعد التمديد بـ '+days+' يوم: <b>'+fmtStamp(next)+'</b></p>';
          apply.disabled=false;
        }
        preset.onchange=function(){var customMode=preset.value==='custom';custom.hidden=!customMode;customLabel.hidden=!customMode;clearPreview();};
        custom.oninput=clearPreview;
        previewBtn.onclick=drawPreview;
        apply.onclick=async function(){
          if(!next||!days)return;
          if(!confirm('تأكيد تمديد الفترة '+days+' يومًا؟ موعد الانتهاء الجديد: '+fmtStamp(next)))return;
          apply.disabled=true;previewBtn.disabled=true;
          try{await onApply(days,next);close();toast('تم تمديد الفترة '+days+' يومًا');load().catch(err);}
          catch(e){apply.disabled=false;previewBtn.disabled=false;err(e);}
        };
      });
  }
  function extendTrialSheet(d){
    if(!d||d.license_id||!d.trial_until||/^9999-/.test(d.trial_until))return toast('التجربة غير متاحة للتمديد من هنا');
    periodSheet(trialState(d)==='expired'?'إعادة تفعيل التجربة المجانية':'تمديد التجربة المجانية',d.trial_until,async function(days,next){
      if(demo){d.trial_until=next;return;}
      var row=await q(sb.from('devices').update({trial_until:next}).eq('id',d.id).eq('trial_until',d.trial_until).is('license_id',null).select('id,trial_until').single());
      if(!row||row.id!==d.id)throw Error('تعذّر حفظ التجديد على الجهاز المحدد. حدّث بياناته وحاول مرة أخرى.');
      d.trial_until=row.trial_until;
    });
  }
  function extendLicenseSheet(l){
    if(!l||l.plan==='lifetime'||l.status==='revoked'||!l.expires_at)return toast('الاشتراك غير متاح للتمديد من هنا');
    periodSheet('تمديد اشتراك '+(l.customer_name||l.code||'العميل'),l.expires_at,async function(days){
      if(demo){l.expires_at=new Date(Math.max(Date.now(),Date.parse(l.expires_at))+days*86400000).toISOString();return;}
      await q(sb.rpc('admin_extend',{p_license:l.id,p_days:days}));
    });
  }
  function deviceList(title,devices) {
    sheet('<h3>'+esc(title)+'</h3><div class="list">'+(devices.length?devices.map(function(d,i){
      return '<button class="item" data-device="'+i+'"><b>'+esc(devName(d))+'</b><div class="mut">'+
        esc(platformName(d.platform))+' · '+esc(deviceStatus(d))+' · '+esc(installSourceName(d.install_source))+
        ' · مشاهدة '+duration(d.watch_minutes)+'</div></button>';
    }).join(''):'<p>مفيش أجهزة متاحة.</p>')+'</div><button class="btn" data-close>إغلاق</button>',function(w,close){
      $$('[data-device]',w).forEach(function(b){b.onclick=function(){detailDevice(devices[+b.dataset.device]);};});
    });
  }
  function vTrials(v) {
    var devices=S.dev.filter(function(d){return trialState(d)!=='none';});
    var active=devices.filter(function(d){return trialState(d)==='active';});
    var expired=devices.filter(function(d){return trialState(d)==='expired';});
    var sorted=devices.slice().sort(function(a,b){
      var aa=trialState(a)==='active'?0:1,bb=trialState(b)==='active'?0:1;
      return aa-bb||(new Date(a.trial_until)-new Date(b.trial_until));
    });
    v.innerHTML='<div class="stats"><div class="stat"><div class="v">'+active.length+'</div><div class="k">تجارب سارية</div></div><div class="stat"><div class="v">'+expired.length+'</div><div class="k">تجارب منتهية</div></div><div class="stat"><div class="v">'+devices.filter(function(d){return d.platform==='android';}).length+'</div><div class="k">أجهزة Android · ومنها Mirror</div></div></div>'+
      '<h2>الاشتراكات المجانية حسب المنصة</h2><div class="list">'+(sorted.length?sorted.map(function(d,i){var left=trialDaysLeft(d),activeTrial=trialState(d)==='active';return '<button class="item" data-trial-device="'+i+'"><div class="top"><b>'+esc(devName(d))+'</b>'+deviceBadge(d)+'<span class="mut" style="margin-inline-start:auto">'+esc(platformName(d.platform))+'</span></div><div class="meta"><span>'+esc(installSourceName(d.install_source))+'</span><span>'+ (/^9999-/.test(d.trial_until)?'غير محدودة':activeTrial?'ينتهي '+fmtStamp(d.trial_until)+' · فاضل '+Math.max(0,left)+' يوم':'انتهت '+fmtStamp(d.trial_until))+'</span><span>آخر ظهور '+ago(d.last_seen)+'</span></div></button>';}).join(''):'<div class="card empty">لسه مفيش أجهزة بدأت تجربة مجانية</div>')+'</div>'+
      '<p class="mut">العداد يبدأ عند أول فتح ناجح للتطبيق ومزامنته مع الخدمة. تنزيل لم يُفتح لا يمكن رصده من التطبيق وحده.</p>';
    $$('[data-trial-device]',v).forEach(function(b){b.onclick=function(){detailDevice(sorted[+b.dataset.trialDevice]);};});
  }
  function vOffers(v) {
    var sp=S.set.support||{},cfg=Object.assign({},offerDraft||sp.freeAds||{}),draft=(Array.isArray(cfg.slides)?cfg.slides:[]).map(function(x){return Object.assign({},x);});
    if(!offerDraft) offerBase=canonical(sp.freeAds||{});
    cfg.discover={free:GrintaDiscover.list(cfg,'free').map(c=>c.id),pro:GrintaDiscover.list(cfg,'pro').map(c=>c.id)};
    function discoveryEditor(){
      const box=document.createElement('section');box.className='card settings-card';box.id='discover-editor';
      box.innerHTML='<h3>اكتشف جرينتا · بطاقات البرنامج</h3><p class="mut">تظهر تلقائيًا على الأجهزة الداعمة من 3.2.49 حسب الخدمات المفتوحة. بطاقتا المكتبة والسوق تتطلبان 3.2.53. شيل العلامة لإزالة البطاقة من نسخة واحدة أو من النسختين، ثم احفظ العروض. جمهور الإعلانات المخصصة لا يغيّر البطاقات.</p>';
      const grid=document.createElement('div');grid.className='discover-grid';box.append(grid);
      GrintaDiscover.cards.forEach(c=>{
        const card=document.createElement('div');card.className='discover-item';
        const title=document.createElement('strong'),desc=document.createElement('span'),choices=document.createElement('div');
        title.textContent=c.name;desc.textContent=c.text;choices.className='discover-choices';
        ['free','pro'].forEach(tier=>{
          const label=document.createElement('label'),input=document.createElement('input');
          input.type='checkbox';input.dataset.discover=c.id;input.dataset.tier=tier;
          input.checked=cfg.discover[tier].includes(c.id);
          const name=tier==='free'?'Free':'Pro';
          input.setAttribute('aria-label',c.name+' '+name);
          input.onchange=()=>{cfg.discover[tier]=cfg.discover[tier].filter(id=>id!==c.id);if(input.checked)cfg.discover[tier].push(c.id);dirty();};
          label.append(input,document.createTextNode(name));choices.append(label);
        });
        card.append(GrintaDiscover.art(c.id,'discover-art'),title,desc,choices);grid.append(card);
      });
      const reset=document.createElement('button');reset.className='btn sm';reset.textContent='استعادة كل بطاقات البرنامج';
      reset.onclick=()=>{cfg.discover={free:GrintaDiscover.cards.map(c=>c.id),pro:GrintaDiscover.cards.map(c=>c.id)};dirty();draw();};
      box.append(reset);v.querySelector('.settings-intro').after(box);
    }

    function dirty(){offerDraft=Object.assign({},cfg,{slides:draft});var hint=$('#offer-status',v);if(hint)hint.textContent='تعديلات غير محفوظة';}
    function options(items,value){return items.map(function(x){return '<option value="'+x[0]+'" '+(value===x[0]?'selected':'')+'>'+x[1]+'</option>';}).join('');}
    function draw(){
      v.innerHTML='<div class="settings-intro"><div><h2 style="margin:0">عروض الاشتراك والسلايد شو</h2><p class="mut" style="margin:5px 0 0">حدد مين يشوف الإعلان على الرئيسية. باقات التجديد تفضل منفصلة عن الإعلانات.</p></div><div class="offer-actions"><small id="offer-status" role="status">'+(offerDraft?'تعديلات غير محفوظة':'')+'</small><button class="btn sm" id="offers-save">حفظ العروض</button></div></div>'+
        '<section class="card settings-card"><div class="settings-head"><span class="settings-icon">✦</span><div><h3>السلايد شو الإعلاني</h3><p class="mut">اكتب جملة أو ارفع صورة. الصورة تتعرض داخل مساحتها الطبيعية من غير تمديد.</p></div></div>'+
        '<div class="settings-switches"><label><input type="checkbox" id="offers-enabled" '+(cfg.enabled===false?'':'checked')+'> تشغيل الإعلانات المخصصة</label></div><div class="offer-options"><div><label for="offers-audience">مين يشوف الإعلانات المخصصة؟</label><select id="offers-audience">'+options([['free','النسخ المجانية فقط'],['paid','النسخ المدفوعة فقط'],['all','المجانية والمدفوعة']],cfg.audience||'free')+'</select></div><div><label for="offers-platform">منصة العرض</label><select id="offers-platform">'+options([['all','جميع المنصات'],['tv','كل التلفزيونات'],['samsung','Samsung'],['lg','LG'],['mobile','كل تطبيقات الموبايل'],['android','Android'],['ios','iPhone و iPad'],['web','متصفح الويب']],cfg.platform||'all')+'</select></div><div>'+
        '<label>مدة كل شريحة بالثواني</label><select id="offers-duration">'+[5,8,10,15,20,30].map(function(n){return '<option value="'+n+'" '+(Number(cfg.duration||8)===n?'selected':'')+'>'+n+' ثواني</option>';}).join('')+'</select></div></div>'+
        '<div class="list offer-grid">'+(draft.length?draft.map(function(s,i){return '<div class="item offer-slide" data-offer-slide="'+i+'"><div class="top"><b>الشريحة '+(i+1)+'</b><button class="btn sm bad" data-offer-remove="'+i+'">إزالة</button></div><label>النص أو عنوان الإعلان</label><textarea data-offer-text="'+i+'" maxlength="140" placeholder="مثال: اشترك في باقة الشهر واستمتع بالمشاهدة">'+esc(s.text||'')+'</textarea><label>الصورة (JPG أو PNG أو WebP، حتى 6 ميجابايت)</label><input type="file" accept="image/jpeg,image/png,image/webp,image/avif" data-offer-file="'+i+'">'+(s.image?'<img class="offer-preview" src="'+esc(s.image)+'" alt="معاينة الشريحة">':'<div class="offer-preview empty">اكتب نصًا أو ارفع صورة</div>')+'<div class="offer-extra"><label>فيديو MP4 أو WebM</label><input type="file" accept="video/mp4,video/webm" data-video-file="'+i+'"><small>'+ (s.video?'فيديو مرفوع':'اختياري · حتى 10 ميجابايت')+'</small><button class="btn sm" data-video-remove="'+i+'">إزالة الفيديو</button>'+['facebook','youtube','tiktok','instagram'].map(function(k){var icons={"facebook":"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z","youtube":"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z","tiktok":"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z","instagram":"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"};return '<label class="social-label"><span class="social-icon '+k+'"><svg viewBox="0 0 24 24" width="17" height="17" fill="white"><path d="'+icons[k]+'"></path></svg></span>'+k+'</label><input placeholder="رابط أو اسم المستخدم" data-social="'+k+'" data-slide="'+i+'" value="'+esc((s.social||{})[k]||'')+'">';}).join('')+'</div>'+'</div>';}).join(''):'<div class="card empty">مفيش شرائح مضافة. اكتب إعلانًا أو ارفع صورة من هنا.</div>')+'</div>'+
        '<div class="row" style="margin-top:12px"><button class="btn" id="offers-add" '+(draft.length>=8?'disabled':'')+'>إضافة شريحة</button><span class="mut">لحد ٨ شرائح</span></div><p class="mut">الصور تُرفع إلى تخزين الإعلانات. صاحب اللوحة فقط يقدر يضيفها أو يديرها؛ المستخدمون يشاهدونها من رابطها.</p></section>';
      discoveryEditor();offerTools(v,draft,dirty,draw);
      $$('[data-social]',v).forEach(function(el){el.oninput=function(){var slide=draft[+el.dataset.slide];slide.social=slide.social||{};slide.social[el.dataset.social]=el.value.trim();dirty();};});
      $$('[data-video-remove]',v).forEach(function(el){el.onclick=function(){if(!confirm('إزالة الفيديو من الشريحة؟'))return;var slide=draft[+el.dataset.videoRemove];slide.video='';slide.videoPath='';dirty();draw();};});
      $$('[data-video-file]',v).forEach(function(el){el.onchange=async function(){
       var f=el.files[0],slide=draft[+el.dataset.videoFile];if(!f)return;
       if(!/^video\/(mp4|webm)$/.test(f.type)||f.size>10*1024*1024)return toast('اختار فيديو MP4 أو WebM حتى 10 ميجابايت');
       if(demo)return toast('ارفع الفيديو بعد تسجيل الدخول');
       offerUploads++;$('#offers-save',v).disabled=true;el.disabled=true;
       try{var path='videos/'+Date.now()+'-'+Math.random().toString(36).slice(2)+'.'+(f.type==='video/mp4'?'mp4':'webm');
       var result=await sb.storage.from('grinta-free-ads').upload(path,f,{contentType:f.type,upsert:false});if(result.error)throw result.error;
       slide.video=sb.storage.from('grinta-free-ads').getPublicUrl(path).data.publicUrl;slide.videoPath=path;dirty();toast('الفيديو اترفع. احفظ العروض.');draw();
       }catch(e){toast('تعذر رفع الفيديو: '+(e.message||''));}finally{offerUploads--;el.disabled=false;$('#offers-save',v).disabled=offerUploads>0;}
      };});
      $('#offers-add',v).onclick=function(){if(draft.length>=8)return;draft.push({text:'',image:'',path:''});dirty();draw();};
      ['audience','platform'].forEach(function(k){$('#offers-'+k,v).onchange=function(){cfg[k]=this.value;dirty();};});
      $('#offers-enabled',v).onchange=function(){if(!this.checked&&!confirm('إيقاف إعلانات الصفحة الرئيسية؟')){this.checked=true;return}cfg.enabled=this.checked;dirty();};
      $('#offers-duration',v).onchange=function(){cfg.duration=Number(this.value);dirty();};
      $$('[data-offer-text]',v).forEach(function(el){el.oninput=function(){draft[+el.dataset.offerText].text=el.value;dirty();};});
      $$('[data-offer-remove]',v).forEach(function(b){b.onclick=function(){if(!confirm('إزالة الشريحة من العرض؟'))return;draft.splice(+b.dataset.offerRemove,1);dirty();draw();};});
      $$('[data-offer-file]',v).forEach(function(input){input.onchange=async function(){
        var f=input.files&&input.files[0],i=+input.dataset.offerFile;if(!f)return;
        if(f.size>6*1024*1024)return toast('الصورة أكبر من ٦ ميجابايت');
        if(!/^image\/(jpeg|png|webp|avif)$/.test(f.type))return toast('اختار صورة JPG أو PNG أو WebP');
        if(demo)return toast('رفع الصور متاح بعد تسجيل الدخول للوحة');
        var slide=draft[i];dirty();input.disabled=true;offerUploads++;$('#offers-save',v).disabled=true;
        try{
          var ext=({'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/avif':'avif'})[f.type]||'img';
          var path='slides/'+Date.now()+'-'+Math.random().toString(36).slice(2,9)+'.'+ext;
          var out=await sb.storage.from('grinta-free-ads').upload(path,f,{cacheControl:'3600',upsert:false,contentType:f.type});
          if(out.error)throw out.error;
          var url=sb.storage.from('grinta-free-ads').getPublicUrl(path);
          slide.image=url.data.publicUrl;slide.path=path;dirty();if(S.tab==='offers')draw();toast('الصورة اترفعت. احفظ العروض لتظهر للمستخدمين.');
        }catch(e){toast('تعذر رفع الصورة: '+(e&&e.message||''));input.value='';}finally{offerUploads--;if(input.isConnected)input.disabled=false;var save=$('#offers-save',v);if(save)save.disabled=offerUploads>0;}
      };});
      $('#offers-save',v).onclick=async function(){
        if(offerUploads)return toast('استنى لحد ما رفع الصور يخلص');
        if(!checkCampaigns(v,draft))return toast('راجع الرابط ومدة الإعلان');
        var freeAds={discover:cfg.discover,hidePlans:true,audience:$('#offers-audience',v).value,platform:$('#offers-platform',v).value,enabled:$('#offers-enabled',v).checked,duration:Number($('#offers-duration',v).value),
          slides:draft.map(function(s){return {text:String(s.text||'').trim().slice(0,140),image:s.image||'',path:s.path||'',video:s.video||'',videoPath:s.videoPath||'',link:s.link||'',days:s.days||0,endsAt:s.endsAt||null,autoImage:s.autoImage||'',social:s.social||{}};})
          .filter(function(s){return s.text||s.video||/^https:\/\//i.test(s.image);})};
        if(demo){S.set.support=Object.assign({},sp,{freeAds:freeAds});offerDraft=null;offerBase=null;toast('اتحفظ في العرض المحلي');draw();return;}
        var button=this;button.disabled=true;button.textContent='جارٍ الحفظ…';var fields=$$('input,select,textarea,button:not(#offers-save)',v).filter(function(el){return !el.disabled;});fields.forEach(function(el){el.disabled=true;});
        try{
          await saveSupportPatch({freeAds:freeAds},{freeAds:offerBase});
          offerDraft=null;offerBase=null;toast('تم حفظ العروض وتأكيدها من الخادم');
          await load();
        }catch(e){toast(e.message||'تعذّر حفظ العروض. المسودة ما زالت هنا.');}
        finally{fields.forEach(function(el){el.disabled=false;});button.disabled=false;button.textContent='حفظ العروض';}
      };
    }
    draw();
  }
  const pushTables={feedback:'feedback',license:'licenses',payment:'grinta_revenue'};
  const pushParams=new URL(location.href).searchParams;
  let pendingPush=Object.keys(pushTables).find(k=>pushParams.has(k));
  if(pendingPush)pendingPush={route:pendingPush,ref:pushParams.get(pendingPush)};
  navigator.serviceWorker?.addEventListener('message',e=>{
    const msg=e.data||{};
    if(msg.openFeedback)pendingPush={route:'feedback',ref:msg.openFeedback};
    else if(Object.hasOwn(pushTables,msg.route))pendingPush=msg;
    else return;
    if(lastSync)openPushRecord();
  });
  async function openPushRecord(){
    if(!sb||demo||!pendingPush)return;
    const {route,ref}=pendingPush;
    pendingPush=null;
    const url=new URL(location.href);
    url.searchParams.delete(route);
    history.replaceState(history.state,'',url);
    if(!(route==='feedback'?/^[1-9][0-9]{0,18}$/:/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/).test(ref))return;
    try{
      const row=await q(sb.from(pushTables[route]).select('*').eq('id',ref).maybeSingle());
      if(!row)return toast('السجل لم يعد متاحًا');
      if(route==='feedback')return detailFeedback(row);
      if(route==='license')return detailLicense(row);
      paymentDetails(row);
    }catch(e){toast('تعذر فتح التفاصيل، راجع الاتصال والصلاحيات')}
  }
  function paymentDetails(r){
    const status={pending:'معلّق',paid:r.source==='expense'?'مدفوع':'محصّل',void:'ملغى'}[r.state];
    const source={subscription:'اشتراك',expense:'مصروفات',affiliate:'عمولات',sponsor:'رعاية',adsense:'AdSense',admob:'AdMob'}[r.source];
    const amount=document.querySelector('.moneyOff')?'••••':Number(r.amount).toLocaleString('ar-EG',{minimumFractionDigits:2})+' '+r.currency;
    const license=r.issued_license||r.linked;
    const device=S.dev.find(d=>d.id===r.recipient);
    sheet('<h3>تفاصيل العملية</h3><p>'+esc(source||r.source)+' · '+esc(status||r.state)+'</p><p>'+esc(amount)+'</p>'+
      '<p>المرجع · <bdi>'+esc(r.reference)+'</bdi></p><p>تاريخ القيد · '+esc(r.booked)+'</p>'+
      (r.plan_name?'<p>الباقة · '+esc(r.plan_name)+'</p>':'')+
      (license?'<button class="btn" data-plan>تفاصيل الاشتراك</button>':'')+
      (device?'<button class="btn" data-owner>جهاز العميل</button>':'')+
      '<button class="btn" data-close>إغلاق</button>',w=>{
        w.dataset.payment=r.id;
        if(license)$('[data-plan]',w).onclick=async()=>{try{detailLicense(await q(sb.from('licenses').select('*').eq('id',license).maybeSingle()))}catch(e){err(e)}};
        if(device)$('[data-owner]',w).onclick=()=>detailDevice(device);
      });
  }
  function detailFeedback(f) {
    var d=S.dev.find(function(x){return x.id===f.device_id;});
    const key=f.device_id?'dev:'+f.device_id:'fb:'+f.id;
    sheet('<h3>'+esc(f.contact_name||(d?devName(d):'عميل'))+'</h3><p>'+fmtDate(f.created_at)+'</p>'+
      (f.rating?'<p>التقييم '+esc(f.rating)+' / 5</p>':'')+'<p>'+esc(f.comment||'')+'</p>'+
      '<p>التواصل '+esc(f.contact_phone||'غير مسجل')+'</p><div class="acts">'+
      '<button class="btn pri" data-toggle-read>'+(f.handled?'إرجاع للوارد':'تحديد كمقروءة')+'</button><button class="btn" data-history>سجل المحادثة</button><button class="btn" data-follow>متابعة المحادثة</button><button class="btn" data-resolve>حل المحادثة</button>'+(d?'<button class="btn" data-reply>رد على الجهاز</button>':'')+'<button class="btn" data-close>إغلاق</button></div>',function(w,close){
        CC.caseInfo(w,f,close);$('[data-follow]',w).onclick=()=>setThreadState(key,'working',close);
        $('[data-resolve]',w).onclick=()=>setThreadState(key,'resolved',close);
        $('[data-toggle-read]',w).onclick=()=>changeRead([f],!f.handled,close);
        $('[data-history]',w).onclick=()=>{conversationGroup(f.device_id?'dev:'+f.device_id:'fb:'+f.id)};
        var b=$('[data-reply]',w);if(b)b.onclick=function(){msgSheet(d,null,f.spot_ref?null:f.id);};
      });
  }
  function bindHomeStats(v) {
    $$('[data-stat]',v).forEach(function(b){b.onclick=function(){
      var k=b.dataset.stat, title=$('.k',b).textContent, rows=[], note='';
      if(k==='usage'){deviceList('مدة المشاهدة لكل جهاز'+(S.dev.length>=2000?' · أحدث 2000 جهاز محمّل':'') ,S.dev);return;}
      if(k==='paid') rows=S.lic.filter(function(l){return !l.test_archive_61&&licState(l)==='active';}).map(function(l){
        return {name:l.customer_name||'عميل',sub:l.expires_at?'ينتهي '+fmtDate(l.expires_at):'مدى الحياة',lic:l};});
      if(k==='trials'||k==='trialEnded') rows=S.dev.filter(function(d){return trialState(d)===(k==='trials'?'active':'expired');}).map(function(d){return {name:devName(d),sub:deviceStatus(d)+' · '+platformName(d.platform),dev:d};});
      if(k==='online'||k==='devices'||k==='today') rows=S.dev.filter(function(d){
        return k==='devices'||(k==='online'?online(d):d.last_seen&&Date.now()-new Date(d.last_seen).getTime()<86400000);
      }).map(function(d){var l=licOf(d);return {name:devName(d),sub:(l&&l.expires_at?'ينتهي '+fmtDate(l.expires_at):'')+' · '+ago(d.last_seen),lic:l,dev:d};});
      if(k==='support'||k==='ratings') rows=S.fb.filter(function(f){return k==='support'?(!f.handled&&!!f.comment):!!f.rating;}).map(function(f){
        var d=S.dev.find(function(x){return x.id===f.device_id;});return {name:f.contact_name||(d?devName(d):'عميل'),sub:(f.comment||('تقييم '+f.rating))+' · '+ago(f.created_at),dev:d,lic:d&&licOf(d),fb:f};});
      if(k==='minutesToday'||k==='minutesMonth') {
        note='التفصيل اليومي المتاح مجمّع لكل الأجهزة. الرسم يعرض آخر 14 يوم.';
        var days=(S.stats&&S.stats.daily)||[], limit=k==='minutesToday'?1:30;
        rows=days.filter(function(d){return d.day>=new Date(Date.now()-(limit-1)*86400000).toISOString().slice(0,10);})
          .map(function(d){return {name:d.day,sub:hours(d.minutes)};});
      }
      if((k==='online'||k==='devices'||k==='today')&&S.dev.length>=2000)note='القائمة تشمل أحدث 2000 جهاز محمّل في اللوحة.';
      if(k==='paid'&&S.lic.length>=2000)note='القائمة تشمل أحدث 2000 اشتراك محمّل في اللوحة.';
      if((k==='support'||k==='ratings')&&S.fb.length>=300)note='القائمة تشمل أحدث 300 تقييم ورسالة محمّلة في اللوحة.';
      sheet('<h3>'+esc(title)+'</h3>'+(note?'<p class="mut">'+esc(note)+'</p>':'')+
        '<div class="list">'+(rows.length?rows.map(function(r,i){return '<button class="item" data-row="'+i+'"><b>'+esc(r.name)+'</b><div class="mut">'+esc(r.sub)+'</div></button>';}).join(''):'<p>مفيش تفاصيل متاحة.</p>')+'</div>'+
        '<button class="btn" data-close>إغلاق</button>',function(w,close){
          $$('[data-row]',w).forEach(function(x){x.onclick=function(){var r=rows[+x.dataset.row];
            if(r.fb)detailFeedback(r.fb);
            else if(r.dev)detailDevice(r.dev);
            else if(r.lic)detailLicense(r.lic);
            else if(r.fb){S.tab='support';render();}
          };});
        });
    };});
  }
  function stat(val, k, hl) { return '<div class="stat' + (hl ? ' hl' : '') + '"><div class="v">' + esc(val) + '</div><div class="k">' + esc(k) + '</div></div>'; }

  // ------------------------------------------------------------ codes
  var draft = { plan: 'month', days: 30, feats: {} };
  function vCodes(v) {
    const archived=S.lic.filter(l=>l.test_archive_61).length;
    var list = S.lic.filter(function (l) {
      if(!!l.test_archive_61!==!!S.showTestArchive)return false;
      if(S.licenseFilter&&licState(l)!==S.licenseFilter)return false;
      if (!S.q) return true;
      var t = (l.customer_name || '') + ' ' + (l.customer_phone || '') + ' ' + l.code + ' ' + (l.note || '');
      return t.toLowerCase().indexOf(S.q.toLowerCase().replace(/-/g, '')) >= 0 || t.indexOf(S.q) >= 0;
    });
    v.innerHTML =
      '<div class="card"><div class="row" style="justify-content:space-between"><b style="font-size:17px">كود تفعيل جديد</b></div>' +
      '<div class="grid2"><div><label>اسم العميل</label><input id="c-name"></div><div><label>موبايل العميل (واتساب)</label><input id="c-phone" class="ltr" inputmode="tel" placeholder="01xxxxxxxxx"></div></div>' +
      '<label>المدة</label><div class="seg" id="c-plan">' +
      ['week', 'month', 'year', 'custom', 'lifetime'].map(function (p) { return '<button data-p="' + p + '" class="' + (draft.plan === p ? 'on' : '') + '">' + PLANS[p] + '</button>'; }).join('') + '</div>' +
      '<p class="mut" id="c-plan-price" style="margin:7px 0">السعر المسجل للباقة</p>' +
      '<div id="c-days-wrap" class="' + (draft.plan === 'custom' ? '' : 'hidden') + '"><label>عدد الأيام</label><input id="c-days" type="number" min="1" value="' + draft.days + '" inputmode="numeric"></div>' +
      '<div class="grid2"><div><label>عدد التليفزيونات على الكود</label><input id="c-max" type="number" min="1" value="1" inputmode="numeric"></div><div><label>ملاحظة (مبلغ التحويل مثلاً)</label><input id="c-note"></div></div>' +
      '<details><summary>مراجعة طلب التحويل · سجّل التحصيل في الأرباح أولًا</summary><label>مرجع الطلب من واتساب</label><input class="ltr" id="c-reference" placeholder="GR-XXXXXXXXXXXXXXXX" maxlength="19"><label><input type="checkbox" id="c-received"> راجعت وصول المبلغ في حسابي وطابقته مع الباقة والعميل</label></details>' +
      '<label>العميل يشوف إيه من البرنامج</label><div class="feats">' + featBoxes(effectivePro({features:draft.feats}), 'cf') + '</div>' +
      '<label>عدد الأكواد بنفس الإعدادات (١ إلى ٢٠)</label><input type="number" min="1" max="20" id="c-count" value="1">' +
      '<div class="row"><button class="btn sm" data-days="1">يوم واحد</button><button class="btn sm" data-days="7">أسبوع</button></div>' +
      '<button class="btn pri" id="c-go" style="width:100%;margin-top:14px">طلّع الكود</button>' +
      '<div id="c-out"></div></div>' +
      (archived?'<button type="button" class="btn" id="archive-switch" aria-pressed="'+!!S.showTestArchive+'">'+(S.showTestArchive?'الرجوع للأكواد الجديدة':'أرشيف التجربة ('+archived+')')+'</button>':'')+
      (S.showTestArchive?'<p class="mut">أكواد تجربة محفوظة. الأرشفة لا توقف الأجهزة المرتبطة.</p>':'')+
      '<h2>الأكواد المعروضة (' + list.length + ')</h2><select id="license-filter"><option value="">كل الحالات</option><option value="active">نشط</option><option value="expired">منتهي</option><option value="new">جديد</option><option value="revoked">موقوف</option></select>' +
      '<input class="search" id="c-q" placeholder="دوّر باسم العميل أو الموبايل أو الكود" value="' + esc(S.q) + '">' +
      (list.length ? '<div class="list">' + list.map(licItem).join('') + '</div>' : '<div class="card empty">لسه مفيش أكواد</div>');
    $$('#c-plan button', v).forEach(function (b) {
      b.onclick = function () { draft.plan = b.dataset.p; $$('#c-plan button', v).forEach(function (x) { x.classList.toggle('on', x === b); }); $('#c-days-wrap').classList.toggle('hidden', draft.plan !== 'custom'); updateCodePlanPrice(); };
    });
    updateCodePlanPrice();
    const toggle=$('#archive-switch',v);
    if(toggle)toggle.onclick=()=>{S.showTestArchive=!S.showTestArchive;S.q='';S.licenseFilter='';vCodes(v)};
    $('#license-filter').value=S.licenseFilter||'';$('#license-filter').onchange=function(){S.licenseFilter=this.value;vCodes(v)};
    $('#c-q').oninput = function () { S.q = this.value; var p = this.selectionStart; vCodes(v); var i = $('#c-q'); i.focus(); i.setSelectionRange(p, p); };
    $$('[data-days]',v).forEach(function(b){b.onclick=function(){
      $('#c-plan [data-p="custom"]').click();
      $('#c-days').value=b.dataset.days;
      draft.days=Number(b.dataset.days);
    };});
    $('#c-go').onclick = createCode;
    bindLic(v); spotTools(v,'lic');
  }
  function updateCodePlanPrice(){
    var out=$('#c-plan-price');if(!out)return;
    var sp=(S.set&&S.set.support)||{},p=(sp.plans||[]).find(function(x){return x.type===draft.plan;});
    out.textContent=p?'سعر '+(PLANS[draft.plan]||draft.plan)+': '+(p.price||'0')+' '+(p.currency||'ج.م')+(p.enabled?'':' · الباقة مخفية'):'المدة الخاصة لا ترتبط بسعر محفوظ';
  }
  function effectivePro(l){
    var f=l.features||{},defaults=((S.set.support||{}).tierFeatures||{}).pro||{},result={};
    FEATURES.forEach(function(pair){var k=pair[0];result[k]=f[k]!==false&&(defaults[k]!==false||f['grant_'+k]===true);});
    return result;
  }
  function featBoxes(f, prefix) {
    return FEATURES.map(function (x) {
      return '<label><input type="checkbox" data-f="' + x[0] + '" class="' + prefix + '" ' + (f[x[0]] === false ? '' : 'checked') + '>' + x[1] + '</label>';
    }).join('');
  }
  function readFeats(prefix, root) {
    var f = {}; $$('input.' + prefix, root).forEach(function (i) { f[i.dataset.f]=i.checked; }); return f;
  }
  function newLicenseFeatures(){
    var f=readFeats('cf'),defaults=effectivePro({});
    Object.keys(f).forEach(function(k){
      if(!defaults[k]){
        if(f[k])f['grant_'+k]=true;
        else delete f[k];
      }
    });
    return f;
  }
  var issuing = false;
  async function createCode() {
    if (issuing) return;
    var count = Number($('#c-count').value);
    if (!Number.isInteger(count) || count < 1 || count > 20) return toast('اكتب عدد من 1 إلى 20');
    var ref=$('#c-reference').value.trim().toUpperCase();
    if(ref){
      if(!/^GR-[A-F0-9]{10}(?:[A-F0-9]{6})?$/.test(ref))return toast('راجع مرجع الطلب في رسالة واتساب');
      if(count!==1)return toast('مرجع الطلب لكود واحد');
      if(S.lic.some(function(l){return String(l.note||'').toUpperCase().split(/\s+/)[0]===ref;}))return toast('المرجع ده مسجل من قبل');
      if(!$('#c-received').checked)return toast('راجع وصول التحويل في حسابك أولاً');
      if(!demo){
        let result;issuing=true;try{result=await sb.from('grinta_revenue').select('id,plan_name,amount,currency,issued_license').eq('source','subscription').eq('reference',ref).eq('state','paid').maybeSingle()}catch(e){return toast('تعذر التحقق من التحصيل')}finally{issuing=false}
        if(!$('#c-reference')||$('#c-reference').value.trim().toUpperCase()!==ref)return;
        if(result.error||!result.data)return toast('راجع تسجيل المرجع وتأكيد التحصيل في الأرباح');
        if(result.data.issued_license)return toast('سبق إصدار كود لهذا الطلب');
        if(!confirm('الباقة المدفوعة · '+result.data.plan_name+' · '+result.data.amount+' '+result.data.currency+'\nالباقة المطلوب إصدارها · '+PLANS[draft.plan]+' · هل تتطابقان؟'))return;
      }
    }
    if (count > 1 && !confirm('إصدار ' + count + ' أكواد بنفس الإعدادات؟')) return;
    issuing = true;
    var b = $('#c-go'); b.disabled = true;
    var name = $('#c-name').value.trim(), phone = $('#c-phone').value.trim();
    var days = draft.plan === 'custom' ? Math.max(1, parseInt($('#c-days').value, 10) || 1) : draft.plan === 'week' ? 7 : null;
    if (draft.plan === 'custom') draft.days = days;
    var params = {
      p_plan: draft.plan, p_days: days, p_customer: name || null, p_phone: phone || null,
      p_note: ((ref?ref+' ':'')+$('#c-note').value.trim()).trim() || null, p_features: newLicenseFeatures(), p_max_devices: parseInt($('#c-max').value, 10) || 1
    };
    if(demo){
      for(var i=0;i<count;i++)S.lic.unshift({id:'demo-'+Date.now()+'-'+i,code:'DEMO-'+(S.lic.length+i+1),
        customer_name:name||'عميل تجريبي',customer_phone:phone,plan:draft.plan,days:days,status:'new',
        note:params.p_note,max_devices:params.p_max_devices,features:params.p_features,created_at:new Date().toISOString()});
      issuing=false;render();toast('تم إنشاء '+count+' أكواد للعرض المحلي فقط');return;
    }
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
      if(completed){S.showTestArchive=false;S.q='';S.licenseFilter=''}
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
      'ده كود تفعيل برنامج Grinta Pro Player\n' + fmtCode(l.code) + '\n' +
      'المدة: ' + planText(l) + '، وبتبدأ من أول ما تدخل الكود.\n' +
      'خطوات تثبيت البرنامج على تليفزيون سامسونج:\n' + installUrl() + '\n' +
      'لو احتجت أي حاجة كلّمني.';
  }
  function waLink(l) { return 'https://wa.me/' + waPhone(l.customer_phone) + '?text=' + encodeURIComponent(customerMsg(l)); }
  function licItem(l) {
    var devs = S.dev.filter(function (d) { return d.license_id === l.id; });
    var on = devs.some(online);
    var available=effectivePro(l),feats = FEATURES.filter(function (f) { return !available[f[0]]; }).map(function (f) { return f[1]; });
    return '<div class="item" data-lic="' + l.id + '"><div class="top">' +
      (on ? '<span class="dot on" title="أونلاين"></span>' : '') +
      '<span class="name">' + esc(l.customer_name || 'بدون اسم') + '</span>' + licBadge(l) +
      '<span class="code" dir="ltr" style="font-size:15px;margin-inline-start:auto;user-select:all">' + esc(fmtCode(l.code)) + '</span></div>' +
      '<div class="meta"><span>' + planText(l) + '</span>' +
      (l.customer_phone ? '<span class="ltr">' + esc(l.customer_phone) + '</span>' : '') +
      (l.activated_at ? '<span>اتفعّل ' + fmtDate(l.activated_at) + '</span>' : '') +
      (l.expires_at ? '<span>ينتهي ' + fmtDate(l.expires_at) + '</span>' : '') +
      '<span>تليفزيونات: ' + devs.length + ' من ' + l.max_devices + '</span>' +
      '<span>المتاح ('+(FEATURES.length-feats.length)+') · '+esc(FEATURES.filter(x=>available[x[0]]).map(x=>x[1]).join('، '))+'</span>'+
      (feats.length ? '<span>مخفي: ' + esc(feats.join('، ')) + '</span>' : '') +
      (l.note ? '<span>' + esc(l.note) + '</span>' : '') + '</div>' +
      '<div class="acts">' +
      (l.plan !== 'lifetime' ? '<button class="btn sm ok" data-ext="30">+ شهر</button><button class="btn sm ok" data-ext="365">+ سنة</button><button class="btn sm" data-ext="?">+ أيام</button>' : '') +
      (devs.length&&l.expires_at?'<button class="btn sm" data-renew>تذكير أو عرض خاص</button>':'')+
      '<button class="btn sm" data-feat>الاسم والخدمات</button>' +
      '<button class="btn sm" data-copycode="' + l.id + '">نسخ الكود</button>' +
      '<button class="btn sm" data-copymsg="' + l.id + '">رسالة للعميل</button>' +
      (l.customer_phone ? '<a class="btn sm wa" target="_blank" rel="noopener" href="' + waLink(l) + '">واتساب</a>' : '') +
      (devs.length ? '<button class="btn sm" data-unbind>فك التليفزيون</button>' : '') +
      (l.status === 'revoked' ? '<button class="btn sm ok" data-on>رجّعه</button>' : '<button class="btn sm bad" data-off>إيقاف</button>') +
      '<button class="btn sm bad" data-del>مسح</button>' +
      '</div></div>';
  }
  function bindLic(root) {
    $$('[data-copy]', root).forEach(function (b) { b.onclick = function () { copy(b.dataset.copy); }; });
    $$('[data-copycode]', root).forEach(function (b) { b.onclick = function () { var l = S.lic.find(function (x) { return String(x.id) === b.dataset.copycode; }); if (l) copy(fmtCode(l.code)); }; });
    $$('[data-copymsg]', root).forEach(function (b) { b.onclick = function () { var l = S.lic.find(function (x) { return String(x.id) === b.dataset.copymsg; }); if (l) copy(customerMsg(l)); }; });
    $$('[data-lic]', root).forEach(function (it) {
      var l=S.lic.find(x=>String(x.id)===it.dataset.lic);if(!l)return;var id=l.id;
      $$('[data-ext]', it).forEach(function (b) {
        b.onclick = function () {
          var n = b.dataset.ext === '?' ? parseInt(prompt('كام يوم تزوّد؟', '7'), 10) : +b.dataset.ext;
          if (!n || n < 1) return;
          q(sb.rpc('admin_extend', { p_license: id, p_days: n })).then(function () { toast('اتزوّد ' + n + ' يوم'); load(); }).catch(err);
        };
      });
      var renew=$('[data-renew]',it);if(renew)renew.onclick=()=>renewal(l);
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
      var del = $('[data-del]', it); if (del) del.onclick = async function () {
        if (!confirm('تمسح الكود ده خالص؟ التليفزيون اللي عليه هيقفل.')) return;
        if(demo){S.lic=S.lic.filter(x=>x.id!==id);S.dev.forEach(d=>{if(d.license_id===id)d.license_id=null;});render();return;}
        try{if(!await recentFactor7())return}catch{return toast('تعذّر تأكيد الهوية')}
        q(sb.from('licenses').delete().eq('id', id)).then(load).catch(err);
      };
    });
  }
  async function targeted(l,title,text){
    var rows=demo?S.dev.filter(d=>d.license_id===l.id):await q(sb.from('devices').select('id').eq('license_id',l.id));
    var msgs=rows.filter(d=>d.id).map(d=>({device_id:d.id,title:title,body:text}));
    if(!msgs.length)return 0;
    if(demo)msgs.forEach(m=>S.msg.unshift(Object.assign({id:Date.now()+Math.random(),created_at:new Date().toISOString()},m)));
    else await q(sb.from('messages').insert(msgs));
    return msgs.length;
  }
  function renewal(l){
    sheet('<h3>عرض خاص · '+esc(l.customer_name||l.code)+'</h3><p>يرسل للأجهزة المرتبطة بهذا الاشتراك فقط</p><select id="renew-type"><option>تذكير بالتجديد</option><option>ترقية الباقة</option><option>خصم خاص</option></select><textarea id="renew-body" maxlength="500"></textarea><button class="btn pri" id="renew-send">إرسال</button><button class="btn" data-close>إلغاء</button>',function(root,close){
      var body=$('#renew-body',root),type=$('#renew-type',root),send=$('#renew-send',root);
      type.onchange=function(){body.value=type.selectedIndex===0?'اشتراكك ينتهي '+fmtDate(l.expires_at)+'، تواصل مع الدعم للتجديد.':type.selectedIndex===1?'متاح لك ترقية الباقة. تواصل مع الدعم للتفاصيل.':'';body.placeholder='اكتب نسبة الخصم والمدة والسعر بعد الخصم';};
      type.onchange();
      send.onclick=async function(){
        if(!body.value.trim())return toast('اكتب تفاصيل العرض');
        send.disabled=true;
        try{var n=await targeted(l,type.value,body.value.trim());close();toast(n?'تم تسجيل الرسالة لعدد '+n+' جهاز':'لا توجد أجهزة مرتبطة');load();}
        catch(e){err(e);send.disabled=false;}
      };
    });
  }
  function featSheet(l) {
    sheet('<h3>خدمات '+esc(l.customer_name||l.code)+'</h3><label>اسم العميل</label><input id="client-name" value="'+esc(l.customer_name||'')+'"><div class="feats">'+featBoxes(effectivePro(l),'ef')+'</div><p id="ef-summary"></p><div class="row"><button class="btn pri" id="ef-save">حفظ وإشعار العميل بالخدمات الجديدة</button><button class="btn" data-close>إلغاء</button></div>',function(root,close){
      function describe(){var f=readFeats('ef',root),a=FEATURES.filter(x=>f[x[0]]);$('#ef-summary',root).textContent='الخدمات المفتوحة ('+a.length+') · '+a.map(x=>x[1]).join('، ');}
      root.onchange=describe;describe();
      async function save(send){
        var f=Object.assign({},l.features||{},readFeats('ef',root)),added=FEATURES.filter(x=>f[x[0]]&&!effectivePro(l)[x[0]]).map(x=>x[1]);
        var before=effectivePro(l);
        FEATURES.forEach(function(pair){
          var k=pair[0];
          if(f[k]===before[k]){if((l.features||{})[k]===undefined)delete f[k];else f[k]=l.features[k];}
          else if(f[k])f['grant_'+k]=true;
          else delete f['grant_'+k];
        });
        var update={features:f,customer_name:$('#client-name',root).value.trim()||null},saved=false;
        $$('.btn',root).forEach(b=>b.disabled=true);
        try{
          if(!demo)await q(sb.from('licenses').update(update).eq('id',l.id).select('id').single());
          saved=true;Object.assign(l,update);
          var n=send&&added.length?await targeted(l,'خدمات جديدة','تم فتح '+added.join('، ')+' على اشتراكك.'):0;
          close();toast(n?'تم الحفظ وتسجيل الإشعار على '+n+' جهاز':send&&added.length?'تم الحفظ ولا توجد أجهزة مرتبطة':'تم الحفظ');load();
        }catch(e){if(saved){close();toast('تم الحفظ لكن تعذر إرسال الإشعار');load();}else err(e);}
        finally{$$('.btn',root).forEach(b=>b.disabled=false);}
      }
      $('#ef-save',root).onclick=()=>save(true);
    });
  }
  // ------------------------------------------------------------ tvs
  var deviceFilter = 'all', devicePlatformFilter='all';
  var spotSelection={lic:new Set(),dev:new Set()};
  function spotTools(root,type){
    var codes=type==='lic', rows=$$('[data-'+type+']',root), chosen=spotSelection[type];
    var search=$(codes?'#c-q':'#t-q',root);
    if(!search)return;
    var bar=document.createElement('div');bar.className='row card spot-bar';
    bar.innerHTML='<button class="btn sm" data-all>تحديد الظاهر</button><button class="btn sm" data-subset>'+(codes?'تحديد المنتهي':'تحديد المتصلين')+'</button><button class="btn sm" data-clear>إلغاء التحديد</button><button class="btn pri" data-bulk></button>'+(codes?'<button class="btn bad sm" data-delete>حذف المحدد</button>':'<small>الأخضر يعني اتصال خلال آخر ٣ دقائق</small>');
    search.after(bar);
    var ids=rows.map(el=>el.dataset[type]);
    chosen.forEach(id=>{if(!ids.includes(id))chosen.delete(id)});
    function draw(){
      rows.forEach(el=>{var on=chosen.has(el.dataset[type]);$('[data-mark]',el).checked=on;el.style.outline=on?'2px solid #58dbc4':''});
      $('[data-bulk]',bar).textContent='إرسال إعلان ('+chosen.size+')';
      $$('[data-delete],[data-clear],[data-bulk]',bar).forEach(b=>b.disabled=!chosen.size);
    }
    rows.forEach(el=>{
      var id=el.dataset[type],mark=document.createElement('input');mark.type='checkbox';mark.dataset.mark='';mark.setAttribute('aria-label','تحديد '+$('.name',el)?.textContent);
      mark.style.cssText='width:21px;height:21px;accent-color:#42bea7;flex:none';
      mark.onchange=()=>{if(mark.checked)chosen.add(id);else chosen.delete(id);draw()};
      $('.top',el).prepend(mark);
      var send=document.createElement('button');send.className='btn sm pri';send.textContent='إرسال إعلان';send.onclick=()=>composeSpot([id],codes);
      $('.acts',el).prepend(send);
      var dot=$('.dot',el);if(dot)dot.style.cssText='display:inline-block;width:11px;height:11px;border-radius:50%;background:'+(dot.classList.contains('on')?'#40e696;box-shadow:0 0 10px #40e69688':'#788297');
    });
    $('[data-all]',bar).onclick=()=>{ids.forEach(id=>chosen.add(id));draw()};
    $('[data-clear]',bar).onclick=()=>{chosen.clear();draw()};
    $('[data-subset]',bar).onclick=()=>{
      chosen.clear();(codes?S.lic:S.dev).filter(x=>codes?licState(x)==='expired':online(x)).forEach(x=>{if(ids.includes(String(x.id)))chosen.add(String(x.id))});draw();
    };
    $('[data-bulk]',bar).onclick=()=>composeSpot(Array.from(chosen),codes);
    if(codes)$('[data-delete]',bar).onclick=async function(){
      if(demo)return toast('المعاينة فقط');
      var batch=Array.from(chosen),active=S.lic.filter(x=>batch.includes(String(x.id))&&licState(x)==='active').length;
      if(!batch.length||!confirm('حذف نهائي لـ '+batch.length+' كود، منها '+active+' نشط؟ هتفقد الأجهزة المرتبطة التفعيل.'))return;
      this.disabled=true;
      var count=0;
      try{
        if(!await recentFactor7())return;
        for(var i=0;i<batch.length;i+=50){
          var deleted=await q(sb.from('licenses').delete().in('id',batch.slice(i,i+50)).select('id'));
          deleted.forEach(x=>chosen.delete(String(x.id)));count+=deleted.length;
        }
      }catch(e){err(e)}finally{this.disabled=false;toast('تم حذف '+count+' من '+batch.length);load()}
    };
    draw();
  }

  function sendByID(){
    sheet('<h3>إرسال لأرقام أجهزة</h3><label>أرقام الأجهزة الظاهرة في اللوحة، افصل بينها بمسافة<input id="deviceKeys" dir="ltr" autocomplete="off"></label><p role="status"></p><button class="btn pri" id="reviewTargets">مراجعة الأجهزة</button> <button class="btn" data-close>إلغاء</button>',(w,close)=>{
      $('#reviewTargets',w).onclick=()=>{
       const keys=[...new Set($('#deviceKeys',w).value.trim().toUpperCase().split(/[،,\s]+/))],ids=[];
       for(const code of keys){const matches=S.dev.filter(d=>shortId(d.id)===code);if(matches.length!==1){$('[role=status]',w).textContent='راجع رقم الجهاز · '+code;return}ids.push(matches[0].id)}
       close();composeSpot(ids,false,true)
      }
    })
  }
  function composeSpot(ids,codes,individual){
    var devices=S.dev.filter(d=>ids.includes(String(codes?d.license_id:d.id))&&(!codes||d.license_id!=null));
    if(!devices.length)return toast('مفيش أجهزة مرتبطة بالأكواد المحددة');
    var missing=codes?ids.filter(id=>!devices.some(d=>String(d.license_id)===id)).length:0;
    sheet(`<h3>إرسال إعلان</h3><form class="spot-form">
      <p data-count></p><label><input type="checkbox" name="onlineOnly" style="width:auto"> المتصلون فقط</label>
      <div class="grid2">
      <label>المنصة<select name="platform"><option value="">كل المنصات</option></select></label>
      <label>الاشتراك<select name="tier"><option value="">الكل</option><option value="paid">مدفوع نشط</option><option value="trial">تجربة نشطة</option><option value="expired">منتهي</option></select></label>
      <label>رمز الدولة · اختياري<input name="country" maxlength="2" pattern="[A-Za-z]{2}" placeholder="EG"></label>
      <label>حد الظهور لكل عميل<input type="number" min="1" max="5" value="1" required name="cap"></label>
      <label>نموذج المعاينة<select name="shape"><option value="16/9">تلفزيون</option><option value="9/16">موبايل</option><option value="16/10">ويب</option></select></label>
      <label>موعد الانتهاء الاختياري<input type="datetime-local" name="end"></label></div>
      <small>نختار أحدث جهاز مطابق لكل هاتف عميل، أو لكل اشتراك عند غياب الهاتف، ولكل جهاز تجريبي. الدولة تُفحص عند الاتصال. لن يظهر إعلان مقيّد بدولة لو تعذّر تحديدها.</small>
      <label>تقسيم الجمهور<select name="experiment"><option value="">الجمهور الكامل</option><option value="A">A · المجموعة الأولى</option><option value="B">B · المجموعة الثانية</option></select></label><small>للمقارنة أنشئ حملتين بنفس الفلاتر واختر مجموعة مختلفة لكل واحدة. التوزيع ثابت حسب هوية العميل.</small><label>نص الإعلان<textarea name="caption" maxlength="240" rows="2" placeholder="اكتب رسالة قصيرة"></textarea></label>
      <label>نوع التفاعل<select name="response"><option value="all">طلب اشتراك أو دعم أو تقييم</option><option value="subscribe">طلب الاشتراك في العرض</option><option value="rate">تقييم البرنامج وتعليق</option><option value="support">رسالة للدعم</option><option value="interest">تسجيل اهتمام</option></select></label>
      <label>رابط العرض أو الفيديو · اختياري<input name="dest" type="url" dir="ltr" maxlength="512" placeholder="https://"></label>
      <small>التلفزيون يعرض رمز للمسح. طلب الاشتراك يصلك في الدعم للمراجعة. الإغلاق متاح دائمًا.</small>
      <label>صورة حتى ٦ ميجا أو فيديو صامت حتى ١٠ ميجا<input name="file" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"></label>
      <small>الملف المرفوع متاح برابط عام. استخدم مواد إعلانية فقط.</small>
      <div class="grid2"><label>مكان الظهور<select name="pos"><option value="bl">أسفل اليسار</option><option value="br">أسفل اليمين</option><option value="tl">أعلى اليسار</option><option value="tr">أعلى اليمين</option><option value="center">المنتصف</option></select></label>
      <label>مدة العرض بالثواني<input name="seconds" type="number" min="5" max="120" value="15" required></label></div>
      <div data-preview style="position:relative;aspect-ratio:16/9;background:linear-gradient(135deg,#284357,#101724);border-radius:14px;overflow:hidden"><div style="position:absolute;width:44%;max-height:94%;overflow:hidden;background:#081523ef;border-radius:8px;padding:6px;color:white;font-size:12px;overflow-wrap:anywhere"><span></span><div style="white-space:pre-wrap"></div></div></div>
      <div class="grid2"><label>التوقيت<select name="when"><option value="now">إظهار الآن</option><option value="later">جدولة</option></select></label>
      <label>مهلة الوصول<select name="ttl"><option value="10">١٠ دقائق</option><option value="60">ساعة</option><option value="1440">يوم</option><option value="10080">أسبوع</option></select></label></div>
      <input type="datetime-local" name="date" disabled hidden>
      <small>بتوقيت جهازك. يتوزع الحد على فترات متساوية، مرة في كل فترة عند المزامنة، عادة خلال دقيقة للجهاز المتصل. استخدم MP4 للتوافق مع التلفزيون.</small>
      <p role="status"></p><div class="row"><button class="btn pri" type="submit">إظهار الآن</button><button class="btn" type="button" data-close>إلغاء</button></div></form>`,function(w,close){
      if(individual){$('form small',w).textContent='يصل لكل جهاز محدد يطابق الفلاتر.';const hint=document.createElement('p');hint.textContent='الأجهزة المحددة فقط · '+devices.map(d=>platformName(d.platform)+' '+shortId(d.id)).join(' / ');$('form',w).prepend(hint)}
      var form=$('form',w),f=form.elements,preview=$('[data-preview]>div',w),status=$('[role=status]',w),send=$('[type=submit]',w),url='',busy=false;
      var observer=new MutationObserver(()=>{if(!w.isConnected){URL.revokeObjectURL(url);observer.disconnect()}});
      observer.observe(document.body,{childList:true});
      for(let platform of new Set(devices.map(d=>d.platform).filter(Boolean)))f.platform.add(new Option(platformName(platform)==='غير محدد'?platform:platformName(platform),platform));
      function targets(){
        const seen=new Set();
        return devices.filter(d=>{
          if(f.onlineOnly.checked&&!online(d)||f.platform.value&&d.platform!==f.platform.value)return false;
          const l=licOf(d),st=l?licState(l):trialState(d);
          if(f.tier.value&&f.tier.value!==(st==='active'?(l?'paid':'trial'):st))return false;
          const key=(l?.customer_phone||'').replace(/\D/g,'')||d.license_id||d.id;
          if(f.experiment.value){const bucket=Array.from(String(key)).reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619),2166136261)>>>0;if(f.experiment.value!==(bucket%2?'A':'B'))return false}
          if(!individual&&seen.has(key))return false;seen.add(key);return true
        })
      }
      function update(){
        Object.assign(preview.parentElement.style,{aspectRatio:f.shape.value,maxWidth:f.shape.value==='9/16'?'220px':'100%',margin:'12px auto'});
        preview.style.width=f.shape.value==='9/16'?'78%':'44%';
        f.ttl.disabled=!!f.end.value;
        var ds=targets(),later=f.when.value==='later',p=f.pos.value;
        $('[data-count]',w).textContent=(devices.length===1?devName(devices[0])+' · ':'')+ds.length+' جهاز · '+ds.filter(online).length+' متصل'+(missing?' · '+missing+' كود بدون جهاز':'');
        f.date.hidden=f.date.disabled=!later;f.date.required=later;send.textContent=later?'جدولة الإعلان':'إظهار الآن';send.disabled=busy||!ds.length;
        Object.assign(preview.style,{top:p==='center'?'50%':p[0]==='t'?'4%':'auto',bottom:p[0]==='b'?'4%':'auto',left:p==='center'?'50%':p[1]==='l'?'4%':'auto',right:p[1]==='r'?'4%':'auto',transform:p==='center'?'translate(-50%,-50%)':''});
        preview.lastElementChild.textContent=f.caption.value||(!f.file.files.length?'معاينة الإعلان':'');
      }
      form.oninput=update;update();
      if(individual){
        const row=document.createElement('div');row.className='row';
        for(const [name,src] of [['تجربة صورة','icon-192.png'],['تجربة فيديو','sample-spot.mp4']]){
          const b=document.createElement('button');b.type='button';b.className='btn sm';b.textContent=name;
          b.onclick=async()=>{b.disabled=true;try{
           const res=await fetch(src);if(!res.ok)throw Error();const blob=await res.blob(),dt=new DataTransfer();
           dt.items.add(new File([blob],src,{type:src.endsWith('png')?'image/png':'video/mp4'}));f.file.files=dt.files;f.file.onchange();
           f.caption.value='GRINTA QA · '+name;f.response.value='all';f.seconds.value='90';update()
          }catch{status.textContent='تعذر تجهيز العينة'}finally{b.disabled=false}};
          row.append(b)
        }
        f.file.closest('label').after(row)
      }
      f.file.onchange=()=>{
        URL.revokeObjectURL(url);preview.firstElementChild.replaceChildren();var file=f.file.files[0];if(!file)return update();
        var video=file.type.startsWith('video/');
        if(!/^(video\/(mp4|webm)|image\/(jpeg|png|webp))$/.test(file.type)||file.size>(video?10:6)*1048576){f.file.value='';update();return toast('راجع نوع الملف وحجمه')}
        var el=document.createElement(video?'video':'img');el.style.cssText='display:block;width:100%;max-height:100px;object-fit:contain';el.muted=el.autoplay=el.loop=el.playsInline=true;el.src=url=URL.createObjectURL(file);preview.firstElementChild.append(el);update();
      };
      form.onsubmit=async e=>{
        e.preventDefault();if(busy||demo)return toast('المعاينة فقط');
        var ds=targets(),file=f.file.files[0],caption=f.caption.value.trim(),start=f.when.value==='later'?Date.parse(f.date.value):null;
        let dest=f.dest.value.trim();
        if(dest){try{const u=new URL(dest);if(u.protocol!=='https:'||u.username||u.password||u.href.length>512)throw Error();dest=u.href}catch{return status.textContent='اكتب رابط https صالح من غير بيانات دخول، بحد أقصى 512 حرف'}if(!caption)caption='عرض · '+new URL(dest).hostname.slice(0,150)}
        if(individual&&ds.length!==ids.length&&!confirm('الفلاتر استبعدت بعض الأجهزة. الإرسال للمطابق فقط؟'))return;if(!ds.length||(!file&&!caption))return status.textContent='اختار جهاز وأضف نص أو ملف';
        if(start!==null&&!(start>Date.now()))return status.textContent='اختار وقت في المستقبل';
        var row={targets:{},caption,kind:file?file.type.split('/')[0]:'text',seconds:+f.seconds.value,pos:f.pos.value},ttl=+f.ttl.value;
        const cap=+f.cap.value,finish=f.end.value?Date.parse(f.end.value):null;
        if(finish&&((finish-(start||Date.now()))<cap*90000||finish-(start||Date.now())>8*86400000))return status.textContent='المدة من ٩٠ ثانية لكل ظهور حتى ٨ أيام';
        row.response_mode=f.response.value;row.action_url=dest||null;row.tier=f.tier.value||null;row.campaign=crypto.randomUUID();row.country=f.country.value.toUpperCase()||null;
        ds.forEach(d=>row.targets[d.id]=d.license_id|| (f.tier.value?'-':'*'));
        busy=true;w.onclick=null;Array.from(f).forEach(x=>x.disabled=true);status.textContent=file?'جاري رفع الملف…':'جاري تسجيل الإعلان…';
        try{
          if(file){
            var bucket=sb.storage.from('grinta-free-ads'),path=row.kind+'s/'+Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')+'.'+file.type.split('/')[1];
            await q(bucket.upload(path,file,{contentType:file.type,upsert:false}));row.media=bucket.getPublicUrl(path).data.publicUrl;
          }
          status.textContent='جاري تأكيد الحفظ من الخادم…';const begin=start||Date.now(),end=finish||begin+ttl*60000,span=(end-begin)/cap;
          if(span<90000)throw Error();
          const slots=Array.from({length:cap},(_,i)=>({...row,starts_at:new Date(begin+i*span).toISOString(),ends_at:new Date(begin+(i+1)*span).toISOString()}));
          const inserted=await q(sb.from('screen_spots').insert(slots).select('id'));if(inserted.length!==slots.length)throw Error('incomplete');
          close();sheet('<h3>تم حفظ الإعلان · '+ds.length+' جهاز</h3><p data-track></p><p>الجهاز المتصل يستلمه عند المزامنة. تقدر تتابعه من سجل الإعلانات، وتشوف الردود في الدعم الفني.</p><button class="btn pri" data-close>إغلاق</button>',function(win){watchSpots(win,[{campaign:row.campaign,starts_at:slots[0].starts_at,ends_at:slots[cap-1].ends_at,out:$('[data-track]',win)}])});
        }catch(error){busy=false;Array.from(f).forEach(x=>x.disabled=false);update();status.textContent='تعذّر إرسال الإعلان. '+(!navigator.onLine?'راجع الإنترنت.':({'42501':'راجع صلاحية الإدارة.','23514':'راجع الملف ومواعيد العرض.','413':'الملف أكبر من المسموح.','PGRST204':'الخدمة تحتاج تحديثًا.'}[error.code]||'راجع سجل الحملات قبل المحاولة مرة أخرى.'))}
      };
    });
  }

  function watchSpots(host,rows){
    var live=[],diff=0,next=0,err=false,fetching=false;
    const when=ms=>{var s=Math.max(0,Math.ceil(ms/1000));return (s>=3600?Math.floor(s/3600)+' س ':'')+(s>=60?Math.floor(s%3600/60)+' د ':'')+s%60+' ث'};
    async function tick(){
      if(!host.isConnected||host.closest('details:not([open])'))return;
      var now=Date.now()+diff,ids=rows.filter(x=>!x.cancelled&&Date.parse(x.ends_at)>now).map(x=>x.campaign).slice(0,50);
      if(!document.hidden&&ids.length&&Date.now()>next&&!fetching){
        fetching=true;
        try{live=await q(sb.rpc('grinta_live_spots',{p_campaigns:ids}));if(live.length)diff=Date.parse(live[0].server_time)-Date.now();err=false}
        catch(e){err=true;live=[]}finally{fetching=false}
        next=Date.now()+(rows.length===1?2500:6000)
      }
      now=Date.now()+diff;
      rows.forEach(x=>{
        var a=live.filter(y=>y.campaign_id===x.campaign),current=a.filter(y=>Date.parse(y.until_at)>now),seen=a.filter(y=>y.seen_at);
        var start=Date.parse(x.starts_at),end=Date.parse(x.ends_at),later=Math.min(...a.map(y=>Date.parse(y.next_at)).filter(t=>t>now));
        x.out.textContent=x.cancelled?'ملغي':end<=now?'انتهى':start>now?'متبقي للموعد '+when(start-now):!ids.includes(x.campaign)?'حدّث السجل لمراجعة الإجماليات':err?'تعذّر تحديث حالة الأجهزة':current.length?'ظاهر الآن · '+current.length+' جهاز · متبقي حتى '+when(Math.max(...current.map(y=>Date.parse(y.until_at)))-now):seen.length?'أكّد الظهور '+seen.length+' جهاز'+(later<Infinity?' · الموعد التالي بعد '+when(later-now):''):'في انتظار تأكيد الجهاز · متبقي للإرسال '+when(end-now);
      });
      if(ids.length)setTimeout(tick,1000)
    }tick()
  }
  function spotLog(root){
    if(demo)return;
    var panel=document.createElement('details');panel.className='card';
    panel.innerHTML='<summary style="cursor:pointer">سجل الإعلانات ومرات الظهور</summary><div></div>';
    root.prepend(panel);
    panel.ontoggle=async function(){
      if(!panel.open)return;
      var body=$('div',panel);body.textContent='تحميل…';
      try{
        var data=await q(sb.rpc('campaign_stats'));if(!panel.open)return;
        body.replaceChildren();
        var refresh=document.createElement('button');refresh.className='btn sm';refresh.textContent='تحديث السجل';refresh.onclick=()=>panel.ontoggle();
        body.textContent=data.length?'':'مفيش إعلانات حتى الآن';
        body.append(refresh);
        data.forEach(x=>{
          var item=document.createElement('div'),expired=Date.parse(x.ends_at)<=Date.now();
          item.className='item';
          var state=x.cancelled?'ملغي':expired?'انتهى':Date.parse(x.starts_at)>Date.now()?'مجدول':'فترة الإرسال';
          var ctr=x.impressions?(100*x.clicks/x.impressions).toFixed(2)+'%':'—';
          item.textContent=(x.caption||'وسائط')+' · '+state+' · '+new Date(x.starts_at).toLocaleString('ar-EG')+' · ظهور '+x.impressions+' · أجهزة '+x.reach+' · نقرات '+x.clicks+' · CTR '+ctr;
          const report=document.createElement('button');report.className='btn sm';report.textContent='تقرير المعلن CSV';
          report.onclick=()=>download('GRINTA-'+x.campaign+'.csv','﻿الحملة,البداية UTC,النهاية UTC,الحالة,الظهور,الأجهزة,ضغطات مهتم,CTR\r\n'+[x.campaign,x.starts_at,x.ends_at,state,x.impressions,x.reach,x.clicks,ctr].join(','),'text/csv;charset=utf-8');
          item.append(report);
          if(!expired&&!x.cancelled){
            var cancel=document.createElement('button');cancel.className='btn sm bad';cancel.textContent='إيقاف الإرسال';
            cancel.onclick=async()=>{if(!confirm('إيقاف الإعلان مع المزامنة التالية؟'))return;
              try{await q(sb.from('screen_spots').update({cancelled:true}).eq('campaign',x.campaign).select('id'));panel.ontoggle()}catch(e){err(e)}};
            item.append(cancel);
          }
          x.out=document.createElement('strong');x.out.style.cssText='display:block;color:var(--accent,#68dfca);margin-block:8px';item.prepend(x.out);body.append(item);
        });
        watchSpots(refresh,data);
      }catch(e){body.textContent='تعذر تحميل السجل. تأكد من تفعيل خدمة الإعلانات.'}
    };
  }
  function vTvs(v) {
    var list = S.dev.filter(function (d) {
      if(devicePlatformFilter!=='all'&&String(d.platform||'').toLowerCase()!==devicePlatformFilter)return false;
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
    v.innerHTML = '<div class="row" style="justify-content:space-between"><h2 style="margin:4px 2px">الأجهزة (' + S.dev.length + ') · <span style="color:#4ade80">' + on + ' أونلاين</span></h2>' +
      '<button class="btn sm pri" id="t-all">رسالة لكل الأجهزة</button></div>' +
      '<div class="row"><select id="device-platform-filter" class="search"><option value="all">كل المنصات</option><option value="tizen">Samsung / Tizen</option><option value="webos">LG webOS</option><option value="lg">LG</option><option value="android">Android</option><option value="ios">iPhone / iPad</option><option value="web">Web / PWA</option></select><select id="device-filter" class="search"><option value="all">كل الحالات</option><option value="online">متصل</option><option value="offline">غير متصل</option><option value="unlinked">بدون اشتراك مدفوع</option><option value="expiry">اشتراك مدفوع ينتهي خلال أسبوع</option></select><b>' + list.length + ' نتيجة</b></div>' +
      '<input class="search" id="t-q" placeholder="دوّر بالاسم أو رقم التليفزيون" value="' + esc(S.q) + '">' +
      (list.length ? '<div class="list">' + list.map(function (d) {
        var l = licOf(d);
        return '<div class="item" data-dev="' + d.id + '"><div class="top"><span class="dot ' + (online(d) ? 'on' : '') + '"></span><span class="name">' + esc(devName(d)) + '</span>' +
          deviceBadge(d) + '<span class="mut ltr" style="margin-inline-start:auto">#' + shortId(d.id) + '</span></div>' +
          '<div class="meta"><span>' + esc(platformName(d.platform))+' · '+esc(installSourceName(d.install_source))+'</span><span>' + (online(d) ? 'متصل · آخر اتصال '+ago(d.last_seen) : 'آخر ظهور ' + ago(d.last_seen)) + '</span><span>اتفرج ' + hours(d.watch_minutes) + '</span>' +
          '<span>نسخة ' + esc(d.app_version || '?') + '</span>' + (d.model ? '<span class="ltr">' + esc(d.model) + '</span>' : '') + '<span>أول تشغيل ' + fmtDate(d.first_seen) + '</span></div>' +
          '<div class="acts"><button class="btn sm" data-details>إحصائيات الجهاز</button><button class="btn sm pri" data-send>ابعت رسالة</button><button class="btn sm" data-ren>غيّر الاسم</button>' +
          (l ? '<button class="btn sm" data-unb>فك الكود</button>' : '') + '<button class="btn sm bad" data-rm>مسح</button></div></div>';
      }).join('') + '</div>' : '<div class="card empty">مفيش أجهزة مطابقة</div>');
    spotTools(v,'dev');spotLog(v);
    $('#device-filter').value = deviceFilter;
    $('#device-platform-filter').value=devicePlatformFilter;
    $('#device-platform-filter').onchange=function(){devicePlatformFilter=this.value;vTvs(v);};
    $('#device-filter').onchange = function () { deviceFilter = this.value; vTvs(v); };
    $('#t-q').oninput = function () { S.q = this.value; var p = this.selectionStart; vTvs(v); var i = $('#t-q'); i.focus(); i.setSelectionRange(p, p); };
    $('#t-all').onclick = function () { msgSheet(null); };
    $$('[data-dev]', v).forEach(function (it) {
      var d = S.dev.find(function (x) { return x.id === it.dataset.dev; });
      $('[data-details]',it).onclick=function(){detailDevice(d);};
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
  function msgSheet(d,preset,feedbackId) {
    sheet('<h3>' + (d ? 'رسالة لـ ' + esc(devName(d)) : 'رسالة لكل التليفزيونات') + '</h3>' +
      '<label>العنوان (اختياري)</label><input id="m-t" maxlength="80">' +
      '<label>رد جاهز (اختياري)</label><select id="m-template"><option value="">اختار رد أو اكتب بنفسك</option><option value="وصلتنا رسالتك وجاري مراجعتها.">جاري المراجعة</option><option value="ممكن توضح المشكلة وتبعت تفاصيل إضافية؟">طلب تفاصيل</option><option value="تم حل المشكلة. ياريت تجرب وتقولنا النتيجة.">تم الحل</option></select>' +
      '<label>الرسالة</label><textarea id="m-b" maxlength="600"></textarea>' +
      '<label>تفضل ظاهرة للي لسه ما فتحش البرنامج لمدة</label><select id="m-d"><option value="1">يوم</option><option value="3" selected>3 أيام</option><option value="7">أسبوع</option><option value="30">شهر</option></select>' +
      '<div class="row" style="margin-top:14px"><button class="btn pri" id="m-go">ابعت</button><button class="btn" data-close>إلغاء</button></div>',
      function (root, close) {
        $('#m-template',root).onchange=function(){if(this.value)$('#m-b',root).value=this.value;};
        if(typeof preset==='string')$('#m-b',root).value=preset;$('#m-b', root).focus();
        $('#m-go', root).onclick = function () {
          var body = $('#m-b', root).value.trim(); if (!body) return toast('اكتب الرسالة الأول');
          if(demo){S.msg.unshift({id:Date.now(),device_id:d?d.id:null,body:body,created_at:new Date().toISOString()});
            close();toast('الرد اتسجل في العرض المحلي');render();return;}
          if(feedbackId){
            const send=$('#m-go',root);send.disabled=true;
            q(sb.rpc('ops_inbox',{p_id:feedbackId,p_action:'reply',p_text:body,p_title:$('#m-t',root).value.trim(),p_days:Number($('#m-d',root).value)})).then(()=>{close();toast('تم تسجيل الرد للإرسال');load()}).catch(err).finally(()=>send.disabled=false);return
          }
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
      '<div class="grid2"><div><label>يظهر على</label><select id="a-to"><option value="">كل الأجهزة</option>' + devOpts + '</select></div>' +
      '<div><label>آخر يوم للعرض (اختياري)</label><input id="a-until" type="date"></div></div>' +
      '<button class="btn pri" id="a-go" style="width:100%;margin-top:12px">ضيف الإعلان</button>' +
      '<p class="mut" style="font-size:13px;margin-bottom:0">الإعلان بيحل محل الأخبار على الأجهزة المحددة عند المزامنة. الأخبار بترجع بعد إيقافه أو انتهاء مدته لو مفيش إعلان تاني نشط.</p></div>' +
      '<h2>الإعلانات (' + S.ads.length + ')</h2>' +
      (S.ads.length ? '<div class="list">' + S.ads.map(function (a) {
        var d = a.device_id && S.dev.find(function (x) { return x.id === a.device_id; });
        var expd = a.expires_at && new Date(a.expires_at) <= new Date();
        return '<div class="item" data-ad="' + a.id + '"><div class="top"><span class="name" style="font-size:15px">' + esc(a.text) + '</span></div>' +
          '<div class="meta"><span>' + (a.active && !expd ? '<span class="badge ok">ظاهر</span>' : '<span class="badge">مخفي</span>') + '</span>' +
          '<span>' + (d ? 'على ' + esc(devName(d)) : a.device_id ? 'جهاز محدد' : 'كل الأجهزة') + '</span>' + (a.expires_at ? '<span>لحد ' + fmtDate(a.expires_at) + '</span>' : '') + '<span>' + fmtDate(a.created_at) + '</span></div>' +
          '<div class="acts"><button class="btn sm" data-tog>' + (a.active ? 'اخفيه' : 'اظهره') + '</button><button class="btn sm bad" data-rm>مسح</button></div></div>';
      }).join('') + '</div>' : '<div class="card empty">مفيش إعلانات</div>') +
      '<div class="row" style="justify-content:space-between;margin-top:22px"><h2 style="margin:0 2px">الرسايل</h2><button class="btn sm pri" id="m-new">رسالة جديدة</button></div>' +
      (S.msg.length ? '<div class="list" style="margin-top:10px">' + S.msg.map(function (m) {
        var d = m.device_id && S.dev.find(function (x) { return x.id === m.device_id; });
        var seen = m.device_id ? (d && d.last_msg_id >= m.id ? 'اتشافت' : 'لسه') :
          S.dev.filter(function (x) { return x.last_msg_id >= m.id; }).length + ' تليفزيون شافها';
        return '<div class="item"><div class="top">' + (m.title ? '<span class="name" style="font-size:15px">' + esc(m.title) + '</span>' : '') + '</div><div>' + esc(m.body) + '</div>' +
          '<div class="meta"><span>' + (d ? 'لـ ' + esc(devName(d)) : 'لكل الأجهزة') + '</span><span>' + fmtDate(m.created_at) + '</span><span>' + seen + '</span></div>'+
          '<div class="acts"><button class="btn sm bad" data-delete-message="'+esc(m.id)+'">مسح الرسالة</button></div></div>';
      }).join('') + '</div>' : '<div class="card empty" style="margin-top:10px">لسه ما بعتّش رسايل</div>');
    $('#a-go').onclick = function () {
      var t = $('#a-t').value.trim(); if (!t) return toast('اكتب نص الإعلان');
      var u = $('#a-until').value;
      if(u && new Date(u+'T23:59:59').getTime()<=Date.now())return toast('اختار تاريخ انتهاء لسه مجاش');
      q(sb.from('ads').insert({ text: t, device_id: $('#a-to').value || null, expires_at: u ? new Date(u + 'T23:59:59').toISOString() : null }))
        .then(function () { toast('الإعلان اتضاف'); load(); }).catch(err);
    };
    $('#m-new').onclick = function () { msgSheet(null); };
    $$('[data-delete-message]',v).forEach(function(b){b.onclick=function(){
      var m=S.msg.find(function(x){return String(x.id)===b.dataset.deleteMessage;});
      if(m)removeThreadEntry({kind:'message',id:m.id},function(){});
    };});
    $$('[data-ad]', v).forEach(function (it) {
      var a = S.ads.find(function (x) { return String(x.id) === it.dataset.ad; });
      $('[data-tog]', it).onclick = function () { if(a.active&&!confirm('إيقاف ظهور الإعلان؟'))return; q(sb.from('ads').update({ active: !a.active }).eq('id', a.id)).then(load).catch(err); };
      $('[data-rm]', it).onclick = function () { if (confirm('تمسح الإعلان؟')) q(sb.from('ads').delete().eq('id', a.id)).then(load).catch(err); };
    });
  }

  // ------------------------------------------------------------ support inbox
  var supportFilter='unread', supportQuery='';
  var workflowLabels={new:'جديدة',working:'جاري العمل',resolved:'تم الحل'};
  function threadState(g){
    var saved=(S.set.support_workflow||{})[g.key];
    if(saved&&typeof saved==='object'){
      if(g.entries.some(function(e){return e.kind==='feedback'&&!e.handled&&new Date(e.at).getTime()>saved.at;}))return 'new';
      return workflowLabels[saved.state]?saved.state:(g.fresh?'new':'resolved');
    }
    return workflowLabels[saved]?saved:(g.fresh?'new':'resolved');
  }
  function setThreadState(key,state,done){
    var next=Object.assign({},S.set.support_workflow||{});next[key]={state:state,at:Date.now()};
    function finish(){S.set.support_workflow=next;toast('تم حفظ حالة المحادثة · القراءة مستقلة');if(!settingsDirty&&!offerDraft)render();done();}
    if(demo){finish();return;}
    q(sb.from('settings').upsert({key:'support_workflow',value:next})).then(finish).catch(err);
  }
  function supportGroups() {
    var groups={};
    function group(key,id) {
      if(!groups[key]){
        var d=id&&S.dev.find(function(x){return x.id===id;});
        groups[key]={key:key,device:d||null,entries:[],fresh:0,name:d?devName(d):'عميل'};
      }
      return groups[key];
    }
    S.fb.forEach(function(f){
      var g=group(f.device_id?'dev:'+f.device_id:'fb:'+f.id,f.device_id);
      if(f.contact_name)g.name=f.contact_name;
      g.entries.push({kind:'feedback',id:f.id,body:f.comment||'',rating:f.rating,at:f.created_at,
        handled:f.handled,phone:f.contact_phone,who:'العميل'});
      if(!f.handled)g.fresh++;
    });
    S.msg.forEach(function(m){
      if(!m.device_id)return;
      var g=group('dev:'+m.device_id,m.device_id);
      g.entries.push({kind:'message',id:m.id,body:m.body,title:m.title,at:m.created_at,who:'الدعم'});
    });
    return Object.keys(groups).map(function(k){
      var g=groups[k];g.entries.sort(function(a,b){return new Date(a.at)-new Date(b.at);});
      g.last=g.entries[g.entries.length-1];return g;
    }).sort(function(a,b){return new Date(b.last.at)-new Date(a.last.at);});
  }
  function removeThreadEntry(e,done) {
    if(!confirm('تمسح الرسالة دي من لوحة التحكم؟ الرسالة اللي وصلت للجهاز ممكن تفضل موجودة عليه.'))return;
    function finish(){
      if(e.kind==='feedback'){if(!demo&&!e.handled)S.openCount=Math.max(0,unreadCount()-1);S.fb=S.fb.filter(function(f){return f.id!==e.id;});}
      else S.msg=S.msg.filter(function(m){return m.id!==e.id;});
      revision++;toast('الرسالة اتمسحت');render();done();
    }
    if(demo){finish();return;}
    q(sb.from(e.kind==='feedback'?'feedback':'messages').delete().eq('id',e.id))
      .then(finish).catch(err);
  }
  function markThreadEntry(e,done){changeRead([S.fb.find(f=>f.id===e.id)],true,done)}
  function conversationGroup(key) {
    var g=supportGroups().find(function(x){return x.key===key;});
    if(!g)return;
    var l=g.device&&licOf(g.device);
    var phone=l&&l.customer_phone||g.entries.reduce(function(p,e){return p||e.phone||'';},'');
    sheet('<h3>محادثة '+esc(g.name)+'</h3><p class="mut">'+esc(phone||'لا يوجد رقم تواصل')+'</p>'+
      (g.device?'<p class="mut">'+esc(g.device.platform||'')+' · '+esc(g.device.model||'')+' · '+esc(g.device.app_version||'')+'</p>':'')+
      '<label>حالة المحادثة</label><select data-thread-state>'+Object.keys(workflowLabels).map(function(k){
        return '<option value="'+k+'" '+(threadState(g)===k?'selected':'')+'>'+workflowLabels[k]+'</option>';
      }).join('')+'</select>'+
      '<div class="list">'+g.entries.map(function(e,i){
        return '<div class="item thread-entry '+(e.kind==='message'?'outgoing':'incoming')+'"><div class="top"><b>'+esc(e.who)+
          '</b><small class="mut">'+fmtStamp(e.at)+'</small></div>'+
          (e.title?'<b>'+esc(e.title)+'</b>':'')+(e.rating?'<div class="stars">★ '+esc(e.rating)+' / 5</div>':'')+
          '<p>'+esc(e.body)+'</p><div class="acts">'+
          (e.kind==='feedback'&&!e.handled?'<button class="btn sm" data-review="'+i+'">تحديد كمقروءة</button>':'')+
          '<button class="btn sm bad" data-delete-entry="'+i+'">مسح الرسالة</button></div></div>';
      }).join('')+'</div><div class="acts">'+(g.device?'<button class="btn pri" data-thread-reply>رد على الجهاز</button>':'')+
      '<button class="btn" data-close>إغلاق</button></div>',function(w,close){
        function reopen(){close();conversationGroup(key);}
        $('[data-thread-state]',w).onchange=function(){setThreadState(key,this.value,reopen);};
        $$('[data-delete-entry]',w).forEach(function(b){b.onclick=function(){removeThreadEntry(g.entries[+b.dataset.deleteEntry],reopen);};});
        $$('[data-review]',w).forEach(function(b){b.onclick=function(){markThreadEntry(g.entries[+b.dataset.review],close);};});
        var reply=$('[data-thread-reply]',w);if(reply)reply.onclick=function(){const entry=g.entries.slice().reverse().find(e=>e.kind==='feedback'&&S.fb.some(f=>f.id===e.id&&!f.spot_ref&&f.comment));msgSheet(g.device,null,entry?.id);};
      });
  }
  function vSupport(v) {
    var s=S.stats||{};
    v.innerHTML='<div class="supportTitle"><h2>صندوق الدعم الفني · '+unreadCount()+'</h2><small>★ '+esc(s.rating_avg||'—')+' من ٥ · '+esc(s.rating_count??'—')+' تقييم</small></div><div class="inFilters"></div><div class="card">'+
      '<div class="grid2"><div><label>بحث</label><input id="support-q" placeholder="اسم أو نص الرسالة" value="'+esc(supportQuery)+'"></div>'+
      '<div><label>عرض</label><select id="support-filter"><option value="unread">غير المقروءة</option><option value="read">المقروءة</option><option value="all">كل المحادثات</option>'+
      '<option value="new">جديدة</option><option value="working">جاري العمل</option><option value="resolved">تم الحل</option><option value="sent">بها ردود من الدعم</option></select></div></div></div>'+
      '<div id="support-list" class="list" style="margin-top:12px"></div>'+
      '<p class="mut">العدّاد يشمل كل غير المقروء. البحث في أحدث ٣٠٠ سجل و٣٠٠ غير مقروء و١٠٠ رسالة صادرة. القراءة مستقلة عن الرد والحل.</p>';
    function draw(){
      $$('.inFilters button',v).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===supportFilter)));
      if(['unread','read'].includes(supportFilter))return drawInbox($('#support-list',v));
      var qtext=supportQuery.trim().toLowerCase();
      var groups=supportGroups().filter(function(g){
        if(supportFilter==='unread'&&!g.fresh)return false;
        if(workflowLabels[supportFilter]&&threadState(g)!==supportFilter)return false;
        if(supportFilter==='sent'&&!g.entries.some(function(e){return e.kind==='message';}))return false;
        return !qtext||(g.name+' '+g.entries.map(function(e){return e.body+' '+(e.phone||'');}).join(' ')).toLowerCase().indexOf(qtext)>=0;
      });
      var list=$('#support-list',v);
      list.innerHTML=groups.length?groups.map(function(g,i){
        return '<button class="item thread-list-item" data-thread="'+i+'"><div class="top"><b>'+esc(g.name)+'</b>'+
          '<span class="badge '+(threadState(g)==='new'?'warn':'ok')+'">'+esc(workflowLabels[threadState(g)]||'جديدة')+'</span>'+
          '<small class="mut">'+ago(g.last.at)+'</small></div><div class="thread-preview">'+esc(g.last.body||'تقييم')+
          '</div><small class="mut">'+g.entries.length+' رسالة أو تقييم</small></button>';
      }).join(''):'<div class="card empty">مفيش محادثات مطابقة</div>';
      $$('[data-thread]',list).forEach(function(b){b.onclick=function(){conversationGroup(groups[+b.dataset.thread].key);};});
    }
    for(const [key,name] of [['unread','غير مقروءة'],['read','مقروءة'],['working','قيد المتابعة'],['resolved','تم الحل'],['all','المحادثات']]){
      const b=document.createElement('button');b.dataset.filter=key;b.textContent=name;b.onclick=()=>{const f=$('#support-filter',v);f.value=key;f.onchange()};$('.inFilters',v).append(b)
    }
    $('#support-filter',v).value=supportFilter;
    $('#support-filter',v).onchange=function(){supportFilter=this.value;picked.clear();inboxLimit=50;draw();};
    $('#support-q',v).oninput=function(){supportQuery=this.value;picked.clear();inboxLimit=50;draw();};draw();
  }

  // ------------------------------------------------------------ settings

  function vCommerce(v){
    v.replaceChildren();
    GrintaCommerceAdmin(v,S.set.support||{},async function(patch,expected){
      if(demo)throw Error('المعاينة المحلية لا تغيّر بيانات العملاء');
      await saveSupportPatch(patch,expected);settingsDirty=!!v.querySelector('input[type=password]:disabled');
    },demo?null:sb,function(x){settingsDirty=x||!!v.querySelector('[data-commerce-dirty]')});
    v.oninput=function(){if(S.tab==='commerce')settingsDirty=true};
  }
  function vSettings(v) {
    var sp = S.set.support || {}, lt = S.set.lock_text || '', prm = sp.promotion || {}, trial = sp.freeTrial || {};
    if(!trial.policyRevision)trial={policyRevision:1,scope:'platform',enabled:true,days:3,platforms:['tizen','android','ios','web']};
    var plans=GrintaPlans.types.map(function(t){
      var p=(sp.plans||[]).find(function(x){return x.type===t[0];})||{};
      return '<div class="item" data-plan="'+t[0]+'"><label><input type="checkbox" data-enabled '+(p.enabled?'checked':'')+'> إظهار باقة '+t[1]+'</label>'+
        '<label>السعر من قسم الأسعار والتحويل</label><input readonly type="number" min="0" step="0.01" data-price value="'+esc(p.price==null?'':p.price)+'">'+
        '<label>تفاصيل الباقة</label><textarea data-details maxlength="300">'+esc(p.details||'')+'</textarea></div>';
    }).join('');
    v.innerHTML = '<div class="settings-intro"><div><h2 style="margin:0">إعدادات التطبيق</h2><p class="mut" style="margin:5px 0 0">إدارة التواصل والباقات ومظهر التطبيق والبث من أقسام واضحة.</p></div><button class="btn sm" id="settings-refresh">تحديث البيانات</button></div>'+
      '<div class="settings-grid"><section class="card settings-card"><div class="settings-head"><span class="settings-icon">☎</span><div><h3>الدعم والتواصل</h3><p class="mut">البيانات التي تظهر للمستخدم في التطبيق وصفحة الدعم.</p></div></div>' +
      '<label>الاسم</label><input id="s-name" value="' + esc(sp.name || '') + '">' +
      '<div class="grid2"><div><label>رقم التليفون</label><input id="s-phone" class="ltr" inputmode="tel" value="' + esc(sp.phone || '') + '"></div>' +
      '<div><label>رقم الواتساب</label><input id="s-wa" class="ltr" inputmode="tel" value="' + esc(sp.whatsapp || '') + '"></div></div>' +
      '<label>جملة تحت الأرقام</label><input id="s-text" value="' + esc(sp.text || '') + '">' +
      '<label>عنوان InstaPay لاستقبال التحويلات (اختياري)</label><input id="s-instapay" class="ltr" placeholder="عنوان الدفع المخصص للنشر" value="'+esc(sp.instapay||'')+'">'+
      '<label for="s-tmdb-key">ربط TMDB للمكتبات</label><input id="s-tmdb-key" type="password" autocomplete="new-password" placeholder="مفتاح API v3" maxlength="32"><button class="btn sm" id="save-tmdb">حفظ مفتاح TMDB فقط</button><p class="mut">'+(sp.tmdbEnabled?'تم حفظ المفتاح على الخادم.':'أدخل المفتاح مرة واحدة.')+' الأجهزة تستقبل بيانات الأفلام والمسلسلات فقط.</p>'+
      '<label for="s-omdb-key">تقييم IMDb عبر OMDb</label><input id="s-omdb-key" type="password" autocomplete="new-password" placeholder="OMDb API Key" maxlength="32"><button class="btn sm" id="save-omdb">حفظ مفتاح OMDb فقط</button><p class="mut">'+(sp.omdbEnabled?'المفتاح محفوظ على الخادم.':'أدخل مفتاح OMDb لإضافة تقييم IMDb إلى تفاصيل TMDB.')+'</p>'+

      '<label>الرسالة اللي تظهر لما الاشتراك يخلص</label><textarea id="s-lock">' + esc(lt) + '</textarea><button class="btn pri" id="s-save" style="width:100%;margin-top:14px">حفظ الإعدادات</button></section>'+
      '<section class="card settings-card"><div class="settings-head"><span class="settings-icon">▣</span><div><h3>الهوية والشريط أثناء البث</h3><p class="mut">اختار العناصر اللي تظهر فوق الفيديو أو في الشريط السفلي.</p></div></div>'+
      '<div class="settings-switches"><label><input type="checkbox" id="s-brand-enabled" '+((sp.playbackBrand||{}).enabled===false?'':'checked')+'> إظهار هوية GRINTA Pro Player أثناء البث</label>'+
      '<label><input type="checkbox" id="s-brand-name" '+((sp.playbackBrand||{}).name===false?'':'checked')+'> إظهار اسم البرنامج</label>'+
      '<label><input type="checkbox" id="s-brand-logo" '+((sp.playbackBrand||{}).logo===false?'':'checked')+'> إظهار الشعار</label>'+
      '<label><input type="checkbox" id="s-brand-ticker" '+((sp.playbackBrand||{}).ticker===false?'':'checked')+'> إظهار شريط الأخبار والإعلانات أسفل البث</label></div>'+
      '<label>مكان الشعار والنص المرافق</label><select id="s-brand-position">'+[['top-right','أعلى اليمين'],['top-left','أعلى الشمال'],['bottom-right','أسفل اليمين'],['bottom-left','أسفل الشمال']].map(function(x){return '<option value="'+x[0]+'" '+((sp.playbackBrand||{}).position===x[0]?'selected':'')+'>'+x[1]+'</option>';}).join('')+'</select>'+
      '<label>نص المناسبة تحت الشعار</label><input id="s-brand-text" maxlength="120" placeholder="رمضان كريم" value="'+esc((sp.playbackBrand||{}).text||'')+'">'+
      '<label>جملة الشريط أثناء البث</label><input id="ticker-copy" maxlength="220" value="'+esc((sp.playbackBrand||{}).tickerText||'')+'" placeholder="يُستخدم نص المناسبة لو تركتها فارغة"><label>محتوى الشريط</label><select id="ticker-mode"><option value="mix">الجملة مع الأخبار والإعلانات</option><option value="solo" '+((sp.playbackBrand||{}).tickerMode==='solo'?'selected':'')+'>الجملة فقط</option></select>'+
      '<div class="settings-preview" data-position="'+(['top-right','top-left','bottom-right','bottom-left'].indexOf((sp.playbackBrand||{}).position)>=0?(sp.playbackBrand||{}).position:'top-right')+'"><div class="preview-brand"><img class="preview-logo" src="icon-192.png" alt=""><div><b>GRINTA Pro Player</b><small id="brand-preview-text">'+esc((sp.playbackBrand||{}).text||'عبارة المناسبة تظهر هنا')+'</small></div></div><div class="preview-ticker">آخر الأخبار والإعلانات تتحرك هنا أسفل البث</div></div></section>'+
      '<section class="card settings-card"><div class="settings-head"><span class="settings-icon">✦</span><div><h3>إعلان المتابعة المنبثق</h3><p class="mut">تحكم في ظهوره على أجهزة العملاء ومواعيده ومدته.</p></div></div>'+
      '<div class="settings-switches"><label><input type="checkbox" id="promo-enabled" '+(prm.enabled===false?'':'checked')+'> تفعيل الإعلان المنبثق</label><label><input type="checkbox" id="promo-in-player" '+(prm.inPlayer===false?'':'checked')+'> إظهاره أثناء تشغيل الفيديو</label>'+
      '<label><input type="checkbox" id="promo-youtube" '+((prm.platforms||['youtube','tiktok','facebook']).includes('youtube')?'checked':'')+'> شعار YouTube</label><label><input type="checkbox" id="promo-tiktok" '+((prm.platforms||['youtube','tiktok','facebook']).includes('tiktok')?'checked':'')+'> شعار TikTok</label><label><input type="checkbox" id="promo-facebook" '+((prm.platforms||['youtube','tiktok','facebook']).includes('facebook')?'checked':'')+'> شعار Facebook</label></div>'+
      '<label>نص الإعلان</label><input id="promo-text" maxlength="160" value="'+esc(prm.text||'تابعنا واشترك ليصلك كل جديد')+'">'+
      '<label>اسم المستخدم أو الحساب</label><input id="promo-user" maxlength="60" value="'+esc(prm.username||'SobhyPOV')+'" placeholder="اسم الحساب بدون @">'+
      '<div class="grid2"><div><label>التكرار بالدقائق (0 لتعطيله)</label><select id="promo-interval">'+[0,5,10,15,30,60].map(function(n){return '<option value="'+n+'" '+(Number(prm.intervalMinutes===undefined?15:prm.intervalMinutes)===n?'selected':'')+'>'+(n?n+' دقيقة':'حسب المواعيد فقط')+'</option>';}).join('')+'</select></div><div><label>مدة العرض</label><select id="promo-duration">'+[10,15,20,30].map(function(n){return '<option value="'+n+'" '+(Number(prm.durationSeconds||15)===n?'selected':'')+'>'+n+' ثانية</option>';}).join('')+'</select></div></div>'+
      '<label>مواعيد يومية اختيارية (مثال 09:00, 15:30)</label><input id="promo-times" class="ltr" value="'+esc(prm.times||'')+'" placeholder="09:00, 15:30">'+
      '<label>مكان الإعلان</label><select id="promo-position">'+[['bottom-left','أسفل الشمال'],['bottom-right','أسفل اليمين'],['top-left','أعلى الشمال'],['top-right','أعلى اليمين'],['top-center','أعلى المنتصف']].map(function(x){return '<option value="'+x[0]+'" '+((prm.position||'bottom-left')===x[0]?'selected':'')+'>'+x[1]+'</option>';}).join('')+'</select>'+
      '<p class="mut">المواعيد حسب ساعة الجهاز، وتقدر تجمع بين التكرار الدوري ومواعيد يومية. الإعدادات تُرسل للأجهزة مع مزامنتها القادمة.</p></section>'+
      '<section class="card settings-card"><div class="settings-head"><span class="settings-icon">◷</span><div><h3>التجربة المجانية حسب المنصة</h3><p class="mut">حدّد مدة التجربة والمنصات المؤهلة، بما فيها نسخة Android Mirror.</p></div></div>'+
      '<div class="settings-switches"><label><input type="checkbox" id="trial-enabled" '+(trial.enabled?'checked':'')+'> تفعيل سياسة التجربة المجانية</label><label><input type="checkbox" id="trial-tizen" '+((trial.platforms||[]).includes('tizen')?'checked':'')+'> تليفزيونات Samsung / Tizen</label><label><input type="checkbox" id="trial-android" '+((trial.platforms||[]).includes('android')?'checked':'')+'> Android، بما فيه Mirror</label><label><input type="checkbox" id="trial-ios" '+((trial.platforms||[]).includes('ios')?'checked':'')+'> iPhone / iPad</label><label><input type="checkbox" id="trial-web" '+((trial.platforms||[]).includes('web')?'checked':'')+'> الويب / PWA</label></div>'+
      '<label>مدة التجربة</label><select id="trial-days"><option value="0" '+(trial.unlimited?'selected':'')+'>غير محدودة</option>'+[1,3,7,14,30].map(function(n){return '<option value="'+n+'" '+(!trial.unlimited&&Number(trial.days||3)===n?'selected':'')+'>'+n+(n===1?' يوم':' أيام')+'</option>';}).join('')+'</select>'+
      '<label>مصدر التثبيت المؤهل</label><select id="trial-scope"><option value="platform">كل مصادر المنصات المختارة</option><option value="play" '+(trial.scope==='play'?'selected':'')+'>Google Play فقط على Android</option></select><p class="mut">تغيير المدة يشمل التجارب السارية والجديدة على المنصات المختارة. اختيار «غير محدودة» يلغي تاريخ النهاية، وعند تغيير المدة إلى عدد أيام يبدأ العد للتجارب السارية من وقت الحفظ. تظهر النتيجة عند المزامنة. لا تتغير الاشتراكات المدفوعة أو التجارب المنتهية. تبدأ التجربة الجديدة بعد أول فتح ومزامنة ناجحة، ونسخة Mirror تُسجل كـ Android. إعادة التنزيل بعد انتهاء التجربة لا تعيد العداد. التنزيل الذي لم يفتح التطبيق لا يمكن رصده من التطبيق وحده.</p><h3>الخدمات حسب النسخة</h3><p class="mut">التجربة تتبع Free. الاشتراك النشط يتبع Pro. التعديل يظهر بعد المزامنة للخدمات المدعومة على الجهاز.</p>'+['free','pro'].map(function(k){return '<h4 dir="ltr">'+(k==='free'?'Free':'Pro')+'</h4><div class="feats">'+featBoxes((sp.tierFeatures||{})[k]||{},'tier-'+k)+'</div>';}).join('')+'<button class="btn pri" id="trial-save">حفظ الإعدادات</button></section>'+
      '<section class="card settings-card"><div class="settings-head"><span class="settings-icon">◉</span><div><h3>معاينة التواصل والدفع</h3><p class="mut">معاينة لما سيراه المستخدم.</p></div></div><div id="contact-preview"></div><div id="payment-preview"></div></section>'+
      '<section class="card settings-card"><div class="settings-head"><span class="settings-icon">◇</span><div><h3>باقات الاشتراك</h3><p class="mut">الكروت المخفية أو من غير سعر مش هتظهر في صفحة الدعم.</p></div></div>'+
      '<div class="list">'+plans+'</div><h3>معاينة الكروت</h3><div class="plan-grid" id="plan-preview"></div>'+
      '<button class="btn pri" id="plans-save" style="width:100%">حفظ الباقات</button></section>'+
      '<section class="card settings-card"><div class="settings-head"><span class="settings-icon">↗</span><div><h3>روابط وحساب اللوحة</h3><p class="mut">روابط التثبيت وإدارة الدخول.</p></div></div><div class="list">' +
      '<div class="row" style="justify-content:space-between"><span>صفحة خطوات التثبيت للعملاء</span><span class="row"><button class="btn sm" data-copy="' + esc(installUrl()) + '">انسخ اللينك</button><a class="btn sm" target="_blank" href="' + esc(installUrl()) + '">افتحها</a></span></div>' +
      '</div><div class="row settings-account"><span class="mut ltr" id="s-me"></span><button class="btn bad" id="s-out">خروج</button></div>' +
      '<p class="mut" style="font-size:13px">علشان تثبّت اللوحة على الموبايل زي التطبيق: افتحها من Safari أو Chrome، وبعدين Share أو القايمة، واختار Add to Home Screen.</p></section></div>';

    var grid=v.querySelector('.settings-grid'),cards=Array.from(grid.querySelectorAll(':scope > .settings-card'));
    var tabs=document.createElement('div');tabs.className='setting-nav';grid.before(tabs);
    const pendingSections=new Set();function changed(i){pendingSections.add(i);settingsDirty=true}grid.addEventListener('input',e=>{let i=cards.indexOf(e.target.closest('.settings-card'));changed(i===2?1:i)});var groups=[['التواصل',[0,4]],['البث والإعلانات',[1,2]],['التجربة والخدمات والباقات',[3,5]],['الحساب',[6]]];
    function selectGroup(idx){
      cards.forEach(function(card,i){card.hidden=groups[idx][1].indexOf(i)<0});
      Array.from(tabs.children).forEach(function(b,i){b.setAttribute('aria-pressed',i===idx?'true':'false')});
      grid.dataset.section=idx;
    }
    groups.forEach(function(g,i){var b=document.createElement('button');b.type='button';b.textContent=g[0];b.onclick=function(){const before=Number(grid.dataset.section);if(i!==before)remember(()=>{const t=$('.settings-grid');if(t===grid)selectGroup(before);else if(t){sessionStorage.setItem('settings-section',String(before));render()}sessionStorage.setItem('settings-section',String(before))});selectGroup(i);sessionStorage.setItem('settings-section',String(i))};tabs.append(b)});
    selectGroup(Math.min(3,Math.max(0,Number(sessionStorage.getItem('settings-section'))||0)));
    var customLogo=(sp.playbackBrand||{}).image||'';
    const art=document.createElement('div');art.innerHTML='<label>صورة بديلة لشعار البث · حتى ٢ ميجا<input type="file" accept="image/png,image/jpeg,image/webp"></label><img hidden style="max-width:160px;max-height:80px;object-fit:contain" alt="معاينة"><button class="btn sm">استعادة شعار التطبيق</button><p role="status"></p>';
    const img=art.querySelector('img'),info=art.querySelector('p'),file=art.querySelector('input');
    function previewArt(){img.hidden=!customLogo;if(customLogo)img.src=customLogo;else img.removeAttribute('src')}
    previewArt();art.querySelector('button').onclick=()=>{if(!confirm('إزالة الصورة البديلة؟'))return;customLogo='';file.value='';changed(1);previewArt()};
    file.onchange=async()=>{let f=file.files[0];if(!f)return;
      if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>2097152)return info.textContent='اختار صورة PNG أو JPEG أو WebP حتى ٢ ميجا';
      apply.disabled=true;try{info.textContent='جارٍ تجهيز الصورة…';let bitmap=await createImageBitmap(f);bitmap.close();
       if(demo)customLogo=URL.createObjectURL(f);else{let bucket=sb.storage.from('grinta-free-ads'),path='images/'+crypto.randomUUID()+'.'+f.type.split('/')[1];await q(bucket.upload(path,f,{contentType:f.type,upsert:false}));customLogo=bucket.getPublicUrl(path).data.publicUrl}
       settingsDirty=true;previewArt();info.textContent='جاهزة للمعاينة. اضغط حفظ إعدادات البث للتطبيق.'}catch(e){info.textContent='رفع الصورة فشل. الشعار الحالي محفوظ.'}finally{apply.disabled=false}};
    var apply=document.createElement('button');apply.className='btn pri';apply.textContent='حفظ إعدادات البث';cards[1].append(art,apply);
    if(!demo)sb.auth.getUser().then(function (r) { if (r.data && r.data.user) $('#s-me').textContent = r.data.user.email; });
    $$('[data-copy]', v).forEach(function (b) { b.onclick = function () { copy(b.dataset.copy); }; });
    function readPlans(){
      return $$('[data-plan]',v).map(function(el){return {type:el.dataset.plan,enabled:$('[data-enabled]',el).checked,
        price:$('[data-price]',el).value.trim(),currency:'ج.م',details:$('[data-details]',el).value.trim()};});
    }
    function readSupport(){return Object.assign({},sp,{name:$('#s-name').value.trim(),phone:$('#s-phone').value.trim(),
      whatsapp:$('#s-wa').value.trim(),text:$('#s-text').value.trim(),instapay:$('#s-instapay').value.trim(),playbackBrand:{image:customLogo,enabled:$('#s-brand-enabled').checked,logo:$('#s-brand-logo').checked,name:$('#s-brand-name').checked,tickerText:$('#ticker-copy').value.trim(),tickerMode:$('#ticker-mode').value,ticker:$('#s-brand-ticker').checked,position:$('#s-brand-position').value,text:$('#s-brand-text').value.trim().slice(0,120)},promotion:{enabled:$('#promo-enabled').checked,inPlayer:$('#promo-in-player').checked,text:$('#promo-text').value.trim().slice(0,160),username:$('#promo-user').value.trim().replace(/^@/,''),intervalMinutes:Number($('#promo-interval').value),durationSeconds:Number($('#promo-duration').value),times:$('#promo-times').value.trim(),position:$('#promo-position').value,platforms:['youtube','tiktok','facebook'].filter(function(k){return $('#promo-'+k).checked;})},tierFeatures:{free:readFeats("tier-free",v),pro:readFeats("tier-pro",v)},freeTrial:{policyRevision:1,scope:$('#trial-scope').value,enabled:$('#trial-enabled').checked,unlimited:$('#trial-days').value==='0',days:Number($('#trial-days').value)||3,platforms:['tizen','android','ios','web'].filter(function(k){return $('#trial-'+k).checked;})},plans:readPlans()});}
    function preview(){
      var s=readSupport(),brand=s.playbackBrand;
      $('.preview-brand').hidden=!brand.enabled;
      $('.preview-logo').hidden=!brand.logo;
      $('.preview-brand b').hidden=!brand.name;
      $('.preview-ticker').hidden=!brand.ticker;
      $('.preview-ticker').textContent=[brand.tickerText||brand.text,brand.tickerMode==='solo'&&(brand.tickerText||brand.text)?'':'الأخبار والإعلانات'].filter(Boolean).join(' • ');
      GrintaPlans.contact($('#contact-preview'),s);GrintaPlans.payment($('#payment-preview'),s);GrintaPlans.render($('#plan-preview'),s.plans);
    }
    $$('input,textarea,select',v).forEach(function(el){el.addEventListener('input',function(){settingsDirty=true;preview();});});preview();
    $('#s-brand-text').oninput=function(){ $('#brand-preview-text').textContent=this.value.trim()||'عبارة المناسبة تظهر هنا'; preview(); };
    $('#s-brand-position').onchange=function(){ $('.settings-preview').dataset.position=this.value; preview(); };
    $('#save-tmdb').onclick=async function(){
      var input=$('#s-tmdb-key'),key=input.value.trim();
      if(!/^[0-9a-f]{32}$/i.test(key))return toast('راجع مفتاح API v3');
      if(demo)return toast('الحفظ متاح في لوحة الإدارة فقط');
      this.disabled=true;
      try{
        var result={value:await saveSupportPatch({tmdbKey:key})};
        input.value='';
        if(!result.value.tmdbEnabled)return toast('تعذّر تأكيد الربط');
        toast('تم حفظ مفتاح TMDB على الخادم');load();
      }catch(e){toast('تعذّر حفظ المفتاح');}finally{this.disabled=false;}
    };
    $('#save-omdb').onclick=async function(){
      var input=$('#s-omdb-key'),key=input.value.trim();
      if(!/^[0-9a-z]{6,32}$/i.test(key))return toast('راجع مفتاح OMDb');
      if(demo)return toast('الحفظ متاح في لوحة الإدارة فقط');
      this.disabled=true;
      try{
        var result={value:await saveSupportPatch({omdbKey:key})};
        input.value='';
        if(!result.value.omdbEnabled)return toast('تعذّر تأكيد الربط');
        toast('تم حفظ مفتاح OMDb على الخادم');load();
      }catch(e){toast('تعذّر حفظ المفتاح');}finally{this.disabled=false;}
    };
    ['promotion','playbackBrand'].forEach(function(kind){
      var promo=kind==='promotion',anchor=$(promo?'#promo-position':'#ticker-mode');
      var btn=document.createElement('button'),note=document.createElement('p');
      btn.type='button';btn.className='btn primary';btn.textContent=promo?'عرض الإعلان الآن':'عرض رسالة الشريط الآن';
      note.className='mut';note.textContent='مرة واحدة على الأجهزة المحدّثة المتصلة خلال نحو دقيقة. الحفظ العادي للجدولة فقط.';
      anchor.insertAdjacentElement('afterend',btn);btn.after(note);
      var target=document.createElement('select');
      target.setAttribute('aria-label','الجهاز المستهدف');
      target.add(new Option('اختار جهاز للاختبار أو كل الأجهزة',''));
      target.add(new Option('كل الأجهزة المتصلة','all'));
      S.dev.forEach(function(device){target.add(new Option(devName(device)+' · '+device.platform+' #'+shortId(device.id),shortId(device.id)))});
      btn.before(target);
      btn.onclick=async function(){
        var to=target.value;
        if(!to)return toast('اختار الجهاز المستهدف أولا');
        if(to!=='all'&&S.dev.filter(d=>shortId(d.id)===to).length!==1)return toast('راجع رقم الجهاز');
        if(to==='all'&&!confirm('عرض الرسالة على كل الأجهزة المتصلة؟'))return;
        var data=readSupport()[kind],msg=(promo?data.text:data.tickerText).trim();
        if(!msg || (promo&&!data.platforms.length))return toast('اكتب الرسالة واختر المنصات للإعلان');
        if(demo)return toast('العرض التجريبي لا يرسل للأجهزة');
        btn.disabled=true;
        try{
          var stamp=Date.now();
          var action={id:String(stamp)+'-'+Math.random().toString(36).slice(2),at:stamp,text:msg.slice(0,220),duration:promo?data.durationSeconds:30};
          if(promo)Object.assign(action,{platforms:data.platforms,position:data.position,username:data.username,inPlayer:data.inPlayer});
          var slot=kind+'Now';
          if(to!=='all'){slot=kind+'Preview';action.target=to;}
          var patch={};patch[slot]=action;
          await saveSupportPatch(patch);
          sp[slot]=action;
          note.textContent='اتسجل طلب العرض الساعة '+new Date().toLocaleTimeString('ar-EG')+' لمدة '+action.duration+' ثانية. متوقع خلال دقيقة، وينتهي الطلب بعد دقيقتين. ده مش تأكيد استلام.';
        }catch(e){toast('تعذّر تأكيد الطلب. حدّث الصفحة وراجع الإعدادات');}
        finally{btn.disabled=false;}
      };
    });
    $('#settings-refresh').onclick=function(){if(settingsDirty&&!confirm('تجاهل التغييرات غير المحفوظة؟'))return;load();};
    apply.onclick=$('#trial-save').onclick=$('#s-save').onclick=$('#plans-save').onclick = function () {
      var support=readSupport(),policy=support.freeTrial;
      const keys=this===apply?['playbackBrand','promotion']:this.id==='trial-save'?['freeTrial','tierFeatures']:this.id==='plans-save'?['plans']:['name','phone','whatsapp','text','instapay'];
      if((keys.some(k=>sp[k]?.enabled&&!support[k]?.enabled)||(keys.includes('plans')&&support.plans.some(p=>!p.enabled&&sp.plans?.some(q=>q.type===p.type&&q.enabled))))&&!confirm('تأكيد إيقاف الخدمة المحددة؟'))return;
      if(keys.includes('freeTrial')&&policy.enabled && (!policy.platforms.length || (policy.scope==='play' && policy.platforms.join()!=='android')))return toast('اختار منصة للتجربة. لمصدر Google Play اختار Android وحده.');
      if(keys.includes('plans')&&support.plans.some(function(p){return p.enabled&&(p.price===''||!Number.isFinite(Number(p.price))||Number(p.price)<0);}))
        return toast('اكتب سعر صحيح لكل باقة مفعلة');
      var rows = [
        { key: 'support', value: support },
        { key: 'lock_text', value: $('#s-lock').value.trim() }
      ];
      if(demo){rows.forEach(function(r){S.set[r.key]=r.value;});settingsDirty=false;toast('اتحفظ في العرض المحلي');render();return;}
      var patch={};keys.forEach(function(k){patch[k]=support[k];});
      var btn=this;btn.disabled=true;
      saveSupportPatch(patch).then(function(){
        if(!keys.includes('name'))return;
        return q(sb.from('settings').update({value:rows[1].value}).eq('key','lock_text').select('key').single());
      }).then(function(){Object.assign(sp,patch);pendingSections.delete(keys.includes('name')?0:keys.includes('plans')?5:keys.includes('freeTrial')?3:1);settingsDirty=pendingSections.size>0||!!$('#scoreSettings [data-edited]');toast('اتحفظ القسم على الخادم. الأجهزة هتتحدث مع المزامنة.');if(keys.includes('freeTrial')&&!settingsDirty)load().catch(err);})
      .catch(function(e){toast(e.message||'تعذّر تأكيد حفظ الإعدادات');}).finally(function(){btn.disabled=false;});
    };
    const scores=document.createElement('details');
    scores.id='scoreSettings';scores.className='card';scores.style.padding='16px';
    scores.innerHTML='<summary style="cursor:pointer;font-weight:bold">المكتبة · GRINTA Score</summary><div>جاري تحميل الإعدادات…</div>';
    v.prepend(scores);
    const body=scores.lastElementChild, labels={"top":"أفضل 250","trend":"رائج هذا الأسبوع","gems":"جواهر مخفية","year":"الأفضل حسب السنة","egypt":"مصري","arabic":"عربي","family":"عائلي","short":"أقل من 90 دقيقة","fun":"مزاج خفيف","thrill":"تشويق","similar":"شبيه بما شاهدت وأحببت","picks":"اختيارات الإدارة","fresh":"جديد وقليل الأصوات","action":"أكشن","horror":"رعب","comedy":"كوميدي","drama":"دراما","crime":"جريمة","scifi":"خيال علمي","romance":"رومانسي","docs":"وثائقي","community":"تقييم الجمهور","rate":"قيّم ما شاهدت","all":"كل الأفلام"};
    const initial={min:1000,prior:6.6,weight:1500,watch:50,vote:true,off:[],picks:[],hide:[]};
    async function scorePanel(){
      const data=demo?{cfg:initial}:await q(sb.rpc('gr_score_admin',{})), c=data.cfg;
      body.innerHTML='<p>الأفلام المتاحة في قاعدة التقييمات '+(data.total||0)+' · أصوات الجمهور '+(data.votes||0)+'</p><p>GRINTA Score = (تقييم TMDB × عدد الأصوات + المتوسط المرجعي × الوزن) ÷ (عدد الأصوات + الوزن). تصويت الجمهور مستقل. الترتيب حسب الدرجة ثم الأصوات ثم معرّف الفيلم. الرائج حسب TMDB والأفضل سنويًا يبدأ بأحدث سنة.</p>';
      const fields={};
      function field(k,label,type,value,min,max){
        const l=document.createElement('label'), el=document.createElement('input');el.type=type;
        l.style.cssText='display:inline-flex;align-items:center;gap:8px;margin:7px;flex-wrap:wrap';l.append(label,el);
        if(type==='checkbox'){el.checked=value;el.style.width='auto'}else el.value=value;
        if(type==='number'){el.min=min;el.max=max;el.step=k==='prior'?0.1:1;el.required=true;el.style.width='110px'}
        fields[k]=el;body.append(l);
      }
      field('min','الحد الأدنى للأفضل والسنوات والجواهر','number',c.min,100,1000000);
      field('prior','المتوسط المرجعي','number',c.prior,0,10);
      field('weight','وزن المتوسط','number',c.weight,1,100000);
      field('watch','المشاهدة المطلوبة %','number',c.watch,10,95);
      field('vote','تفعيل تصويت الجمهور','checkbox',c.vote);
      body.append(document.createElement('hr'));
      Object.entries(labels).forEach(([k,l])=>field(k,l,'checkbox',!c.off.includes(k)));
      body.append(document.createElement('hr'));
      field('picks','اختيارات الإدارة · أرقام TMDB مفصولة بفواصل','text',c.picks.join(','));
      field('hide','استبعاد من المكتبة · أرقام TMDB','text',c.hide.join(','));
      const save=document.createElement('button');save.className='btn';save.textContent='حفظ إعدادات المكتبة';body.append(save);
      const audit=document.createElement('details');audit.innerHTML='<summary>مراجعة بيانات ناقصة أو أصوات قليلة · آخر ١٠٠ طلب</summary>';
      (data.review||[]).forEach(r=>{const line=document.createElement('p');line.textContent=r.id+' · '+(r.title||'بيانات غير متاحة')+' · '+(r.v||0)+' صوت';audit.append(line)});body.append(audit);
      let priorDirty=false;body.addEventListener('input',()=>{if(!body.dataset.edited)priorDirty=settingsDirty;body.dataset.edited='1';settingsDirty=true});
      save.onclick=async()=>{
        if(demo)return toast('العرض التجريبي فقط');
        const cfg={vote:fields.vote.checked,off:Object.keys(labels).filter(k=>!fields[k].checked)};
        if(!Object.keys(labels).some(k=>fields[k].checked&&!['rate','community','similar'].includes(k)))return toast('اختر قسمًا واحدًا على الأقل');
        for(const k of ['prior','weight','min','watch']){if(!fields[k].reportValidity())return;cfg[k]=Number(fields[k].value)}
        for(const k of ['picks','hide']){
          const ids=fields[k].value.split(/[,،\s]+/).filter(Boolean);
          if(ids.some(id=>!(/^[1-9]\d{0,7}$/).test(id)))return toast('راجع أرقام TMDB');
          cfg[k]=Array.from(new Set(ids.map(Number)));
        }
        save.disabled=true;
        try{await q(sb.rpc('gr_score_admin',{p_cfg:cfg}));settingsDirty=priorDirty||pendingSections.size>0;delete body.dataset.edited;toast('تم الحفظ · أعد فتح المكتبة بعد دقيقة')}catch(e){err(e)}finally{save.disabled=false}
      };
    }
    scorePanel().catch(()=>body.textContent='تعذّر تحميل إعدادات المكتبة. حدّث الصفحة وحاول مرة أخرى.');
    $('#s-out').onclick = function () { window.grForgetGoogle?.();sb.auth.signOut().then(function () { location.reload(); }); };
  }

  // ------------------------------------------------------------ ui helpers
  function copy(t) {
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('اتنسخ'); }, function () {
      var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select();
      try { document.execCommand('copy'); toast('اتنسخ'); } catch (e) { prompt('انسخ من هنا', t); }
      a.remove();
    });
  }
  // Each history entry remembers only a depth. Customer data stays in memory.
  const trail=[];
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  let moving=false;
  const navigationId=Date.now();
  function paintBack(){
    const b=$('#grBack');
    if(b)b.disabled=!trail.some(t=>!t.retired);
  }
  function entry(){return {grNav:navigationId,depth:trail.length}}
  history.replaceState(entry(),'');
  function remember(restore,allow){
    const frame={restore,allow};
    const reuse=trail.length&&trail[trail.length-1].retired;
    if(reuse)trail.pop();
    trail.push(frame);
    if(reuse)history.replaceState(entry(),'');else history.pushState(entry(),'');
    paintBack();
    return frame
  }
  function retire(frame){
    if(!frame||frame.retired)return;
    frame.retired=true;paintBack();
    setTimeout(()=>{if(!moving&&trail[trail.length-1]===frame){moving=true;history.back()}},0)
  }
  function stepBack(){if(!moving&&trail.length){moving=true;history.back()}}
  window.addEventListener('popstate',e=>{
    moving=false;
    if(e.state?.grNav!==navigationId)return;
    if(e.state.depth>trail.length){history.replaceState(entry(),'');return}
    while(trail.length>e.state.depth){
      const frame=trail[trail.length-1];
      if(!frame.retired&&frame.allow&&!frame.allow()){history.pushState(entry(),'');return}
      trail.pop();
      if(!frame.retired)frame.restore()
    }
    paintBack();
    if(trail.length&&trail[trail.length-1].retired)stepBack()
  });
  function canLeave(){
    if(!(settingsDirty||offerDraft))return true;
    if(!confirm('فيه تعديلات لم تُحفظ. هل تريد الرجوع وتجاهلها؟'))return false;
    settingsDirty=false;offerDraft=null;return true
  }
  function savePage(){
    const state={tab:S.tab,q:S.q,filter:supportFilter,query:supportQuery,limit:inboxLimit,y:scrollY};
    const expanded=$$('#view details').map((el,index)=>el.open?[index,el._grFrame]:null).filter(Boolean);
    const controls=Array.from(document.querySelectorAll('#view input[type=search],#view select[aria-label="فلتر العملاء"]')).map(el=>[el.type,el.value]);
    remember(()=>{
      S.tab=state.tab;S.q=state.q;supportFilter=state.filter;supportQuery=state.query;inboxLimit=state.limit;picked.clear();
      render();
      for(const [type,value] of controls){
        const el=type==='search'?$('#view input[type=search]'):$('#view select[aria-label="فلتر العملاء"]');
        if(el){el.value=value;el.dispatchEvent(new Event(type==='search'?'input':'change'))}
      }
      for(const [index,frame] of expanded){
        const d=$$('#view details')[index];if(!d)continue;d.open=true;
        if(frame&&!frame.retired){d._grFrame=frame;frame.restore=()=>{d.open=false;d.querySelector('summary')?.focus({preventScroll:true})}}
      }
      scrollTo(0,state.y)
    },canLeave)
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('summary');
    if(!b||!b.closest('#app,#authGuard'))return;
    const d=b.parentElement;if(d.tagName!=='DETAILS')return;
    if(d.open){retire(d._grFrame);return}
    const y=scrollY;
    d._grFrame=remember(()=>{d.open=false;scrollTo(0,y);b.focus({preventScroll:true})})
  },true);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&$('.sheet')){e.preventDefault();e.stopPropagation();stepBack()}
  },true);
  window.grOpsBack={remember,stepBack};
  function theme(value){
    const sage=value==='sage';
    document.documentElement.dataset.appearance=value;
    $('meta[name="theme-color"]').content=sage?'#192622':value==='light'?'#edf3f4':value==='oled'?'#000000':'#0b0f17';
    const b=$('#grTheme');b.textContent=({sage:'☾ هادئ',classic:'◐ أصلي',light:'☀ فاتح',oled:'● OLED'})[value];b.setAttribute('aria-pressed',String(sage));
    b.title=sage?'التبديل إلى الثيم الأصلي':'تفعيل الثيم الهادئ';
    try{localStorage.setItem('grinta.admin.theme',value)}catch{}
  }
  let firstTheme='sage';try{firstTheme=localStorage.getItem('grinta.admin.theme')||'sage'}catch{}
  theme(firstTheme);$('#grTheme').onclick=()=>{const k=document.documentElement.dataset.appearance==='sage'?'classic':'sage';theme(k);if(!$('#app').classList.contains('hidden'))CC.pref({theme:k}).catch(err)};
  $('#grBack').onclick=stepBack;paintBack();
  function sheet(html, init) {
    const prev=document.activeElement,below=Array.from(document.querySelectorAll('.sheet')).pop();
    const w=document.createElement('div');w.className='sheet';
    w.innerHTML='<div class="card" role="dialog" aria-modal="true"><div class="backRow"><button type="button" class="btn sm" data-step>→ رجوع</button></div>'+html+'</div>';
    if(below){below.inert=true;below.classList.add('grUnder')}
    document.body.appendChild(w);
    let dirty=false;
    w.addEventListener('input',e=>{if(e.target.id!=='findPage'&&e.target.type!=='search')dirty=true});
    const allow=()=>!dirty||confirm('هل تريد الرجوع وتجاهل التعديلات غير المحفوظة؟');
    function remove(){
      w.remove();
      if(below?.isConnected){below.inert=false;below.classList.remove('grUnder')}
      if(prev?.isConnected)prev.focus({preventScroll:true})
    }
    const frame=remember(remove,allow);
    function close(){remove();retire(frame)}
    $('[data-step]',w).onclick=stepBack;
    w.onclick=e=>{if(e.target===w)stepBack()};
    $$('[data-close]',w).forEach(b=>b.onclick=()=>{if(allow())close()});
    $('[data-step]',w).focus({preventScroll:true});
    init&&init(w,close);
    return w
  }
  // ------------------------------------------------------------ start
  function showLogin(msg) {
    CC.accept(null,null);trail.length=0;history.replaceState(entry(),'');paintBack();$$('.sheet').forEach(w=>w.remove());
    $('#authGuard')?.replaceChildren();
    $('#incoming')?.remove();picked.clear();supportQuery='';supportFilter='unread';
    $('#app').classList.add('hidden'); $('#login').classList.remove('hidden');
    if (msg) $('#lg-err').textContent = msg;
  }
  function enter(){
    $('#lg-pass').value='';
    $('#login').classList.add('hidden');$('#app').classList.add('hidden');
    let root=document.getElementById('authGuard');if(!root){root=document.createElement('div');root.id='authGuard';document.body.append(root)}
    root.replaceChildren();grVerify(sb,root,true,loadAdmin)
  }
  function loadAdmin() {
    return q(sb.rpc('claim_admin')).then(function (ok) {
      if(ok)watch7();
      if(!ok)return q(sb.rpc('ops_role')).then(role=>{
        if(role==='support'||role==='analyst'){
          const guard=$('#authGuard');guard.replaceChildren();guard.style.maxWidth='1100px';
          watch7(false);return GrintaOps(guard,sb,role)
        }
        sb.auth.signOut(); showLogin('البريد غير مضاف لفريق العمل. أكد البريد واطلب من المالك تحديد دورك في التحليلات والفريق.'); return; });
      $('#login').classList.add('hidden'); $('#app').classList.remove('hidden');
      load();
    }).catch(function (e) { showLogin('مقدرتش أوصل للسيرفر: ' + (e.message || e)); });
  }
  function start() {
    if(demo){
      CC.accept(null,null);var now=new Date().toISOString(),later=new Date(Date.now()+2*86400000).toISOString();
      S.lic=[{id:1,customer_name:'أحمد تجريبي',customer_phone:'01000000000',status:'active',features:{radio:false,quran:false,stories:false},expires_at:later,max_devices:1,plan:'custom',days:7,code:'DEMO-1'},
        {id:2,customer_name:'منى تجريبية',customer_phone:'01100000000',status:'active',max_devices:1,plan:'lifetime',code:'DEMO-2'}];
      S.dev=[{id:'tv1',license_id:1,label:'تلفزيون أحمد',platform:'TV',app_version:'2.9.11',first_seen:new Date(Date.now()-30*86400000).toISOString(),watch_minutes:485,last_seen:now},
        {id:'phone1',license_id:2,label:'هاتف منى',platform:'Android',app_version:'2.9.10',first_seen:new Date(Date.now()-7*86400000).toISOString(),watch_minutes:120,last_seen:now}];
      S.fb=[{id:Date.now(),device_id:'tv1',comment:'رسالة دعم تجريبية',created_at:now,handled:false},
        {id:Date.now()-1,device_id:'tv1',rating:5,created_at:now,handled:true}];
      S.stats={daily:[],versions:{'2.9.11':2},minutes_today:0,minutes_30d:0,rating_count:1,rating_avg:5};
      $('#app').classList.remove('hidden');
      var bar=document.createElement('div');bar.className='card';bar.style.margin='8px';
      bar.innerHTML='<b>عرض محلي ببيانات تجريبية</b> <button class="btn sm">جرّب تنبيه رسالة</button>';
      $('#app').prepend(bar);
      $('button',bar).onclick=function(){
        S.fb.unshift({id:Date.now(),device_id:'tv1',comment:'رسالة تجريبية جديدة',created_at:new Date().toISOString(),handled:false});
        render();notifySupport();
      };
      $('#refresh').onclick=function(){load();};render();notifySupport();return;
    }
    if (!CFG.url || !CFG.anonKey || !/^https:\/\//i.test(CFG.url)) { showLogin(); $('#cfg-miss').classList.remove('hidden'); $('#lg-go').disabled = true; return; }
    sb = window.supabase.createClient(CFG.url, CFG.anonKey, { auth: { persistSession: true, storage: sessionStorage, storageKey:"grinta-admin7", autoRefreshToken: true, detectSessionInUrl: false } });
    $('#lg-go').onclick = function () {
      var b = this; b.disabled = true; $('#lg-err').textContent = '';
      sb.auth.signInWithPassword({ email: $('#lg-email').value.trim(), password: $('#lg-pass').value }).then(function (r) {
        b.disabled = false;
        if (r.error) { $('#lg-err').textContent = 'الإيميل أو الباسورد غلط.'; return; }
        enter();
      });
    };
    $('#lg-pass').onkeydown = function (e) { if (e.key === 'Enter') $('#lg-go').click(); };
    $('#refresh').onclick = function () { if((settingsDirty||offerDraft)&&!confirm('تحديث وتجاهل التعديلات غير المحفوظة؟'))return;load().then(function () { toast('اتحدّثت'); }); };
    sb.auth.onAuthStateChange(event=>{
      if(event!=='SIGNED_OUT')return;
      window.grForgetGoogle?.();
      document.getElementById('app').classList.add('hidden');
      document.querySelectorAll('.sheet,#incoming').forEach(n=>n.remove());
      location.replace(location.pathname);
    });
    sb.auth.getSession().then(function (r) { if (r.data && r.data.session) enter(); else showLogin(); });
    setInterval(function () { if(!['releases60','insights','studio4','services','adsLab','agenda'].includes(S.tab)&&!inboxBusy&&!picked.size&&!$('#support-q')?.value&&S.tab!=='vault' && S.tab!=='revenue' && !issuing && !offerDraft && !settingsDirty && !document.hidden && sb && !$('#app').classList.contains('hidden') && !$('.sheet,details[open]') && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA' && document.activeElement.tagName !== 'SELECT') load(); }, 30000);
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
  }
  // Control Center
  const CC=(()=>{
    let data={},records=new Map(),prefs={},report=null,sort='smart',recent=[],failure=false;
    const day=86400000,stamp=d=>Date.parse(d.last_seen)||0;
    const row=(k,r)=>k+':'+r,get=(k,r)=>records.get(row(k,r)),items=k=>Array.from(records).filter(([key])=>key.startsWith(k+':')).map(([key,value])=>[key.slice(k.length+1),value]);
    function accept(d,stats){
      failure=!d&&!demo;data=d||{};report=stats||null;
      if(d){records=new Map((d.desk||[]).map(([k,r,v])=>[row(k,r),v]));prefs=get('prefs','ui')||{}}
      skin()
    }
    async function save(kind,ref,value){
      if(!demo){const result=await q(sb.rpc('center_save',{p_kind:kind,p_ref:String(ref),p_data:value}));if(!result)throw Error('لم يتم تأكيد الحفظ')}
      if(value==null)records.delete(row(kind,ref));else records.set(row(kind,ref),value);
      if(prefs.haptic&&navigator.vibrate)navigator.vibrate(20)
    }
    function skin(){
      const h=document.documentElement;
      h.dataset.layout=prefs.legacy?'classic':'center';h.dataset.density=prefs.compact?'compact':'roomy';
      h.style.setProperty('--cc-font',(prefs.size||15)+'px');h.classList.toggle('still',!!prefs.still);
      h.classList.toggle('moneyOff',!!prefs.hide);
      if(prefs.theme&&h.dataset.appearance!==prefs.theme)theme(prefs.theme)
    }
    async function pref(p){const next={...prefs,...p};await save('prefs','ui',next);prefs=next;skin()}
    const el=(p,tag,text,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;p.append(e);return e};
    const card=(p,title)=>{const c=el(p,'section',null,'card ccCard');if(title)el(c,'h3',title);return c};
    const action=(p,text,fn,cls='btn sm')=>{const b=el(p,'button',text,cls);b.type='button';b.onclick=async e=>{e.stopPropagation();if(b.disabled)return;b.disabled=true;try{await fn(e)}catch(ex){err(ex)}finally{b.disabled=false}};return b};
    const input=(p,ph,value='',type='text')=>{const e=el(p,'input');e.type=type;e.placeholder=ph;e.setAttribute('aria-label',ph);e.value=value;return e};
    const select=(p,opts,val,label)=>{const e=el(p,'select');e.setAttribute('aria-label',label);opts.forEach(([k,v])=>e.add(new Option(v,k)));if(val!=null)e.value=val;return e};
    function pop(title,build){return sheet('<h3>'+esc(title)+'</h3><div class="ccPop"></div>',(w,close)=>build($('.ccPop',w),close))}
    const line=(p,t)=>el(p,'p',t,'mut');
    const group=p=>el(p,'div',null,'ccActions');
    const cash=x=>new Intl.NumberFormat('ar-EG',{maximumFractionDigits:2}).format(x);
    function table(p,head,rows){
      if(!rows.length)return line(p,'لا توجد سجلات مطابقة');
      const t=el(el(p,'div',null,'opsScroll'),'table');const h=el(t,'tr');head.forEach(x=>el(h,'th',x));
      rows.forEach(r=>{const tr=el(t,'tr');r.forEach(x=>el(tr,'td',x??'—'))})
    }
    function graph(p,entries,label,unit){
      const div=el(p,'div',null,'ccGraph');const max=Math.max(1,...entries.map(x=>Number(x[1])||0));
      const out=el(p,'small',label+' · '+(entries.length?entries.length+' قراءة':'لا توجد قراءات'));
      entries.forEach(([at,v])=>{const title=fmtStamp(at)+' · '+v+' '+unit;const b=action(div,'',()=>{out.textContent=title},'ccBar');b.style.height=Math.max(3,+v/max*100)+'%';b.title=title;b.setAttribute('aria-label',title);b.onfocus=b.onmouseenter=()=>out.textContent=title})
    }
    function sorted(groups){
      const pending=new Set(S.fb.filter(f=>!f.handled).map(f=>f.device_id));for(const [ref,c] of items('case')){const f=S.fb.find(x=>String(x.id)===ref);if(f&&c.priority==='urgent'&&!f.handled)pending.add(f.device_id)}
      const score=g=>{
        const last=Math.max(0,...g.devices.map(stamp));const connected=g.devices.some(online),expired=g.plans.some(l=>licState(l)==='expired');
        const key=g.plans[0]?.id||g.devices[0]?.id;
        return {g,last,key,priority:connected?0:g.devices.some(d=>pending.has(d.id))?1:g.plans.some(soon)?2:last>Date.now()-day?3:expired?5:4}
      };
      return [...groups.values()].map(score).sort((a,b)=>(sort==='recent'?b.last-a.last:sort==='pinned'?Number(!!get('favorite',b.key))-Number(!!get('favorite',a.key)):0)||a.priority-b.priority||b.last-a.last||String(a.key).localeCompare(String(b.key))).map(r=>r.g)
    }
    function clientTools(filter,draw){
      sort=prefs.sort||'smart';
      const bar=group(filter.parentElement);filter.after(bar);action(bar,'التجديد الجماعي',renew60);
      const sel=select(bar,[['smart','المتصلون أولًا'],['recent','الأحدث اتصالًا'],['pinned','المفضلة أولًا']],sort,'ترتيب العملاء');
      sel.onchange=()=>{sort=sel.value;draw();pref({sort}).catch(err)};
      action(bar,'المتصلون الآن · '+S.dev.filter(online).length+' جهاز',()=>{filter.value='online';draw()});
      action(bar,'إلغاء الفلتر',()=>{filter.value='';draw()})
    }
    function decorate(box,head,plans,devices,title){
      const live=devices.filter(online),last=[...devices].sort((a,b)=>stamp(b)-stamp(a))[0],l=plans.find(l=>licState(l)==='active')||plans[0],key=plans[0]?.id||last?.id;
      const active=l&&licState(l)==='active',trial=devices.some(d=>trialState(d)==='active');
      box.classList.add('ccPerson');box.dataset.online=live.length?'yes':'no';head.replaceChildren();
      const wrap=el(head,'span',null,'ccName');
      el(wrap,'b',(get('favorite',key)?'★ ':'')+title);el(wrap,'small',devices.length+' جهاز · '+(last?platformName(last.platform)+' · '+(last.app_version||'—')+' · '+ago(last.last_seen):'بدون جهاز'));
      const tags=el(head,'span',null,'ccTags');el(tags,'span',live.length?'● متصل الآن':'غير متصل',live.length?'ccLive':'ccMuted');
      if(active||trial||l)el(tags,'span',active?'Pro · نشط':trial?'تجربة':licState(l)==='expired'?'منتهي':licState(l)==='new'?'جديد':'موقوف',active?'ccGold':trial?'ccPurple':'ccRed');
      if(plans.some(soon))el(tags,'span','تجديد قريب','ccGold');
      const unread=S.fb.filter(f=>!f.handled&&devices.some(d=>d.id===f.device_id));
      if(unread.length)el(tags,'span','وارد '+unread.length,'ccRed');
      const bar=group(box);
      action(bar,'ملف العميل',()=>profile(plans,devices,title,key),'btn sm pri');
      if(last)action(bar,'رسالة',()=>msgSheet(last));
      if(l){action(bar,'تجديد',()=>renewal(l));action(bar,'الصلاحيات',()=>featSheet(l))}
      action(bar,get('favorite',key)?'إلغاء التثبيت':'☆ تثبيت',async()=>{await save('favorite',key,get('favorite',key)?null:true);render()});
      if(l?.expires_at){line(box,'موعد الانتهاء · '+fmtStamp(l.expires_at));const start=Date.parse(l.activated_at),end=Date.parse(l.expires_at);if(start<end){const m=el(box,'progress');m.max=end-start;m.value=Math.max(0,end-Date.now());m.title='المدة المتبقية'}}
    }
    function profile(plans,devices,title,key){
      recent=[key,...recent.filter(x=>x!==key)].slice(0,8);
      pop(title,(p,close)=>{
        const ids=devices.map(d=>d.id);
        for(const l of plans){action(p,PLANS[l.plan]||'الاشتراك',()=>detailLicense(l));if(l.customer_phone)action(p,'نسخ رقم التواصل',()=>copy(l.customer_phone))}
        for(const d of devices)action(p,platformName(d.platform)+' · '+deviceStatus(d)+' · '+(d.app_version||'—'),()=>detailDevice(d));
        if(data.now)line(p,'مشاهدة الشهر · '+devices.reduce((s,d)=>s+Number(data.monthUsage?.[d.id]||0),0)+' دقيقة');
        el(p,'h4','المدفوعات المسجلة');const money=el(p,'div',null,'ccMoney');
        table(money,['التاريخ','الخطة','المبلغ','الحالة'],(data.paid||[]).filter(r=>ids.includes(r[0])).map(r=>[r[1],r[5],cash(r[2])+' '+r[3],({paid:'محصل',pending:'معلق',void:'ملغي'})[r[4]]]));
        el(p,'h4','سجل التمديد المرصود');table(p,['الإجراء','الانتهاء السابق','الجديد'],(data.renewals||[]).filter(r=>plans.some(l=>l.id===r[0])).map(r=>r.slice(1).map(fmtStamp)));
        el(p,'h4','محادثات وتقييمات');S.fb.filter(f=>ids.includes(f.device_id)).slice(0,10).forEach(f=>action(p,fmtStamp(f.created_at)+' · '+(f.comment||'★ '+f.rating),()=>detailFeedback(f)));
        const note=input(p,'ملاحظة داخلية للإدارة',get('note',key)?.text||'');note.maxLength=800;
        action(p,'حفظ الملاحظة',async()=>{await save('note',key,{text:note.value});close();toast('تم الحفظ')})
      })
    }
    function notifications(){
      const result=[];const add=(id,title,tab,fn)=>result.push({id,title,tab,fn:fn||(()=>jump(tab))});
      S.fb.filter(f=>!f.handled).forEach(f=>add('f'+f.id,'رسالة · '+sender(f),'support',()=>detailFeedback(f)));
      S.lic.filter(l=>!l.test_archive_61&&soon(l)).forEach(l=>add('l'+l.id+l.expires_at,'تجديد · '+(l.customer_name||shortId(l.id))+' · '+fmtDate(l.expires_at),'codes',()=>detailLicense(l)));
      S.lic.filter(l=>Date.parse(l.activated_at)>Date.now()-day).forEach(l=>add('a'+l.id,'تفعيل جديد · '+(l.customer_name||shortId(l.id)),'clients',()=>detailLicense(l)));
      (data.campaigns||[]).forEach(c=>{if(!c.cancelled&&Date.parse(c.ends_at)<Date.now()&&Date.parse(c.ends_at)>Date.now()-7*day)add('c'+c.campaign,'انتهت حملة · '+(c.caption||shortId(c.campaign)),'adsLab');if(c.impressions>=100&&c.clicks/c.impressions<.01)add('weak'+c.campaign,'تفاعل أقل من ١٪ · '+(c.caption||shortId(c.campaign)),'adsLab')});
      (data.paid||[]).filter(r=>r[4]==='pending').forEach(r=>add('p'+r.slice(0,4).join('/'),'تحصيل معلق · '+r[1],'revenue'));
      items('task').filter(([,t])=>!t.done&&(!t.at||Date.parse(t.at)<Date.now()+day)).forEach(([id,t])=>add('task'+id,'مهمة · '+t.title,'agenda'));
      if(report?.previous?.minutes>0&&report.current.minutes!=null&&report.current.minutes<report.previous.minutes*.8)add('drop'+report.current.until,'المشاهدة أقل بأكثر من ٢٠٪ عن الفترة السابقة · اليوم غير مكتمل','insights');
      return result.filter(x=>!prefs.quiet?.includes(x.tab)&&!(get('alert',x.id)?.until>Date.now())).sort((a,b)=>Number(!!get('alert',b.id)?.pin)-Number(!!get('alert',a.id)?.pin))
    }
    function alertBox(){
      pop('مركز التنبيهات',(p,close)=>{
        const draw=()=>{p.replaceChildren();const rows=notifications();
        line(p,'قراءة التنبيه لا تغيّر حالة الرسالة الأصلية. يتم تحديث القائمة عند المزامنة.');
        const bar=group(p);
        action(bar,'قراءة الكل',async()=>{const ids=rows.map(r=>r.id);await pref({seen:[...new Set([...(prefs.seen||[]),...ids])].slice(-150)});draw();counter()});
        action(bar,'خيارات التنبيه',preferences);
        if(!rows.length)line(p,'لا توجد إجراءات عاجلة الآن');
        rows.forEach(r=>{
          const c=card(p,(prefs.seen?.includes(r.id)?'':'● ')+r.title),a=group(c);
          action(a,'فتح',async()=>{await pref({seen:[...new Set([...(prefs.seen||[]),r.id])].slice(-150)});close();counter();r.fn()});
          action(a,'تأجيل ساعة',async()=>{await save('alert',r.id,{until:Date.now()+3600000});draw();counter()});
          action(a,get('alert',r.id)?.pin?'فك التثبيت':'تثبيت',async()=>{await save('alert',r.id,{pin:!get('alert',r.id)?.pin});draw()});
          action(a,'مهمة',()=>task(r.title))
        })};draw()
      })
    }
    function counter(){const b=$('#ccBell');if(b)b.textContent='التنبيهات · '+notifications().filter(x=>!prefs.seen?.includes(x.id)).length}
    function task(title=''){
      pop('تذكير جديد',(p,close)=>{const t=input(p,'عنوان المهمة',title),at=input(p,'موعد التذكير','','datetime-local');t.maxLength=180;
        action(p,'حفظ المهمة',async()=>{if(!t.value.trim())return toast('اكتب عنوان المهمة');await save('task',String(Date.now()),{title:t.value.trim(),at:at.value?new Date(at.value).toISOString():null,done:false});close();toast('تمت إضافة المهمة');counter();if(S.tab==='agenda')render()})})
    }
    function agenda(v){
      v.replaceChildren();const c=card(v,'مهامي وتقويم التجديدات');action(c,'＋ مهمة جديدة',()=>task(),'btn pri');
      const rows=items('task').map(([id,t])=>({...t,id}));S.lic.filter(l=>l.expires_at&&licState(l)==='active').forEach(l=>rows.push({title:'تجديد · '+(l.customer_name||shortId(l.id)),at:l.expires_at,fn:()=>detailLicense(l)}));
      (data.campaigns||[]).filter(c=>Date.parse(c.ends_at)>Date.now()&&!c.cancelled).forEach(c=>rows.push({title:'نهاية حملة · '+(c.caption||shortId(c.campaign)),at:c.ends_at,fn:()=>jump('adsLab')}));
      const date=input(c,'تصفية حسب التاريخ','','date'),tasks=new Set(),multi=group(c),out=el(c,'div');
      action(multi,'تحديد كل المهام',()=>{out.querySelectorAll('input[type=checkbox]').forEach(b=>{b.checked=true;tasks.add(b.value)})});
      action(multi,'مسح التحديد',()=>{tasks.clear();draw()});
      action(multi,'حذف المهام المحددة',async()=>{
       if(!tasks.size)return toast('حدّد مهمة');
       const chosen=rows.filter(t=>!t.fn&&tasks.has(t.id));
       if(!confirm('حذف '+chosen.length+' من مهامك؟\n'+chosen.map(t=>t.title).join('\n')))return;
       try{for(const t of chosen)await save('task',t.id,null)}finally{render()}
      });
      const draw=()=>{out.replaceChildren();rows.sort((a,b)=>Number(!!a.done)-Number(!!b.done)||(Date.parse(a.at)||0)-(Date.parse(b.at)||0)).filter(t=>!date.value||t.at&&new Date(t.at).toLocaleDateString('sv-SE')===date.value).forEach(t=>{
        const item=card(out,(t.done?'✓ ':'')+t.title);
        if(!t.fn){const b=input(item,'تحديد '+t.title,t.id,'checkbox');b.checked=tasks.has(t.id);b.onchange=()=>b.checked?tasks.add(t.id):tasks.delete(t.id);item.prepend(b)}line(item,t.at?fmtStamp(t.at):'بدون موعد');
        if(t.fn)action(item,'التفاصيل',t.fn);else action(item,t.done?'تراجع':'تم الإنجاز',async()=>{await save('task',t.id,{...t,done:!t.done});render()})});if(!out.children.length)line(out,'لا توجد مهام بهذا التاريخ')};date.onchange=()=>{tasks.clear();draw()};draw()
    }
    function finance(v){
      v.replaceChildren();const c=card(v,'المالية · حركة الأموال');c.classList.add('ccMoney');
      const r=data.money||[],ccy=[...new Set(r.map(x=>x.currency))];
      const labels={expense:'مصروف',affiliate:'عمولات',subscription:'اشتراك',sponsor:'رعاية',adsense:'AdSense',admob:'AdMob'};
      const head=['العملة','المصدر','الحالة','اليوم','٧ أيام','الشهر','الشهر السابق'];
      const rows=r.map(x=>[x.currency,labels[x.source]||x.source,x.state==='paid'?'مُثبت':'معلّق',x.day,x.week,x.month,x.prior]);
      for(const cur of ccy){
        const paid=r.filter(x=>x.state==='paid'&&x.currency===cur);
        if(paid.length)rows.push([cur,'صافي','مُثبت',...['day','week','month','prior'].map(k=>paid.some(x=>x[k]!=null)?paid.reduce((s,x)=>s+(x.source==='expense'?-1:1)*Number(x[k]||0),0).toFixed(2):null)])
      }
      table(c,head,rows);
      const tools=group(c);action(tools,'تسجيل حركة',()=>jump('revenue'));
      action(tools,'Excel · CSV',()=>download('grinta-finance.csv','\ufeff'+[head,...rows].map(r=>r.map(x=>'"'+String(x??'').replace(/"/g,'""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8'));
      action(tools,'طباعة / PDF',()=>window.print());
      line(c,'الدفع المؤكد فقط يدخل الصافي. العملات مستقلة. لا تشمل النتائج تكلفة نقرة تقديرية.');
      const metrics=card(v,'مؤشرات الاشتراك');
      const co=data.retention;
      line(metrics,co?.total?'فقد التراخيص منذ أول الشهر · '+cash(co.lost/co.total*100)+'٪ من '+co.total+' · تجديد المستحق '+(co.due?cash(co.extended/co.due*100)+'٪':'لا توجد استحقاقات'):'يبدأ قياس الفقد والتجديد من أول لقطة مكتملة لبداية الشهر.');metrics.classList.add('ccMoney');
      const month=new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Cairo'}).format(new Date()).slice(0,7);
      const paying=(data.paid||[]).filter(a=>a[4]==='paid'&&a[0]&&a[1].startsWith(month));
      const recurrence=[];
      for(const cur of ccy){
        const subset=paying.filter(a=>a[3]===cur);
        const n=new Set(subset.map(x=>x[0])).size;
        const active=new Map();
        for(const a of data.paid||[]){if(a[4]!=='paid'||a[3]!==cur||!a[0])continue;const l=licOf(S.dev.find(d=>d.id===a[0])||{});if(!l||active.has(l.id)||licState(l)!=='active'||!['month','year','week'].includes(l.plan)||!l.activated_at||a[1]<l.activated_at.slice(0,10))continue;
          active.set(l.id,a[2]*(l.plan==='year'?1/12:l.plan==='week'?52/12:1))
        }
        const customerIds=new Set(subset.map(x=>{const l=licOf(S.dev.find(d=>d.id===x[0]));return l?.customer_phone?.replace(/\D/g,'')||l?.id||x[0]}));
        recurrence.push([cur,n,customerIds.size?cash(subset.reduce((s,x)=>s+Number(x[2]),0)/customerIds.size):'—',n?cash(subset.reduce((s,x)=>s+Number(x[2]),0)/n):'—',active.size?cash([...active.values()].reduce((a,b)=>a+b,0)):'—'])
      }
      table(metrics,['العملة','أجهزة دفعت هذا الشهر','متوسط العميل الدافع','متوسط الجهاز','مكافئ شهري تقديري'],recurrence);
      line(metrics,'العميل الدافع يُجمع حسب هاتف الترخيص الحالي ثم الترخيص أو الجهاز. القيمة الشهرية تقدير من آخر دفع مرتبط بجهاز له ترخيص دوري نشط منذ التفعيل، مع تحويل الأسبوعي والسنوي لمكافئ شهري. لا تثبت التجديد التلقائي.');
      const renewed=new Set((data.renewals||[]).filter(x=>x[1].startsWith(month)).map(x=>x[0]));
      const ended=S.lic.filter(l=>licState(l)==='expired'&&l.expires_at?.startsWith(month)&&!renewed.has(l.id));
      line(metrics,'تمديدات مرصودة هذا الشهر · '+renewed.size+' ترخيص. منتهية هذا الشهر بلا تمديد مرصود · '+ended.length+' . يبدأ رصد التمديد من '+(data.coverage?fmtStamp(data.coverage.start):'تفعيل الخدمة')+'. لا يُعتبر انتهاء الترخيص وحده فقدًا مؤكدًا للعميل.')
    }
    function ads(v){
      v.replaceChildren();const c=card(v,'أداء الحملات · مقارنة A / B');
      action(c,'إنشاء حملة أو معاينة',()=>composeSpot(S.dev.map(d=>String(d.id)),false),'btn pri');
      const list=data.campaigns||[];if(!list.length)return line(c,'لا توجد حملات مقاسة حتى الآن');
      const opts=list.map(x=>[x.campaign,(x.caption||shortId(x.campaign)).slice(0,42)+' · '+fmtDate(x.starts_at)]);
      const g=group(c),a=select(g,opts,null,'حملة أ'),b=select(g,opts,opts[1]?.[0]||opts[0][0],'حملة ب'),result=el(c,'div');
      function draw(){result.replaceChildren();const selected=list.filter(x=>x.campaign===a.value||x.campaign===b.value);
        table(result,['الحملة','الظهور','الوصول','التفاعل','النسبة','تكلفة محسوبة','صافي تقديري'],selected.map(x=>[x.caption||shortId(x.campaign),x.impressions,x.reach,x.clicks,x.impressions?cash(x.clicks/x.impressions*100)+'٪':'—',x.cpc!=null?cash(x.cpc*x.clicks)+' '+x.ccy:'—',x.income!=null&&x.cpc!=null?cash(x.income-x.clicks*x.cpc)+' '+x.ccy:'—']));
        line(result,'مقارنة وصفية لحملتين. اختَر جمهورين متكافئين وفترة موحدة. التفاعل هنا يخص إعلانات الشاشة فقط.');
        for(const x of selected){
          const box=card(result,x.caption||shortId(x.campaign));const dist=(data.distribution||[]).filter(y=>y.campaign===x.campaign).sort((a,b)=>b.clicks-a.clicks||b.views-a.views);
          table(box,['المنصة','الساعة بالقاهرة','الظهور','النقرات'],dist.slice(0,5).map(y=>[y.platform,y.hr,y.views,y.clicks]));
          line(box,'أعلى الفترات بالنقرات خلال ٩٠ يومًا · حد التكلفة يُفحص كل دقيقة. وصول الحد يوقف الحملة، وقد يتأخر التنفيذ حتى المزامنة.');
          action(box,'ضبط الميزانية',()=>pop('ميزانية الحملة',(p,close)=>{
            const cur=select(p,[['EGP','جنيه مصري'],['USD','دولار']],x.ccy||'EGP','العملة');
            const inputs=['سعر التفاعل','حد الإيقاف','دخل الحملة حسب تقريرك'].map((name,i)=>{el(p,'label',name);const field=input(p,name,[x.cpc,x.cap,x.income][i]??'','number');field.min=i===1?'0.01':'0';field.step='0.01';field.required=i!==2;return field});
            action(p,'حفظ حد الإيقاف',async()=>{if(inputs.some(i=>!i.reportValidity())||!confirm('تفعيل الإيقاف التلقائي عند بلوغ التكلفة؟'))return;
              await save('budget',x.campaign,{ccy:cur.value,cpc:+inputs[0].value,cap:+inputs[1].value,income:inputs[2].value===''?null:+inputs[2].value});close();load()});
            if(x.cap)action(p,'إزالة الحد',async()=>{await save('budget',x.campaign,null);close();load()})
          }))
        }
      }
      a.onchange=b.onchange=draw;draw()
    }
    function avatarComposer(v,base,draft){
      const box=card(v,'إرسال إشعار على أفاتار جرينتا');
      box.id='avatar-composer';
      line(box,'للمشاهدين على إصدار 6.0.13 فأحدث عند المزامنة. ده إعلان عام للنسخة المختارة، ما تكتبش بيانات شخصية أو أكواد اشتراك.');
      const tiers={pro:'Pro فقط',free:'Free فقط',both:'Pro وFree معًا'};
      const destinations={message:'عرض رسالة',movie:'فيلم بالاسم',show:'مسلسل بالاسم',channel:'قناة بالاسم',account:'إضافة اشتراك',inbox:'محادثة الدعم الفني',home:'الرئيسية',live:'البث المباشر',vod:'الأفلام',series:'المسلسلات',library:'المكتبة',matches:'المباريات',radio:'الراديو',search:'البحث'};
      const fields=el(box,'div');fields.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px';
      function field(label){
       const l=el(fields,'label',label);l.style.cssText='display:grid;gap:6px;min-width:0;align-content:start';return l
      }
      const title=input(field('عنوان الإشعار'),'مثلاً · حلقة جديدة نزلت');title.maxLength=80;title.id='avatar-title';
      const tier=select(field('مين يستلم الإشعار؟'),[['','اختار النسخة'],...Object.entries(tiers)],'','نسخة المشاهد');tier.id='avatar-tier';
      const dest=select(field('عند الضغط يفتح'),Object.entries(destinations),'message','وجهة الإشعار');dest.id='avatar-dest';
      const duration=select(field('مدة الإتاحة'),[['1','ساعة'],['6','٦ ساعات'],['24','يوم'],['72','٣ أيام'],['168','أسبوع']],'24','مدة الإتاحة');
      const details=el(box,'label','نص الرسالة');details.style.cssText='display:grid;gap:6px;margin-top:12px';
      const body=el(details,'textarea');body.maxLength=600;body.rows=3;body.id='avatar-body';body.placeholder='اكتب الرسالة اللي هتظهر بعد الضغط';
      const nameBox=el(box,'label','الاسم زي ما هو في مكتبة المشاهد');nameBox.style.marginTop='12px';
      const name=input(nameBox,'اسم الفيلم أو المسلسل أو القناة');name.maxLength=150;name.id='avatar-name';
      const preview=el(box,'div');preview.style.cssText='padding:15px;margin:14px 0;border-radius:16px;background:#68889718;border-inline-start:4px solid #35bbab;overflow-wrap:anywhere';
      const small=el(preview,'small'),headline=el(preview,'strong'),description=el(preview,'div');
      headline.style.cssText='display:block;font-size:1.12em;margin:5px 0';description.style.whiteSpace='pre-wrap';
      const hint=line(box,'');hint.setAttribute('role','status');
      const named=()=>['movie','show','channel'].includes(dest.value);
      function update(){
       details.style.display=dest.value==='message'?'grid':'none';nameBox.style.display=named()?'block':'none';
       small.textContent='معاينة · '+(tiers[tier.value]||'اختار النسخة')+' · '+destinations[dest.value];
       headline.textContent=title.value.trim()||'عنوان الإشعار';
       description.textContent=named()?name.value.trim():dest.value==='message'?body.value.trim():'';
       const c=base.controls||{},off=['Pro','Free'].filter(t=>(tier.value==='both'||tier.value===t.toLowerCase())&&[c.guide,c.aiBubble,c['ai'+t],c['avatar'+t]].includes(false));
       hint.textContent=off.length?'الأفاتار مقفول في '+off.join(' و')+' حسب الإعدادات المحفوظة. فعّله واحفظ الإعدادات الأول.':named()?'هنبحث بالاسم في اشتراك المشاهد. لو فيه أكتر من نتيجة هيختار منها.':'الإشعار مستقل عن حفظ إعدادات الرئيسية.';
       return off.length===0
      }
      for(const f of [title,tier,dest,body,name])f.addEventListener('input',update);
      update();
      let busy=false;
      const list=()=>Array.isArray(base.avatarNotices)?base.avatarNotices.filter(a=>a&&a.until>Date.now()):[];
      async function persist(rows){
       if(busy)return;
       busy=true;
       try{
        const next={...base,avatarNotices:rows};
        if(demo)S.set.support={...S.set.support,studio4:next};
        else await saveSupportPatch({studio4:next},{studio4:JSON.stringify(base)});
        base.avatarNotices=rows;draft.avatarNotices=rows;draw();
       }finally{busy=false}
      }
      action(box,demo?'تجربة إرسال الإشعار':'إرسال الإشعار',async()=>{
       if(busy||!update())return;
       if(!tier.value||!title.value.trim()||(named()&&!name.value.trim())||(dest.value==='message'&&!body.value.trim()))return toast('اكتب العنوان وحدّد النسخة وكمّل بيانات الوجهة');
       if(list().length>=12)return toast('اسحب إشعار قديم قبل إضافة إشعار جديد');
       const now=Date.now(),a={id:crypto.randomUUID(),title:title.value.trim(),tier:tier.value,dest:dest.value,value:named()?name.value.trim():dest.value==='message'?body.value.trim():'',until:now+Number(duration.value)*3600000};
       if(!confirm((demo?'تجربة فقط · ':'إرسال إلى ')+tiers[a.tier]+'؟\n'+a.title+'\n'+destinations[a.dest]+(a.value?' · '+a.value:'')+'\nلمدة '+duration.value+' ساعة'))return;
       await persist([a,...list()]);title.value=body.value=name.value=tier.value='';update();
       toast(demo?'اتحفظ في المعاينة فقط':'تم نشر الإشعار للمزامنة');
      },'btn pri');
      const current=el(box,'div');current.id='avatar-active';
      function draw(){
       current.replaceChildren();el(current,'h4','الإشعارات المتاحة حاليًا');
       if(!list().length)line(current,'مفيش إشعارات يدوية نشطة.');
       for(const a of list()){
        const item=el(current,'div');item.style.cssText='padding:12px 0;border-top:1px solid #8997b744;overflow-wrap:anywhere';
        el(item,'strong',a.title);line(item,tiers[a.tier]+' · '+destinations[a.dest]+' · ينتهي '+new Date(a.until).toLocaleString('ar-EG'));
        if(a.value)el(item,'p',a.value);
        action(item,'سحب الإشعار',async()=>{if(!busy&&confirm('سحب «'+a.title+'» عند المزامنة القادمة؟')){await persist(list().filter(x=>x.id!==a.id));toast('تم سحب الإشعار')}});
       }
      }
      draw();
    }

    function studio4(v){
      const box=card(v,'GRINTA Studio · الوصول السريع');
      el(box,'p','اختر حتى ٦ اختصارات بالترتيب المطلوب. تظهر الخدمات المتاحة فقط عند مزامنة الجهاز.');
      const base=S.set.support?.studio4||{}, draft=JSON.parse(JSON.stringify(base));
      const labels={search:'بحث',live:'مباشر',library:'المكتبة',radio:'الراديو',devotional:'إسلاميات',favorites:'المفضلة',market:'سوق جرينتا',vod:'أفلام',series:'مسلسلات',matches:'الرياضة'};
      avatarComposer(v,base,draft);box.before(v.querySelector("#avatar-composer"));
      const ctrl=draft.controls||={};
      const options=el(box,'details');el(options,'summary','المزايا والخصوصية · كل الأجهزة');
      for(const [key,label] of Object.entries({filmCast:'طاقم العمل وصور الممثلين',filmTrailer:'زر الإعلان الرسمي',filmMatch:'تقدير توافق الذوق لكل ملف',filmVotes:'عدد أصوات TMDB على البوستر',filmSimilar:'الأعمال المشابهة المتاحة',taste:'ترشيحات شخصية حسب ذوق الملف',handoff:'قائمة الأفلام المشتركة عبر الأجهزة',adaptive:'خفض الجودة عند تكرار التقطيع في HLS التلقائي',voice:'البحث الصوتي بموافقة المشاهد على الأجهزة الداعمة',pairqr:'عرض رمز الربط على التلفزيون كرمز QR',finder:'اختار فيلم · فلاتر اللغة والمدة والنوع والتقييم',resume:'مشاركة موضع التشغيل بين الأجهزة المرتبطة بموافقة المشاهد',form:'حصيلة الفريق والمواجهات السابقة',rewards:'نجوم إكمال قصص الأطفال على الجهاز',visual:'التصميم المحسّن للشاشات',picks:'الترشيحات حسب القائمة وتقدّم المشاهدة',smart:'التخصيص المحلي للرئيسية',young:'فيديوهات قصص الأنبياء للأطفال · وضع الأطفال وقسم القرآن وشرائح التعريف',sports:'إظهار المركز الرياضي ومركز الفريق على أجهزة المشاهدين',player:'سرعة الفيديو ومؤقت النوم',guide:'مساعد جرينتا · التشغيل الرئيسي',sync:'ربط التفضيلات ومزامنة القنوات',counts:'السماح بإحصاءات اختيارية'})){
        const l=el(options,'label',label);const cb=el(l,'input');cb.type='checkbox';cb.checked=ctrl[key]!==false;
        cb.onchange=()=>{ctrl[key]=cb.checked;settingsDirty=true;avatarState()};
      }
      el(options,'p','التفعيل يتيح الميزة دون تغيير اشتراك العميل أو موافقته. فصل الحساب يظل متاحًا.');
      const ai=el(box,'fieldset');el(ai,'legend','GRINTA AI · صلاحيات المساعد');
      el(ai,'p','حدّد النسخ اللي يظهر فيها أفاتار جرينتا وتنبيهاته. إخفاء الأفاتار لا يمنع فتح المساعد من الرئيسية.');
      const avatar=el(ai,'fieldset');el(avatar,'legend','ظهور أفاتار جرينتا · 6.0.12 فأحدث');
      const status=el(avatar,'p');status.setAttribute('role','status');
      function avatarState(){
       const editions=['Pro','Free'].filter(t=>ctrl['avatar'+t]!==false&&ctrl['ai'+t]!==false&&ctrl.guide!==false&&ctrl.aiBubble!==false);
       status.textContent=editions.length===2?'يظهر في النسختين':editions.length?'يظهر في '+editions[0]+' فقط':'الأفاتار مخفي في النسختين';
      }
      for(const tier of ['Pro','Free']){
       const row=el(avatar,'label',tier==='Pro'?'النسخة المدفوعة · Pro':'النسخة العادية · Free');
       row.style.cssText='display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border:1px solid #8997b755;border-radius:12px;margin:7px 0';
       const key='avatar'+tier,cb=el(row,'input');cb.type='checkbox';cb.dataset.avatar=tier;cb.checked=ctrl[key]!==false;
       cb.onchange=()=>{ctrl[key]=cb.checked;settingsDirty=true;avatarState()};
      }
      avatarState();
      el(avatar,'small','لازم المساعد والظهور العام يكونوا مفعّلين. الاختيارات تتطبّق عند المزامنة بعد حفظ إعدادات الرئيسية والمزايا.');
      for(const [key,label] of Object.entries({aiFree:'إتاحة المساعد في Free',aiPro:'إتاحة المساعد في Pro',aiBubble:'ظهور الأفاتار العام · كل النسخ',aiFilms:'اقتراح أفلام من المكتبة',aiSeries:'اقتراح مسلسلات قصيرة',aiSport:'مواعيد المباريات والقنوات الناقلة',aiQuality:'اقتراح تغيير الجودة بعد تأكيد المشاهد',aiResume:'الاستكمال من السجل والمزامنة المصرح بها'})){
       const row=el(ai,'label',label);row.style.display='block';
       const cb=el(row,'input');cb.type='checkbox';cb.checked=ctrl[key]!==false;
       cb.onchange=()=>{ctrl[key]=cb.checked;settingsDirty=true;avatarState()};
      }
      el(ai,'small','إيقاف مساعد جرينتا الرئيسي يوقف كل الصلاحيات. المساعد كتابي. إدارة النسخة والعميل من خدمات Free وPro على الأجهزة المدعومة. احفظ إعدادات الرئيسية والمزايا للمزامنة.');
      const scoped=el(options,'fieldset');el(scoped,'legend','اختبار فيديوهات الأطفال لإصدار محدد · ١٥ دقيقة');
      const activeGate=Date.parse(draft.storyRelease?.until)>Date.now()?draft.storyRelease:{};
      const build=input(scoped,'رقم الإصدار مثل 4.2.5',activeGate.version||'');
      const policy=menu(scoped,{normal:'الإعداد المعتاد',off:'إخفاء القسم والبطاقة',noslide:'إخفاء البطاقة فقط'},activeGate.mode||'normal',()=>{settingsDirty=true});
      build.oninput=()=>{settingsDirty=true};
      el(scoped,'p','يؤثر على كل أجهزة الإصدار المكتوب من 4.2.5 فأحدث. لا يفتح ميزة مغلقة ولا يغيّر الاشتراكات.');
      const adoption=card(v,'متابعة انتشار التحديث');
      const cohort=card(v,'تحويل التجربة وتكرار الدفع');
      const metrics=el(cohort,'div');
      const fillCohort=async()=>{
        if(demo){metrics.textContent='يتطلب اتصال الإدارة.';return}
        metrics.textContent='جارٍ المطابقة…';
        try{
          const x=await q(sb.rpc('grinta_cohort500',{}));
          if(!x||!Number.isInteger(x.eligible)||!Number.isInteger(x.buyers))throw Error();
          const ratio=(n,d)=>d?(100*n/d).toFixed(1)+'%':'لا توجد عينة';
          metrics.replaceChildren();
          table(metrics,['المؤشر','الأجهزة المؤهلة','النتيجة','النسبة'],[
            ['دفع خلال أول ٣٠ يومًا من التجربة',x.eligible,x.converted,ratio(x.converted,x.eligible)],
            ['دفع آخر خلال ٦٠ يومًا من أول دفعة',x.buyers,x.repeat,ratio(x.repeat,x.buyers)]
          ]);
          line(metrics,'حتى '+x.day+' بتوقيت القاهرة. تجارب مرصودة بدأت منذ ٣١ إلى ٦٠ يومًا دون دفع سابق، وأول دفع منذ ٦١ إلى ١٢٠ يومًا. نحسب دفعات الاشتراك المثبتة الموجبة المرتبطة بجهاز. تكرار الدفع في يوم لاحق لا يثبت تجديد نفس الباقة.');
        }catch(e){metrics.textContent='تعذر التحقق من سجل الدفع. راجع صلاحيات الإدارة.'}
      };
      action(cohort,'تحديث المؤشرات',fillCohort);fillCohort();
      if(!demo){
       const seen=S.dev.filter(d=>Date.parse(d.last_seen)>=Date.now()-7*86400000&&Date.parse(d.last_seen)<=Date.now()+60000);
       const versions=new Map();
       for(const device of seen){
        const key=(device.platform||'غير معروف')+' · '+(device.app_version||'بدون إصدار');
        versions.set(key,(versions.get(key)||0)+1)
       }
       line(adoption,'أجهزة ظهرت خلال آخر ٧ أيام في بيانات اللوحة · '+seen.length);
       if(seen.length)table(adoption,['المنصة والإصدار','الأجهزة','الحصة'],Array.from(versions).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([k,n])=>[k,n,(100*n/seen.length).toFixed(1)+'%']));
       const active=S.lic.filter(x=>x.status==='active'&&x.expires_at&&Date.parse(x.expires_at)>Date.now()&&Date.parse(x.expires_at)<=Date.now()+7*86400000);
       const recent=new Set(seen.map(d=>d.license_id).filter(Boolean));
       line(adoption,'اشتراكات تنتهي خلال أسبوع · '+active.length+'، منها بلا نشاط جهاز خلال آخر أسبوع · '+active.filter(l=>!recent.has(l.id)).length);
       action(adoption,'مراجعة الاشتراكات',()=>jump('codes'))
      }else line(adoption,'يتطلب حساب الإدارة المتصل.');
      const stats=card(v,'استخدام الواجهة وجودة التشغيل · GRINTA');
      el(stats,'p','الأعداد تخص الأجهزة الموافقة فقط، حسب توقيت القاهرة. ضغطات الأقسام تختلف عن المشاهدات. تشغيل الفيديو والانتظار يخصان المشغل المرئي المدعوم في الويب. تُدمج الأحداث المتطابقة خلال ثانيتين.');
      const range=menu(stats,{'1':'اليوم','7':'٧ أيام','30':'٣٠ يومًا'},'7',report);
      const platforms=menu(stats,{'all':'كل المنصات',android:'Android',tizen:'Samsung',web:'ويب',ios:'iOS',webos:'webOS',lg:'LG',other:'أخرى'},'all',report);
      const chart=el(stats,'div');
      let seq=0;
      async function report(){
        const id=++seq;
        chart.textContent='جارٍ تحميل الأرقام…';
        if(demo){chart.textContent='الأرقام متاحة عند الاتصال بقاعدة البيانات.';return}
        try{
          const all=await q(sb.rpc('grinta_hub_stats41',{p_days:Number(range.value)}));
          if(id!==seq)return;
          const names={...labels,matches:'الرياضة',play:'بدء تشغيل فيديو',stall:'انتظار الفيديو',error:'خطأ فيديو',guide:'استخدام المساعد'};
          const totals={};for(const r of all)if(platforms.value==='all'||r.channel===platforms.value)totals[r.event]=(totals[r.event]||0)+Number(r.total);
          const list=Object.entries(totals).sort((a,b)=>b[1]-a[1]);chart.replaceChildren();
          if(!list.length)return el(chart,'p','لا توجد أحداث مسجلة في هذه الفترة لهذا الاختيار.');
          if(totals.play>0){
            const ratio=n=>(100*(n||0)/totals.play).toLocaleString('ar-EG',{maximumFractionDigits:1});
            el(chart,'p','لكل ١٠٠ بداية تشغيل مسجلة · انتظار '+ratio(totals.stall)+' · أخطاء '+ratio(totals.error));
            el(chart,'small','معدلات أحداث من الأجهزة المشاركة. قد يتكرر الحدث في نفس التشغيل. لا تقيس عدد المشاهدين أو نسبة نجاح التشغيل.')
          }
          for(const [key,n] of list){
            const line=el(chart,'div');el(line,'b',(names[key]||key)+' · '+n.toLocaleString('ar-EG'));
            const bar=el(line,'progress');bar.max=list[0][1];bar.value=n;bar.style.cssText='width:100%;accent-color:#26baa0;height:14px';bar.setAttribute('aria-label',names[key]||key)
          }
        }catch(e){if(id===seq)chart.textContent='تعذّر جلب البيانات. راجع الاتصال وصلاحيات الحساب.'}
      }
      action(stats,'تحديث الأرقام',report);report();

      function menu(parent,options,val,set){
        const list=el(parent,'select');for(const [id,name] of Object.entries(options))list.add(new Option(name,id));
        list.value=val;list.onchange=()=>set(list.value);return list;
      }
      const target=menu(box,{'free.tv':'Free · تلفزيون','pro.tv':'Pro · تلفزيون','free.touch':'Free · موبايل وويب','pro.touch':'Pro · موبايل وويب'},'free.tv',draw);
      const body=el(box,'div');
      function draw(){
        const [tier,screen]=target.value.split('.');
        const view=(draft[tier]||={})[screen]||={keys:Object.keys(labels).slice(0,6)};
        body.replaceChildren();
        for(const [key,name] of [['off','إخفاء الشريط'],['compact','حجم مضغوط'],['still','تقليل حركة الشريط']]){
          const label=el(body,'label',name);const cb=el(label,'input');cb.type='checkbox';cb.checked=!!view[key];cb.onchange=()=>{view[key]=cb.checked;settingsDirty=true};
        }
        el(body,'label','لون الأيقونات');menu(body,{rose:'وردي',mint:'نعناعي',sky:'سماوي'},view.accent||'rose',id=>{view.accent=id;settingsDirty=true});
        el(body,'h4','الترتيب من اليمين لليسار');
        view.keys.forEach((k,i)=>{
          const row=el(body,'div',null,'row');el(row,'b',(i+1)+' · '+labels[k]);
          if(i)action(row,'تقديم',()=>{view.keys.splice(i-1,0,...view.keys.splice(i,1));settingsDirty=true;draw()});
          action(row,'إزالة',()=>{view.keys.splice(i,1);settingsDirty=true;draw()});
        });
        if(view.keys.length<6)for(const [k,name] of Object.entries(labels))if(!view.keys.includes(k))action(body,'＋ '+name,()=>{view.keys.push(k);settingsDirty=true;draw()});
      }
      draw();
      action(box,'حفظ إعدادات الرئيسية والمزايا',async()=>{
        if(policy.value!=='normal'){
          if(!/^\d{1,3}\.\d{1,3}\.\d{1,4}$/.test(build.value.trim()))return toast('أدخل رقم الإصدار كاملًا');
          draft.storyRelease={version:build.value.trim(),mode:policy.value,until:new Date(Date.now()+900000).toISOString()}
        }else delete draft.storyRelease;
        if(!demo)await saveSupportPatch({studio4:draft},{studio4:JSON.stringify(base)});
        else S.set.support={...S.set.support,studio4:draft};
        settingsDirty=false;toast('تم حفظ إعدادات الرئيسية والمزايا');render()
      },'btn pri');
    }

    function features(v){
      v.replaceChildren();const c=card(v,'خدمات Free وPro');const base=S.set.support?.tierFeatures||{},draft=JSON.parse(JSON.stringify(base));for(const k of ['free','pro'])draft[k]||={};
      el(c,'p','«كمّل من جهاز تاني» و«ترشيحاتي» من 5.0.0. اختيارات «اختار فيلم» وما بعدها تتطلب 4.3.0 أو أحدث وتخضع للمفتاح العام وإمكانات المنصة. مشاركة التقدم تتطلب اشتراكًا نشطًا غير تجريبي. قصص الأنبياء للأطفال · من إصدار 4.2.6، يشمل الاختيار وضع الأطفال وقسم القرآن وبطاقة العرض. يلزم تفعيل قصص الأنبياء والمفتاح العام في GRINTA Studio. من 4.3.1 على LG وفي مشروع iOS، الفيديوهات المحلية لها اختصار في الرئيسية دون فتح مكتبة القصص الخارجية.');
      const compare=el(c,'div',null,'ccMatrix');
      ['الخدمة','Free','Pro'].forEach(t=>el(compare,'b',t));
      for(const [key,title] of FEATURES){
        el(compare,'span',title);
        for(const k of ['free','pro']){
          const check=input(compare,title+' '+k,'','checkbox');check.checked=draft[k][key]!==false;
          check.onchange=()=>{draft[k][key]=check.checked;settingsDirty=true;preview()}
        }
      }
      const notice=el(c,'div');notice.setAttribute('role','status');
      const view=el(c,'div');
      function preview(){
        notice.replaceChildren();
        const controls=S.set.support?.studio4?.controls||{};
        const deps={filmMatch:['taste','library','vod'],filmCast:['vod'],filmTrailer:['vod'],filmVotes:['library'],filmSimilar:['vod'],taste:['finder','library','vod'],handoff:['resume','finder','library','vod'],young:['stories'],finder:['library','vod'],form:['matches'],rewards:['young','stories']};
        const global={filmMatch:['taste'],taste:['finder','picks'],handoff:['sync','resume','finder','picks'],finder:['picks'],adaptive:['player'],form:['sports'],pairqr:['sync'],resume:['sync'],rewards:['young']};
        for(const k of ['free','pro']){
          const issues=[];
          for(const [id,name] of FEATURES){
            if(draft[k][id]===false)continue;
            const missing=(deps[id]||[]).filter(key=>draft[k][key]===false).map(key=>FEATURES.find(item=>item[0]===key)?.[1]||key);
            if(missing.length)issues.push(name+' يحتاج '+missing.join(' و'));
            if(controls[id]===false||(global[id]||[]).some(x=>controls[x]===false))issues.push(name+' موقوف من استوديو الرئيسية')
          }
          if(issues.length)line(notice,k.toUpperCase()+' · '+issues.join('، '))
        }
        view.replaceChildren();for(const tier of ['free','pro']){
          const changed=FEATURES.filter(([key])=>(draft[tier][key]!==false)!==(base[tier]?.[key]!==false));
          const affected=S.dev.filter(d=>{const l=licOf(d);if(tier==='free')return !l&&trialState(d)==='active'&&changed.length;return l&&licState(l)==='active'&&changed.some(([k])=>l.features?.[k]!==false&&!l.features?.['grant_'+k])});
          const tile=card(view,tier.toUpperCase()+' · '+affected.length+' جهاز محتمل التأثر');const bar=group(tile);
          FEATURES.filter(([k])=>draft[tier][k]!==false).forEach(([,t])=>el(bar,'span',t,'ccChip'));
          if(affected.length)action(tile,'الأجهزة المحتملة',()=>deviceList('حسب الترخيص والتجربة',affected))
        }
      }
      preview();line(c,'المعاينة تقريبية حسب الترخيص والتجربة وليست تأكيد تثبيت نسخة محددة. الاستثناءات من ملف العميل. لا يُرسل إشعار تلقائي عند تغيير الإعداد العام.');
      const rules=draft.rules60=Array.isArray(draft.rules60)?draft.rules60:[];
      const panel=card(c,'قواعد الإتاحة حسب النطاق');
      line(panel,'آخر قاعدة مطابقة تسري عند المزامنة. الاستثناءات الخاصة والمفاتيح الرئيسية تظل سارية. لا تطابق الدولة المجهولة قاعدة بلد محدد. الوقت بتوقيت جهازك.');
      const fields=el(panel,'div',null,'grid60');
      const feature=select(fields,FEATURES,null,'الميزة'),tier=select(fields,[['free','Free'],['pro','Pro']],null,'النسخة');
      const platform=select(fields,[['','كل المنصات'],['android','Android'],['ios','iOS'],['tizen','Samsung TV'],['webos','LG TV'],['web','ويب']],null,'المنصة');
      const country=input(fields,'الدولة مثل EG أو اتركها فارغة'),flag=select(fields,[['off','إخفاء'],['on','إتاحة']],null,'الإتاحة');
      country.maxLength=2;
      function timeField(label){const wrap=el(fields,'label',label);return input(wrap,label,'','datetime-local')}
      const start=timeField('البداية الاختيارية'),end=timeField('النهاية الاختيارية');
      const pending=el(panel,'div'),list=el(panel,'div');
      const describe=r=>[FEATURES.find(f=>f[0]===r.key)?.[1]||r.key,r.tier,r.platform||'الكل',r.country||'كل الدول',r.on?'إتاحة':'إخفاء',r.start?fmtStamp(r.start):'فورًا',r.end?fmtStamp(r.end):'دون نهاية'].join(' · ');
      function showRules(){
       list.replaceChildren();rules.forEach((r,i)=>{
        const row=el(list,'p',describe(r));action(row,'حذف من المسودة',()=>{rules.splice(i,1);settingsDirty=true;showRules();preview()});
       });
      }
      fields.oninput=()=>pending.replaceChildren();
      action(panel,'معاينة النطاق',()=>{
       pending.replaceChildren();
       const iso=e=>e.value?new Date(e.value).toISOString():'';
       const r={key:feature.value,tier:tier.value,platform:platform.value,country:country.value.trim().toUpperCase(),on:flag.value==='on',start:iso(start),end:iso(end)};
       if(r.country&&!/^[A-Z]{2}$/.test(r.country)||r.end&&Date.parse(r.end)<=Math.max(Date.now(),Date.parse(r.start)||0))return line(pending,'راجع رمز الدولة وتاريخ النهاية');
       line(pending,describe(r));
       action(pending,'إضافة للمسودة',()=>{if(rules.length>=100)return toast('الحد ١٠٠ قاعدة');rules.push(r);settingsDirty=true;pending.replaceChildren();showRules();preview()})
      });
      showRules();
      action(panel,'إعلان في شرائح الرئيسية',()=>jump('offers'));
      action(panel,'استثناء من ملف العميل',()=>jump('clients'));
      const at=input(c,'وقت التطبيق اختياري','','datetime-local');
      action(c,'حفظ أو جدولة',async()=>{
        if(!settingsDirty)return toast('لا توجد تغييرات');
        if(at.value&&Date.parse(at.value)<=Date.now())return toast('اختر وقتًا في المستقبل');
        if(!confirm(at.value?'جدولة هذه التغييرات؟':'تطبيق الاختيارات على النسختين؟'))return;
        if(!demo&&at.value)await save('release',String(Date.now()),{at:new Date(at.value).toISOString(),base,features:draft});
        else if(!demo){await save('prefs','lastFeatures',base);await saveSupportPatch({tierFeatures:draft},{tierFeatures:JSON.stringify(base)})}
        else S.set.support={...S.set.support,tierFeatures:draft};
        settingsDirty=false;toast(at.value?'تمت الجدولة':'تم الحفظ');await load()
      },'btn pri');
      const previous=get('prefs','lastFeatures');if(previous)action(c,'استعادة آخر إعداد يدوي',async()=>{if(!confirm('استعادة الإعداد السابق؟'))return;await saveSupportPatch({tierFeatures:previous},{tierFeatures:JSON.stringify(base)});settingsDirty=false;load()});
      for(const r of data.releases||[]){
        const item=card(c,fmtStamp(r.at_time)+' · '+({applied:'طُبّق',conflict:'تعارض مع تعديل أحدث',pending:'مجدول',cancelled:'ملغى'})[r.state]);
        if(r.state==='pending')action(item,'إلغاء الجدولة',async()=>{await save('release',r.id,null);load()});
        if(r.applied)line(item,'اتصل بعد التعديل '+S.dev.filter(d=>stamp(d)>Date.parse(r.applied)).length+' جهاز · لا يثبت تطبيق الإعداد')
      }
    }
    function live(v){
      v.replaceChildren();const c=card(v,'النشاط خلال آخر ساعة');
      line(c,'الجهاز المتصل أرسل إشارة خلال ٣ دقائق. يحدّث الخادم العينة كل دقيقة. وقت جلب بيانات اللوحة '+Math.round(S.latency||0)+' مللي ثانية.');
      graph(c,data.pulse||[],'اتصال الأجهزة','جهاز');
      const platforms=new Set(S.dev.map(d=>d.platform));
      table(c,['المنصة','متصل','أجهزة','تجربة نشطة','ترخيص نشط','دقائق ٧ أيام'],Array.from(platforms,platform=>{
        const a=S.dev.filter(d=>d.platform===platform);return [platform,a.filter(online).length,a.length,a.filter(d=>trialState(d)==='active').length,a.filter(d=>licState(licOf(d))==='active').length,data.platforms?.find(x=>x.platform===platform)?.minutes??'—']
      }));
      action(c,'عرض المتصلين',()=>deviceList('متصل الآن',S.dev.filter(online)));
      const list=card(v,'أحدث اتصالات الأجهزة');S.dev.slice(0,12).forEach(d=>action(list,devName(d)+' · '+ago(d.last_seen)+' · '+(d.app_version||'—'),()=>detailDevice(d)));
      line(list,'لا تتوفر إشارة لحظية مستقلة للتشغيل أو أعطال المشغل. الدقائق المرسلة لا تحدد من يشاهد الآن.')
    }
    function assistant(){
      pop('مساعد جرينتا · استعلامات محلية',(p,close)=>{
        line(p,'اسأل عن الأرقام المتاحة. الإجابات من قواعد بحث محلية دون إرسال بياناتك إلى نموذج خارجي.');
        const ask=input(p,'مثال · مين اشتراكه هينتهي الأسبوع ده؟','','search'),g=group(p),out=card(p,'ملخص اليوم');
        function answer(){
          const qn=norm(ask.value);out.replaceChildren();const show=(name,k)=>action(out,name,()=>{close();jump(k)});
          if(/هينته|ينته|تجديد|هيخلص/.test(qn)){
            const arr=S.lic.filter(l=>licState(l)==='active'&&daysLeft(l)!=null&&daysLeft(l)<=7);line(out,arr.length+' ترخيص خلال ٧ أيام');arr.forEach(l=>action(out,(l.customer_name||shortId(l.id))+' · '+fmtDate(l.expires_at),()=>detailLicense(l)))
          }else if(/منص|مشاهد/.test(qn)){line(out,'دقائق آخر ٧ أيام');table(out,['منصة','دقيقة'],(data.platforms||[]).map(x=>[x.platform,x.minutes]));show('المتابعة المباشرة','liveDesk')}
          else if(/بطل|غايب|غائب|انقطاع|متصل/.test(qn)){const off=!qn.includes('متصل');const rows=S.dev.filter(d=>off?stamp(d)>0&&stamp(d)<Date.now()-7*day:online(d));action(out,rows.length+' جهاز · '+(off?'آخر ظهور منذ أكثر من أسبوع':'متصل الآن'),()=>deviceList('نتائج الأجهزة',rows))}
          else if(/حول|تحويل|برو|فري/.test(qn)){const a=report?.current;line(out,a?.trials?a.converted+' من '+a.trials+' جهازًا من دفعة التجارب المؤهلة':'لم تتوفر دفعة مكتملة بعد');show('منهجية القياس','insights')}
          else if(/اعلان|حمل/.test(qn)){const m=new Date().toLocaleDateString('sv-SE',{timeZone:'Africa/Cairo'}).slice(0,7);const best=data.campaigns?.filter(c=>c.starts_at.slice(0,7)===m&&c.impressions).sort((a,b)=>b.clicks/b.impressions-a.clicks/a.impressions)[0];line(out,best?'أعلى تفاعل بين الحملات التي بدأت هذا الشهر · '+best.caption+' · '+best.clicks+' / '+best.impressions:'لا توجد حملة مؤهلة هذا الشهر');show('مقارنة الحملات','adsLab')}
          else if(/ربح|ارباح|دخل/.test(qn)){line(out,'الفروق حسب المصدر بين الشهر حتى الآن والشهر السابق كاملًا، ولا تثبت سببًا بمفردها.');const m=el(out,'div',null,'ccMoney');table(m,['المصدر','العملة','الآن','السابق'],(data.money||[]).filter(x=>x.state==='paid').map(x=>[x.source,x.currency,x.month,x.prior]));show('المالية','moneyDesk')}
          else{line(out,(qn?'لم أجد استعلامًا مطابقًا. ':'')+'متصل الآن '+S.dev.filter(online).length+' · تجديد قريب '+S.lic.filter(l=>!l.test_archive_61&&soon(l)).length+' · وارد '+unreadCount());notifications().slice(0,4).forEach(r=>action(out,r.title,()=>{close();r.fn()}))}
        }
        for(const title of ['مين هينتهي؟','أكثر منصة','مين بطل يفتح؟','أفضل إعلان','تحويل البرو','الأرباح'])action(g,title,()=>{ask.value=title;answer()});
        ask.oninput=answer;answer();ask.focus()
      })
    }
    async function pushControl(p){
      if(demo||!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window)){line(p,'إشعارات الخلفية غير متاحة في هذا المتصفح أو المعاينة');return}
      const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
      const pub=await q(sb.rpc('center_push',{}));if(!pub)return line(p,'الإشعارات غير جاهزة');
      const b=action(p,sub?'إلغاء إشعارات هذا الجهاز':'تفعيل إشعارات هذا الجهاز',async()=>{
        if(sub){
          await q(sb.rpc('center_push',{p_item:sub.toJSON(),p_remove:true}));await sub.unsubscribe();sub=null;b.textContent='تفعيل إشعارات هذا الجهاز';toast('تم إلغاء الإشعارات');return
        }
        if(await Notification.requestPermission()!=='granted')return toast('لم يتم منح إذن الإشعارات');
        const key=Uint8Array.from(atob(pub.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(pub.length/4)*4,'=')),c=>c.charCodeAt(0));
        const next=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
        try{await q(sb.rpc('center_push',{p_item:next.toJSON()}));sub=next;b.textContent='إلغاء إشعارات هذا الجهاز';toast('تم تفعيل الإشعارات')}catch(e){await next.unsubscribe();throw e}
      });
      line(p,'تنبيهات عامة للوارد والتفعيل والحركات المالية دون بيانات العملاء. على الأجهزة المشتركة ألغِ الاشتراك قبل المغادرة.')
    }
    function preferences(){
      pop('تخصيص لوحة التحكم',(p,close)=>{
        const tmp={...prefs};const controls=group(p);const push=el(p,'div');pushControl(push).catch(()=>line(push,'تعذّر التحقق من الاشتراك'));
        const themeSel=select(controls,[['sage','أخضر هادئ'],['classic','Midnight · كحلي'],['light','فاتح'],['oled','OLED · أسود']],document.documentElement.dataset.appearance,'الثيم');
        const size=select(controls,[[14,'خط صغير'],[15,'خط عادي'],[17,'خط كبير']],prefs.size||15,'الخط');
        function option(label,value,fn){const l=el(p,'label',null,'ccOpt');const check=input(l,label,'','checkbox');check.checked=!!value;check.onchange=()=>fn(check.checked);el(l,'span',label)}
        for(const [k,t] of [['compact','بطاقات مضغوطة'],['still','إيقاف الحركة'],['haptic','اهتزاز خفيف عند الحفظ إن توفر'],['legacy','عودة لتخطيط D36']])option(t,tmp[k],v=>tmp[k]=v);
        el(p,'h4','ترتيب الرئيسية · اسحب أو استخدم الأسهم');
        const order=el(p,'div'),hidden=new Set(tmp.hidden||[]);let dragged;
        for(const id of prefs.order||Object.keys(widgets)){
          if(!widgets[id])continue;const item=group(order);item.dataset.key=id;item.draggable=true;
          const check=input(item,widgets[id],'','checkbox');check.checked=!hidden.has(id);check.onchange=()=>check.checked?hidden.delete(id):hidden.add(id);
          el(item,'span',widgets[id]);action(item,'↑',()=>{if(item.previousElementSibling)order.insertBefore(item,item.previousElementSibling)});action(item,'↓',()=>{if(item.nextElementSibling)item.nextElementSibling.after(item)});
          item.ondragstart=()=>dragged=item;item.ondragover=e=>e.preventDefault();item.ondrop=e=>{e.preventDefault();if(dragged&&dragged!==item)item.before(dragged)}
        }
        el(p,'h4','أنواع التنبيهات');const quiet=new Set(prefs.quiet||[]);
        for(const [k,t] of [['support','الرسائل'],['codes','التجديد'],['clients','التفعيل'],['revenue','طلبات الاشتراك والمدفوعات'],['agenda','المهام'],['adsLab','الحملات'],['insights','الأداء']])option(t,!quiet.has(k),v=>v?quiet.delete(k):quiet.add(k));
        action(p,'حفظ التخصيص',async()=>{await pref({...tmp,quiet:[...quiet],order:[...order.children].map(x=>x.dataset.key),hidden:[...hidden],size:+size.value,theme:themeSel.value});close();render();toast('تم حفظ التفضيلات')},'btn pri')
      })
    }
    const widgets={metrics:'المؤشرات',priority:'الأولويات',activity:'النشاط',queue:'الرسائل والتجديدات',devices:'الأجهزة',shortcuts:'الاختصارات'};
    async function releases60(v){
      v.replaceChildren();
      const root=card(v,'الإصدارات والتراجع'),labels={web:'الويب',android:'أندرويد · Free وPro',tv:'سامسونج · Free وPro',lg:'LG webOS'};
      const help=line(root,'جاري التحقق من الملفات المتاحة…');
      const sample={active:{},packages:[],history:[]};
      if(demo)for(const platform in labels){
       sample.active[platform]={version:'6.0.0',revision:1};
       for(const version of ['6.0.0','5.5.3'])sample.packages.push({platform,version,files:{demo:'local'},notes:['معاينة محلية']});
      }
      let data;
      try{data=demo?sample:await q(sb.rpc('grinta_releases60'))}catch(ex){help.textContent='تعذّر تحميل سجل الإصدارات. تحقق من صلاحيات الإدارة.';return}
      if(!root.isConnected)return;
      help.textContent='التغيير يسري على قناة التنزيل المباشر. الويب يتبع الإصدار عند الفتح. التراجع يوقف عرض التحديث ويعيد روابط النسخة السابقة، ولا يخفض إصدار تطبيق مثبّت أو يغيّر المتاجر.';
      const downloads=el(root,'a','صفحة تنزيل الإصدارات النشطة');downloads.href='https://grinta-pro-player.web.app/downloads.html';downloads.target='_blank';downloads.rel='noopener';
      const bar=group(root),status=line(root,''),list=el(root,'div',null,'grid60'),preview=el(root,'div');
      const controls=[],reason=input(root,'سبب النشر أو التراجع');reason.maxLength=180;
      function reset(){preview.replaceChildren();status.textContent='المنصات المحددة · '+controls.filter(c=>c.checkbox.checked).length}
      for(const [key,title] of Object.entries(labels)){
       const live=data.active[key],available=data.packages.filter(a=>a.platform===key&&Object.keys(a.files).length);
       const tile=card(list,''),label=el(tile,'label',null,'pick60'),checkbox=input(label,title,'','checkbox');label.append(title);
       el(tile,'h3','الحالي · '+live.version);
       const choose=select(tile,available.map(a=>[a.version,a.version]),live.version,'الإصدار · '+title);
       const note=line(tile,'');
       function describe(){const target=available.find(a=>a.version===choose.value);note.textContent=target?target.notes.join(' · '):'لا ملفات متاحة';reset()}
       choose.onchange=()=>{checkbox.checked=true;describe()};checkbox.onchange=reset;
       controls.push({key,title,checkbox,choose,available,live,describe});describe();
      }
      action(bar,'تحديد الكل',()=>{controls.forEach(c=>c.checkbox.checked=true);reset()});
      action(bar,'مسح التحديد',()=>{controls.forEach(c=>{c.checkbox.checked=false;c.choose.value=c.live.version;c.describe()});reason.value='';reset()});
      action(bar,'اختيار الإصدار السابق',()=>{
       const any=controls.some(c=>c.checkbox.checked);
       for(const c of controls){
        if(any&&!c.checkbox.checked)continue;
        const prior=data.history.find(h=>h.platform===c.key&&h.version===c.live.version)?.prior||c.available[c.available.findIndex(a=>a.version===c.live.version)+1]?.version;
        if(!prior||!c.available.some(a=>a.version===prior)){c.checkbox.checked=false;continue}
        c.checkbox.checked=true;c.choose.value=prior;c.describe();
       }reset()
      });
      reason.oninput=reset;
      action(root,'معاينة التغييرات',()=>{
       reset();const changes={},summary=[];
       for(const c of controls.filter(c=>c.checkbox.checked&&c.live.version!==c.choose.value)){
        const dest=c.available.find(a=>a.version===c.choose.value);if(!dest)return toast('اختر نسخة متاحة');
        changes[c.key]={version:dest.version,rev:c.live.revision};
        summary.push([c.title,c.live.version,dest.version,Object.keys(dest.files).join(' · ')]);
       }
       if(!summary.length)return toast('حدّد منصة وإصدارًا مختلفًا');
       const why=reason.value.trim();if(why.length<3)return toast('اكتب سبب التغيير أولًا');
       table(preview,['المنصة','من','إلى','الملفات المعتمدة'],summary);line(preview,why);
       action(preview,'تأكيد تغيير الإصدارات',async()=>{
        if(!confirm('تطبيق التغييرات المعروضة على '+summary.length+' منصة؟'))return;
        if(demo)return toast('لن تُنشر المعاينة المحلية');
        await q(sb.rpc('grinta_releases60',{p_changes:changes,p_reason:why}));
        toast('تم تغيير الإصدارات وتسجيل العملية');await releases60(v)
       },'btn pri');
      },'btn pri');
      el(root,'h3','سجل النشر والتراجع');
      table(root,['وقت التنفيذ','المنصة','من','إلى','المسؤول','السبب'],data.history.map(h=>[fmtStamp(h.stamp),labels[h.platform],h.prior,h.version,shortId(h.actor),h.reason]));
    }
    const selectedMetrics=new Set();
    function metricTools(box,bar,rows){
      const active=()=>Array.from(box.querySelectorAll('.pickMetric60'));
      const count=line(box,'');
      function sync(){
       for(const i of active())i.checked=selectedMetrics.has(+i.value);
       count.textContent=selectedMetrics.size?'المحدد للتقرير · '+selectedMetrics.size:'التقرير يشمل كل المؤشرات الظاهرة';
      }
      action(bar,'تحديد الكل',()=>{active().forEach(i=>selectedMetrics.add(+i.value));sync()});
      action(bar,'مسح التحديد',()=>{selectedMetrics.clear();sync()});
      action(bar,'مسح من مركز القرار',async()=>{
       if(!selectedMetrics.size)return toast('حدد المؤشرات أولًا');
       if(!confirm('إخفاء المؤشرات التالية من عرضك فقط؟\n'+[...selectedMetrics].map(i=>rows[i][0]).join('\n')+'\nيمكن استعادتها دون حذف بيانات المصدر.'))return;
       await pref({removed60:[...new Set([...(prefs.removed60||[]),...selectedMetrics])]});selectedMetrics.clear();render();
      });
      if(prefs.removed60?.length)action(bar,'استعادة المؤشرات',async()=>{await pref({removed60:[]});render()});
      sync();return {sync,includes:i=>!prefs.removed60?.includes(i)&&(!selectedMetrics.size||selectedMetrics.has(i))};
    }
    function decision60(area){
      const x=S.decision||{}, w=x.watch||{}, c=x.cohort||{},r=data.retention;
      const pct=(a,b)=>b&&a!=null?(100*a/b).toFixed(1)+'٪':'عينة غير كافية';
      const date=demo?'تجربة محلية':x.at?fmtStamp(x.at):'تعذرت المزامنة';
      const risk=report?.risk?.filter(y=>y.risk==='inactive'||y.risk==='soon');
      const campaigns=data.campaigns||[],qr=x.qr||[],a=report?.current?.market||[];
      const rows=[
       ['متصل الآن',x.online,'devices.last_seen','جهاز أرسل إشارة خلال آخر ٣ دقائق'],
       ['نشاط اليوم',w.day,'usage_daily','أجهزة فريدة سجّلت دقيقة مشاهدة على الأقل اليوم بتوقيت القاهرة'],
       ['نشاط ٣٠ يومًا',w.month,'usage_daily','أجهزة فريدة لها مشاهدة خلال آخر ٣٠ يومًا شاملة اليوم'],
       ['أجهزة جديدة',x.new,'devices.first_seen','أول اتصال في آخر ٣٠ يومًا'],
       ['Free إلى Pro',pct(c.converted,c.eligible),'grinta_cohort500','أول دفع خلال ٣٠ يومًا من بدء التجربة ÷ التجارب المؤهلة التي بدأت منذ ٣١–٦٠ يومًا'],
       ['احتفاظ الشهر',pct(r?.total-r?.lost,r?.total),'center_retention','المتبقي من تراخيص بداية الشهر ÷ تراخيص البداية'],
       ['فقد الشهر',pct(r?.lost,r?.total),'center_retention','التراخيص المفقودة ÷ تراخيص البداية. لا يحدد سبب الإلغاء'],
       ['متوسط إيراد المشترك',prefs.hide?'مخفي':x.pay?.map(p=>p.avgpaid+' '+p.currency).join(' · '),'grinta_revenue','اشتراكات محصّلة بآخر ٣٠ يومًا ÷ الأجهزة الدافعة لكل عملة'],
       ['خطر عدم التجديد',risk?.length??(report?.riskCount===0?0:null),'ops_report.risk','استحقاق خلال ١٤ يومًا مع غياب أسبوع أو استحقاق خلال ٧٢ ساعة مع اتصال معروف. تقدير'],
       ['الأكثر مشاهدة',x.content?.[0]?.title,'gr_score.views','الأفلام حسب عدد المشاهدين المميزين في سجلات دقيقة فأكثر المحدّثة آخر ٣٠ يومًا'],
       ['أجهزة أبلغت عن أعطال',x.faults?.[0]?.model,'feedback + devices','الطراز الأكثر إرسالًا لتقارير تعطل أو عدم استجابة خلال ٣٠ يومًا بعد موافقة المشاهد'],
       ['متوسط المشاهدة',w.month?(w.minutes/w.month).toFixed(1)+' د':null,'usage_daily','مجموع دقائق آخر ٣٠ يومًا ÷ الأجهزة المشاهدة'],
       ['إعلانات الشاشة',data.now?campaigns.length:null,'center_read.campaigns','عدد الحملات المرصودة. معدل النقر لكل حملة = النقرات ÷ الظهور'],
       ['فتح QR',x.at?qr.reduce((n,y)=>n+Number(y[1]),0):null,'market_qr_counts','إجمالي مرات الفتح المسجلة لكل رمز سوق منذ بدء الرصد']
      ];
      const box=card(area,'مركز القرار'),bar=group(box);
      box.classList.add('decision60');
      line(box,'تحديث '+date+' · اضغط على المؤشر للمصدر وطريقة الحساب. النشاط يُقاس بالأجهزة. الشرطة تعني أن البيانات غير متاحة.');
      const picker=metricTools(box,bar,rows),grid=el(box,'div',null,'grid60');
      rows.forEach(([title,val,source,method],i)=>{
       if(prefs.removed60?.includes(i))return;
       const tile=el(grid,'div',null,'tile60');
       const checkbox=input(tile,'تحديد '+title,i,'checkbox');checkbox.className='pickMetric60';checkbox.checked=selectedMetrics.has(i);
       checkbox.onchange=()=>{if(checkbox.checked)selectedMetrics.add(i);else selectedMetrics.delete(i);picker.sync()};
       const b=action(tile,'',()=>pop(title,p=>{
        el(p,'h3',val??'—');line(p,method);line(p,source+' · '+date);
        if(i===8)for(const y of risk||[])action(p,(y.label||shortId(y.id))+' · '+fmtDate(y.expires_at),()=>{const l=S.lic.find(t=>t.id===y.id);if(l)detailLicense(l);else toast('ابحث في قائمة الاشتراكات')});
        if(i===9)table(p,['الفيلم','مشاهدون'],(x.content||[]).map(t=>[t.title,t.viewers]));
        if(i===10)table(p,['الطراز','أجهزة أبلغت'],(x.faults||[]).map(t=>[t.model,t.affected]));
        if(i===12)table(p,['الحملة','الظهور','النقر','المعدل'],campaigns.map(t=>[t.caption||t.campaign,t.impressions,t.clicks,pct(t.clicks,t.impressions)]));
        if(i===13){table(p,['الرمز','الفتح التراكمي'],qr);table(p,['السوق · ٣٠ يومًا','ظهور','نقر','QR'],a.map(t=>[t.campaign,t.views,t.clicks,t.qr]))}
       }),'metric60');
       el(b,'small',title);el(b,'strong',val??'—');if(i===7)b.classList.add('ccMoney');
      });
      action(bar,'تحديث',load);action(bar,'التجديد الجماعي',renew60);
      action(bar,'المميزات',()=>jump('services'));action(bar,'الإصدارات والتراجع',()=>jump('releases60'));
      action(bar,'Excel',()=>{
       const all=[['المؤشر','القيمة','المصدر','الحساب','التحديث'],...rows.filter((r,i)=>picker.includes(i)).map(row=>[...row,date]),...(picker.includes(13)?[['الرمز','الفتح'],...qr]:[]),...(picker.includes(12)?[['الإعلان','الظهور','النقر'],...campaigns.map(t=>[t.caption||t.campaign,t.impressions,t.clicks])]:[])];
       const xml=all.map(row=>'<Row>'+row.map(t=>'<Cell><Data ss:Type="String">'+esc(t??'—')+'</Data></Cell>').join('')+'</Row>').join('');
       download('GRINTA-60.xml','<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="GRINTA"><Table>'+xml+'</Table></Worksheet></Workbook>','application/vnd.ms-excel');
      });
      action(bar,'طباعة / PDF',()=>{
       const paper=el(document.body,'section',null,'paper60');
       el(paper,'h2','GRINTA · مركز القرار · '+date);
       table(paper,['المؤشر','القيمة','المصدر','الحساب'],rows.filter((r,i)=>picker.includes(i)));
       if(picker.includes(12))table(paper,['الحملة','الظهور','النقر'],campaigns.map(t=>[t.caption||t.campaign,t.impressions,t.clicks]));
       if(picker.includes(13))table(paper,['الرمز','الفتح'],qr);
       try{window.print()}finally{paper.remove()}
      });
    }
    function renew60(){
     pop('تجديد جماعي',(p,close)=>{
      const list=S.lic.filter(l=>l.status==='active'&&l.days!=null&&l.expires_at&&l.plan!=='lifetime').sort((a,b)=>Date.parse(a.expires_at)-Date.parse(b.expires_at));
      const selected=new Set(),term=input(p,'اسم العميل أو الهاتف أو الكود'),days=input(p,'أيام التجديد','30','number');
      days.min=1;days.max=365;
      const count=line(p,''),opts=el(p,'div',null,'list60'),out=el(p,'div');
      let version=0;
      const multi=group(p);opts.before(multi);
      action(multi,'تحديد نتائج البحث',()=>{const visible=Array.from(opts.querySelectorAll('input'));if(new Set([...selected,...visible.map(i=>i.license)]).size>100)return toast('ضيّق البحث إلى ١٠٠ اشتراك');visible.forEach(i=>selected.add(i.license));draw()});
      action(multi,'مسح التحديد',()=>{selected.clear();draw()});
      function reset(){version++;out.replaceChildren();count.textContent='المحدد '+selected.size+' من '+list.length+' · حد العملية ١٠٠ ترخيص'}
      function draw(){reset();opts.replaceChildren();
       for(const l of list.filter(l=>[l.code,l.customer_name,l.customer_phone].some(s=>norm(s).includes(norm(term.value))))){
        const label=el(opts,'label'),cb=input(label,'اختيار','','checkbox');cb.license=l;cb.checked=selected.has(l);
        label.append((l.customer_name||shortId(l.id))+' · '+fmtDate(l.expires_at));
        cb.onchange=()=>{if(cb.checked)selected.add(l);else selected.delete(l);reset()};
       }
      }
      days.oninput=reset;term.oninput=draw;draw();
      action(p,'معاينة التجديد',async()=>{
       reset();const rev=version,n=Number(days.value),items=[...selected];
       if(!items.length||items.length>100||!Number.isInteger(n)||n<1||n>365)return toast('راجع الاختيارات وعدد الأيام');
       const args={p_days:n,p_rows:items.map(l=>({id:l.id,expires:l.expires_at}))};
       const next=demo?items.map(l=>({id:l.id,expires:new Date(Math.max(Date.now(),Date.parse(l.expires_at))+n*day).toISOString()})):await q(sb.rpc('renew60',args));
       if(rev!==version)return;
       table(out,['العميل','الانتهاء','الجديد المتوقع'],items.map(l=>[l.customer_name||shortId(l.id),fmtStamp(l.expires_at),fmtStamp(next.find(t=>t.id===l.id).expires)]));
       action(out,'تأكيد تمديد '+items.length+' اشتراك',async()=>{
        if(rev!==version||!confirm('إضافة '+n+' يوم لكل اشتراك في المعاينة؟'))return;
        if(demo)return toast('معاينة محلية فقط');
        await q(sb.rpc('renew60',{...args,p_apply:true}));close();toast('تم التجديد');await load()
       },'btn pri');
      });
      el(p,'h4','تذكير تلقائي داخل التطبيق');
      const rule=S.set.renewal60;
      const lead=select(p,[['0','متوقف'],['1','قبل يوم'],['3','قبل ٣ أيام'],['7','قبل أسبوع']],rule?.enabled?rule.days:0,'موعد التذكير');
      line(p,'رسالة واحدة لكل جهاز وموعد انتهاء. يُراجع الخادم الاشتراكات كل ساعة.');
      action(p,'حفظ التذكير',async()=>{
       if(demo)return toast('معاينة محلية فقط');
       if(!confirm('تطبيق إعداد التذكير على الاشتراكات المؤهلة؟'))return;
       await q(sb.from('settings').upsert({key:'renewal60',value:{enabled:lead.value!=='0',days:Number(lead.value)}}).select('key').single());close();await load();
      });
     });
    }
    function home(v){
      if(prefs.legacy)return;
      const heading=$('.dailyHeading',v);heading.querySelector('small').textContent='GRINTA  /  CONTROL CENTER';heading.querySelector('h2').textContent='نظرة عامة';
      const area=el(v,'div',null,'ccHome');heading.after(area);
      const urgent=card(area,'محتاج اهتمامك'),rows=notifications();if(!rows.length)line(urgent,'لا توجد إجراءات عاجلة');
      rows.slice(0,3).forEach(x=>action(urgent,x.title+' ←',x.fn,'ccTodo'));if(rows.length>3)action(urgent,'عرض الكل · '+rows.length,alertBox);
      const activity=card(area,'النشاط الآن');activity.classList.add('ccActivity');
      const latest=data.pulse||[];graph(activity,latest,'المتصلون · آخر ساعة','جهاز');action(activity,'التفاصيل ←',()=>jump('liveDesk'));
      const pair=el(area,'div',null,'ccPair');
      const brief=$('.brief',v),onlineNum=S.dev.filter(online).length;
      const stat=(title,value,fn,cls='')=>{const b=action(brief,'',fn,cls);el(b,'span',title);el(b,'strong',value);return b};
      brief.lastElementChild.classList.add('ccMoney');
      const liveB=stat('● متصل الآن',onlineNum,()=>deviceList('المتصلون',S.dev.filter(online)),'ccOnline');brief.prepend(liveB);
      stat('تجارب نشطة',S.dev.filter(d=>trialState(d)==='active').length,()=>deviceList('تجارب نشطة',S.dev.filter(d=>trialState(d)==='active')));
      stat('مشاهدة اليوم',S.stats?.minutes_today!=null?hours(S.stats.minutes_today):'—',()=>jump('liveDesk'));
      const a=report?.current;stat('تحويل التجارب · ٣٠ يومًا',a?.trials?cash(100*a.converted/a.trials)+'٪':'عينة غير كافية',()=>jump('insights'));
      stat('وارد غير مقروء',unreadCount(),()=>goInbox());
      const nodes={metrics:brief,priority:urgent,activity,queue:$('.focusBoard',v),devices:$('.pulseOps',v),shortcuts:$('.quickRow',v)};
      for(const k of prefs.order||Object.keys(nodes)){const x=nodes[k];if(x){area.append(x);if(prefs.hidden?.includes(k))x.style.setProperty('display','none','important')}}
      decision60(area);brief.after($('.decision60',area));if(!prefs.order){brief.after(pair);pair.append(urgent,activity)}else pair.remove();
      if(failure)area.prepend(el(document.createElement('div'),'p','تعذر تحديث بيانات مركز التحكم. أعد المحاولة.','ccRed'));
      if(data.coverage&&(data.coverage.devices>S.dev.length||data.coverage.licenses>S.lic.length))area.prepend(el(document.createElement('div'),'p','القوائم محمّلة جزئيًا · إجمالي الخادم '+data.coverage.devices+' جهاز و'+data.coverage.licenses+' ترخيص','ccGold'))
    }
    function search(text,result,close){
      const term=norm(text);if(term.length<2)return;
      for(const [k,t] of FEATURES.filter(([k,t])=>norm(t+' '+k).includes(term)).slice(0,5))action(result,'ميزة · '+t,()=>{close();jump('services');const field=Array.from(document.querySelectorAll('.ccMatrix input')).find(i=>i.getAttribute('aria-label')===t+' free');field?.focus();field?.scrollIntoView({block:'center'})});
      const match=(obj,keys)=>keys.some(k=>norm(obj[k]).includes(term));
      for(const l of S.lic.filter(l=>match(l,['id','customer_name','customer_phone','code'])).slice(0,8))action(result,'عميل · '+(l.customer_name||shortId(l.id)),()=>{close();detailLicense(l)});
      for(const d of S.dev.filter(d=>match(d,['id','label','model','platform'])||norm(devName(d)).includes(term)).slice(0,8))action(result,'جهاز · '+devName(d)+' #'+shortId(d.id),()=>{close();detailDevice(d)})
    }
    function quick(){
      pop('وصول سريع',(p,close)=>{
        const g=group(p);for(const [k,t] of [['codes','＋ إنشاء كود'],['msgs','الرسائل'],['campaigns','إعلان'],['agenda','التقويم']])action(g,t,()=>{close();jump(k)});
        action(g,'＋ تذكير',()=>task());action(g,'ملء الشاشة',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.());
        el(p,'h4','تثبيت الأقسام');const pins=prefs.pins||[];
        TABS.forEach(([k,t])=>action(p,(pins.includes(k)?'★ ':'☆ ')+t,async()=>{await pref({pins:pins.includes(k)?pins.filter(x=>x!==k):[...pins,k]});close();tools()}));
        if(recent.length)el(p,'h4','العملاء المفتوحون مؤخرًا');
        recent.forEach(id=>{const l=S.lic.find(x=>x.id===id),d=S.dev.find(x=>x.id===id);if(l||d)action(p,l?.customer_name||(d?devName(d):shortId(id)),()=>l?detailLicense(l):detailDevice(d))})
      })
    }
    function toolbar(row){
      if(prefs.legacy){action(row,'تخصيص',preferences);return}
      action(row,'التنبيهات',alertBox).id='ccBell';counter();
      action(row,'المساعد',assistant);action(row,'＋ سريع',quick);action(row,'تخصيص',preferences);
      action(row,prefs.hide?'إظهار المال':'إخفاء المال',async()=>{await pref({hide:!prefs.hide});tools()});
      for(const k of prefs.pins||[]){const t=TABS.find(x=>x[0]===k);if(t)action(row,'★ '+t[1],()=>jump(k))}
    }
    function caseInfo(w,f,close){
      const ci=get('case',f.id)||{};const box=el($('.card',w),'details');el(box,'summary','تعيين موظف · الأولوية · ملاحظات');
      const device=S.dev.find(x=>x.id===f.device_id);
      if(device){action(box,'ملف الجهاز',()=>detailDevice(device));action(box,'صياغة طلب تقييم الخدمة',()=>msgSheet(device,'شكرًا لتواصلك مع جرينتا. كيف تقيّم تجربة الدعم من ١ إلى ٥؟ أرسل رأيك من قسم الدعم.'))}
      const role=select(box,[['','غير مسند'],...(data.staff||[])],ci.uid,'موظف الدعم'),kind=select(box,['تشغيل','اشتراك','دفع','اقتراح','أخرى'].map(x=>[x,x]),ci.kind,'المشكلة'),priority=select(box,[['normal','عادية'],['urgent','عاجلة']],ci.priority,'الأولوية'),memo=input(box,'ملاحظة داخلية',ci.memo||'');
      action(box,'حفظ المتابعة',async()=>{await save('case',f.id,{uid:role.value,priority:priority.value,kind:kind.value,memo:memo.value});box.open=false;toast('تم حفظ حالة الطلب')})
    }
    function pages(v){
      const targets={releases60,studio4:()=>{v.replaceChildren();studio4(v)},liveDesk:live,agenda,adsLab:ads,services:features,moneyDesk:finance,
      catalog:()=>{v.replaceChildren();const c=card(v,'المحتوى والخدمات');for(const [id,t] of [['studio4','استوديو الرئيسية'],['services','الخدمات حسب النسخة'],['offers','شرائح الرئيسية'],['settings','مكتبة الأفلام · GRINTA Score']])action(c,t,()=>{jump(id);if(id==='settings'){const d=$('#scoreSettings');if(d){d.querySelector('summary').click();d.scrollIntoView()}}})},
      marketDesk:()=>{v.replaceChildren();const c=card(v,'سوق جرينتا');action(c,'إدارة المنتجات والروابط',()=>jump('commerce'));action(c,'نتائج السوق والعمولات',()=>{jump('insights');Array.from(document.querySelectorAll('.opsControls button')).find(b=>b.textContent==='نتائج السوق')?.click()})}};
      targets[S.tab](v)
    }
    return {accept,home,pages,toolbar,search,clientTools,decorate,sorted,caseInfo,preferences,get,pref,get legacy(){return prefs.legacy},get data(){return data}}
  })();

  start();
})();
