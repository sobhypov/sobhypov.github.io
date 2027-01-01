(function(){
'use strict';
var labels={search:'بحث',live:'مباشر',matches:'الرياضة',library:'المكتبة',vod:'أفلام',series:'مسلسلات',radio:'الراديو',devotional:'إسلاميات',market:'سوق جرينتا',favorites:'المفضلة'};
var paths={search:'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0',live:'M2 5h20v13H2zM8 22h8M10 9l5 3-5 3z',matches:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v6M7 21h10',library:'M3 4v16M8 4v16M13 4l6 16',vod:'M2 5h20v15H2zM2 10h20M7 5l3 5M15 5l3 5',series:'M3 8h18v13H3zM5 4h14M10 12l4 2-4 3z',radio:'M2 8h20v13H2zM2 8l17-6M13 13h6M13 17h4M10 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0',devotional:'M12 7Q7 3 2 5v14q5-2 10 2 5-4 10-2V5Q17 3 12 7v14',market:'M4 8h16l2 13H2zM8 10V6a4 4 0 1 1 8 0v4',favorites:'M12 21L3 12C-2 5 7 0 12 7c5-7 14-2 9 5z'};
var selectors={search:'#open-search',live:'[data-mode=live]',matches:'#open-daily',library:'#gr-library',vod:'[data-mode=vod]',series:'[data-mode=series]',radio:'#open-radio',devotional:'#open-dev',market:'#gr-shop',favorites:'[data-mode=fav]'};
var style=document.createElement('style');
style.textContent='.g4bar{display:flex;direction:rtl;flex-wrap:wrap;margin:12px 0;padding:3px 0;gap:8px}.g4bar button{font:inherit;font-weight:700;font-size:14px;display:flex;flex:1 1 25%;min-width:0;align-items:center;justify-content:center;flex-direction:column;gap:6px;padding:12px 2px;min-height:62px;color:#f6f8ff;background:linear-gradient(145deg,#22344b,#121b2a);border:1px solid #ffffff24;border-radius:15px;cursor:pointer;transition:transform .16s,border-color .16s}.g4bar svg{width:23px;height:23px;color:var(--g4accent,#ff8898)}.g4bar button:is(:focus-visible,:active),.g4bar button.focused,.g4bar button.focus{border-color:white;background:#303e55;transform:translateY(-3px);outline:2px solid white}.g4bar.compact button{flex-direction:row;padding:6px;min-height:48px}.g4bar.still button{transition:none;transform:none}@media(min-width:760px){.g4bar button{flex:1 1 12%;font-size:17px}.home-inner .g4bar button{font-size:22px;min-height:88px}}@media(prefers-reduced-motion:reduce){.g4bar button{transition:none!important;transform:none!important}}';
style.textContent+=".g41{--hot:#9ff0ce;--tone:#133536;--sheet:#101923;direction:rtl;color:#f6f9ff;font-family:inherit;text-align:right;box-sizing:border-box}\n.g41[data-skin=ocean]{--hot:#94dcff;--tone:#15395d;--sheet:#081629}\n.g41[data-skin=black]{--hot:#ff98a7;--tone:#191919;--sheet:#000}\n.g41[data-skin=plum]{--hot:#e9bcff;--tone:#452550;--sheet:#211429}\n.g41.panel41{margin:12px 0 18px;padding:16px;border:1px solid #ffffff1c;border-radius:23px;background:radial-gradient(ellipse at 0 0,var(--tone),transparent 74%),var(--sheet);box-shadow:0 6px 25px #0002}\n.g41 .top41,.g41 .row41{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}\n.g41 .top41{margin-bottom:12px}\n.g41 small{display:block;color:#bac9db;font-size:.85em}\n.g41 .brand41{font-size:.8em;letter-spacing:2px;color:var(--hot);font-weight:bold}\n.g41 b{font-size:1.16em}\n.g41 button,.g41 input{box-sizing:border-box;min-height:46px;background:#ffffff0c;border:1px solid #ffffff26;border-radius:14px;color:inherit;font:inherit;padding:9px 12px;text-align:center;max-width:100%;cursor:pointer;transition:background .18s,transform .18s}\n.g41 button{flex:1 1 41%;font-weight:bold}\n.g41 button.main41{background:var(--hot);color:#101924}\n.g41 button:focus,.g41 .focused,.g41 button:active,.g41 input:focus{outline:3px solid var(--hot);outline-offset:2px;transform:translateY(-2px)}\n.g41 .top41 button{flex:0 1 auto;font-size:.9em}\n.g41 .meta41{padding:12px 0;line-height:1.65;color:#c4d5e2;white-space:pre-line;overflow-wrap:anywhere}\n.g41 .row41{margin:6px 0}\n.g41 .entry41{width:100%;min-width:0;text-align:right;cursor:text;font-size:18px;margin-bottom:8px}\n.g41 .num41{display:block;font-weight:bold;letter-spacing:.14em;color:var(--hot);text-align:center;font-size:1.3em}\n.g41 .choice41{flex:1 1 40%}\n.g41 .g4bar{margin:0}\n.g41 .g4bar button{flex:1 1 28%;padding:9px 2px;font-size:14px;min-height:58px;border-color:#ffffff16;background:#ffffff09}\n.g41 .g4bar svg{color:var(--hot)}\n.g41 .g4bar.compact button{min-height:44px}\n.g41 .g4bar button.focused,.g41 .g4bar button:focus{background:var(--tone);outline:3px solid var(--hot)}\n.g41 .g4bar.still button{transform:none}\n.g41.dialog41{position:fixed;top:50%;left:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);padding:22px;margin:0;width:min(92vw,560px);max-height:82vh;overflow:auto;background:var(--sheet);border:1px solid #ffffff32;border-radius:24px;z-index:2147483600;box-shadow:0 0 0 150vmax #000b}\n.g41.dialog41 h2{font-size:1.25em;margin:4px 0 12px}\n.g41 .line41{width:100%;height:1px;background:#ffffff23;margin:12px 0}\n.g41 .muted41{font-size:.87em;color:#c6d2df;line-height:1.6}\n.g41 .status41{padding:8px 0;color:var(--hot);min-height:20px}\n@media(min-width:760px){.g41 .g4bar button{flex:1 1 12%;font-size:16px}.g41 .row41 button{flex:1 1 22%}}\n.home-inner .g41.panel41{font-size:23px;padding:24px 28px;margin:18px 0 30px}\n.home-inner .g41 .g4bar button{font-size:22px;min-height:74px}\n#modal-box .g41{font-size:25px;padding:12px 8px;max-height:65vh;overflow:auto}\n#modal-box .g41 button{min-height:62px;flex:1 1 40%}\n@media(prefers-reduced-motion:reduce){.g41 button{transition:none!important;transform:none!important}}\nhtml.g41still .g41 button{transition:none;transform:none}\nhtml.g41night .cinema-hero,html.g41night .home-inner .hero{border-radius:22px;overflow:hidden}\nhtml.g41night .home-section h2,html.g41night .rail-h{border-inline-start:4px solid var(--gr41);padding-inline-start:12px}\nhtml.g41night .home-section button:focus-visible,html.g41night .rail .focused{outline-color:var(--gr41)}\n";
document.head.appendChild(style);
function child(){return !!((window.Kids&&Kids.active&&Kids.active())||(window.FamilyProfiles&&FamilyProfiles.childMode&&FamilyProfiles.childMode()))}
var tv=false,dialog=null,returnTo=null,sleepAt=0,stalls=0,lastEvent={},epoch=0;
var looks={night:['فحمي','#9ff0ce'],ocean:['بحري','#94dcff'],plum:['بنفسجي','#e9bcff'],black:['أسود','#ff98a7']};
function viewer(){return Number(Store.get('viewer')||0)}
function state(){return Store.get('home41_'+viewer())||{}}
function update(values){var key='home41_'+viewer();Store.set(key,Object.assign({},state(),values));refresh()}
function controls(){return (Cloud.support().studio4||{}).controls||{}}
function can(k){return controls()[k]!==false}
function node(p,tag,text,cls){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;p.appendChild(e);return e}
function button(p,label,fn,cls){
 var el=node(p,'button',label,cls);el.type='button';
 var hit=function(){if(el.disabled||child()||!el.isConnected)return;fn(el)};
 if(tv)Nav.make(el,hit);else el.onclick=hit;return el
}
function close(){
 if(!dialog)return false;
 if(tv)App.closeModal();else{dialog.remove();dialog=null;epoch++;if(returnTo&&returnTo.isConnected)returnTo.focus()}
 return true
}
window.grHubBack=close;
function show(title,draw){
 if(child())return;
 if(!dialog)returnTo=document.activeElement;
 close();epoch++;
 var box=document.createElement('section');dialog=box;box.className='g41'+(tv?'':' dialog41');box.dir='rtl';box.dataset.skin=state().look||'night';box.setAttribute('role','dialog');box.setAttribute('aria-label',title);
 if(!tv){document.body.appendChild(box);node(box,'h2',title)}
 var status=node(box,'div','','status41');status.setAttribute('role','status');
 var report=function(s){status.textContent=s};
 var wrap=node(box,'div',null,'row41');
 function add(label,fn,cls){return button(wrap,label,fn,cls)}
 function line(s){var t=node(wrap,'div',s,'muted41');t.style.width='100%';return t}
 draw(add,line,report,wrap);
 add('إغلاق',close);
 var first=box.querySelector('button');
 if(tv)App.modal({title:title,body:[box],focus:first,cleanup:function(){if(dialog===box){dialog=null;epoch++}}});
 else first.focus({preventScroll:true});
}
document.addEventListener('keydown',function(e){if(!tv&&dialog&&(e.key==='Escape'||e.keyCode===10009)){e.preventDefault();e.stopImmediatePropagation();close()}},true);
function call(action,extra,profile){
 if(child()||!window.SOBHY_CLOUD||Cloud.state()!=='ok')return Promise.reject(Error('offline'));
 var cfg=window.SOBHY_CLOUD,d;
 try{d=JSON.parse(localStorage.getItem('sobhy_cloud_dev'))}catch(e){}
 if(!d||!d.secret||!d.id||!/^https:\/\/nqaqbgzvknollzjnmrrq\.supabase\.co\/?$/.test(cfg.url))return Promise.reject(Error('offline'));
 var body=Object.assign({p_id:d.id,p_secret:d.secret,p_viewer:viewer(),p_action:action},extra||{});
 return new Promise(function(resolve,reject){
   var req=new XMLHttpRequest();
   req.open('POST',cfg.url.replace(/\/$/,'')+'/rest/v1/rpc/'+(profile?'grinta_profile41':'grinta_hub41'));
   req.setRequestHeader('Content-Type','application/json');req.setRequestHeader('apikey',cfg.anonKey);req.setRequestHeader('Authorization','Bearer '+cfg.anonKey);
   req.timeout=10000;req.onload=function(){try{if(req.status!==200)throw Error('offline');resolve(JSON.parse(req.responseText))}catch(e){reject(e)}};
   req.onerror=req.ontimeout=function(){reject(Error('offline'))};req.send(JSON.stringify(body))
 })
}
function count(k){
 if(child()||!can('counts')||!state().optIn||Date.now()-(lastEvent[k]||0)<2000)return;
 lastEvent[k]=Date.now();call(k).catch(function(){})
}
function track(k){
 var p=state(),a=(p.recent||[]).filter(function(x){return labels[x]});
 if(can('smart')&&p.smart!==false)update({recent:[k].concat(a).slice(0,24)});
 count(k)
}
function watchInput(el){
 if(tv)Nav.make(el,function(){el.focus()});
 return el
}
function confirm41(text,fn){show('تأكيد الاختيار',function(add,line){line(text);add('رجوع',account);add('تأكيد',fn,'main41')})}
function run(title,fn){
 show(title,function(add,line,msg){
  var current=epoch,id=viewer();msg('جارٍ الاتصال…');
  Promise.resolve().then(fn).then(function(value){if(current!==epoch||id!==viewer())return;msg(value||'تم الحفظ')},function(e){
   if(current===epoch)msg(e&&e.local||'تعذرت العملية. راجع الاتصال والصلاحية وحاول مجددًا.')
  });add('العودة لحسابي',account)
 })
}
function problem(text){var e=Error('local');e.local=text;throw e}
async function syncFav(action,paired){
 var sub=Store.get('sub'),v=viewer(),start=epoch;
 if(!IPTV.isXtream()||!sub||!sub.server||!sub.username||!window.crypto||!crypto.subtle)problem('يتطلب مزوّد Xtream وجهازًا يدعم المزامنة الآمنة.');
 var data=new TextEncoder().encode(new URL(sub.server).host+'|'+sub.username);
 var hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),function(x){return x.toString(16).padStart(2,'0')}).join('');
 function check(){var now=Store.get('sub');if(!now||now.username!==sub.username||now.server!==sub.server||v!==viewer()||start!==epoch||child()||!Cloud.allowed('live')||Cloud.state()!=='ok')throw Error('changed')}
 check();
 var args={p_provider:hash};
 if(action==='merge'){
  args.p_items=(Store.get('favorites')||[]).filter(function(x){return x.src==='sub'&&/^\d{1,18}$/.test(x.streamId)}).map(function(x){return String(x.streamId)});
  if(!args.p_items.length)problem('أضف قنوات من اشتراكك إلى المفضلة أولًا.');
  if(args.p_items.length>500)problem('الحد الأقصى ٥٠٠ قناة.')
 }
 var ids=await call(action,args,paired);check();
 if(action==='erase')return 'حُذفت نسخة القنوات من السحابة فقط.';
 if(!ids.length)return 'لا توجد مفضلة محفوظة لهذا المزود.';
 var live=await IPTV.loadLive(false);check();
 var fav=Store.get('favorites')||[],startCount=fav.length,seen=new Set(fav.map(function(x){return x.key})),wanted=new Set(ids);
 live.channels.forEach(function(x){
  if(x.src!=='sub'||!wanted.has(String(x.streamId))||seen.has(x.key))return;
  if(window.Parental&&Parental.active()&&Parental.isAdult(x.name+' '+x.group))return;
  fav.push(x);seen.add(x.key)
 });
 if(!Store.set('favorites',fav))throw Error('storage');
 return 'السحابة · '+ids.length+' قناة  |  أضيف محليًا · '+(fav.length-startCount)
}
function account(){
 show('حساب جرينتا',function(add,line,msg,wrap){
  var v=viewer(),start=epoch;msg('جارٍ التحقق…');
  call('status',{},true).then(function(s){
   if(start!==epoch||viewer()!==v||child())return;
   show('حساب جرينتا',function(add,line,report,root){
    line(s.linked?'GRINTA ID · '+s.short+'  |  الأجهزة · '+s.devices+'  |  '+(s.owner?'مالك':'مرتبط'):'اربط الملفات الشخصية لمشاركة تفضيلاتك دون مشاركة صلاحيات الاشتراك.');
    if(can('sync')){
     if(!s.linked||s.owner)add('رمز ربط جهاز',function(){
      confirm41('الرمز صالح ٣ دقائق لجهاز واحد. شاركه فقط مع جهازك. الربط يسمح بقراءة وتعديل المفضلة والتفضيلات المشتركة.',function(){
       show('ربط جهاز آخر',function(add,line,msg){
        var token=line('جارٍ إنشاء الرمز…');token.className='num41';token.dir='ltr';
        var req=epoch;
        call('invite',{},true).then(function(r){if(req!==epoch)return;token.textContent=r.code.match(/.{4}/g).join(' ');setTimeout(function(){token.textContent='انتهت المهلة'},180000)},function(){msg('تعذّر الربط');token.remove()});
        line('افتح مساحتي ثم حساب جرينتا على الجهاز الآخر وأدخل الرمز. لا تشاركه مع أي شخص.');add('تم',account)
       })
      })
     },'main41');
     if(!s.linked)add('إدخال رمز ربط',function(){
      show('إدخال الرمز',function(add,line,msg,p){
       var pin=watchInput(node(p,'input',null,'entry41'));pin.placeholder='١٢ رقمًا من جهازك الآخر';pin.inputMode='numeric';pin.autocomplete='off';pin.maxLength=16;
       add('ربط هذا الملف',function(b){
        var val=pin.value.replace(/\s/g,'').replace(/[٠-٩]/g,function(n){return n.charCodeAt(0)-1632});
        if(!/^\d{12}$/.test(val))return msg('أدخل ١٢ رقمًا');b.disabled=true;var req=epoch;
        call('join',{p_code:val},true).then(function(r){if(req!==epoch)return;if(r.ok)account();else msg('راجع الرمز أو أنشئ رمزًا جديدًا.')},function(){msg('تعذر الربط')}).finally(function(){b.disabled=false})
       },'main41')
      })
     });
     if(s.linked){
      add('رفع تفضيلاتي',function(){confirm41('استبدال لون المساحة والفريق وإخفاء النتائج في الحساب المشترك؟',function(){run('تفضيلاتي',async function(){
       await call('save',{p_prefs:{look:state().look||'night',club:String(Store.get('club')||''),hide:!!Store.get('hideScores')}},true);return 'حُفظت التفضيلات'
      })})});
      add('تنزيل تفضيلاتي',function(){confirm41('تطبيق تفضيلات الحساب المشترك على هذا الملف؟',function(){run('تفضيلاتي',async function(){
       var key=epoch,r=await call('restore',{},true);if(epoch!==key||v!==viewer()||child())throw Error('changed');if(!r||!looks[r.look])problem('ارفع تفضيلاتك من الجهاز الآخر أولًا.');
       Store.set('hideScores',r.hide===true);Store.set('club',r.club||'');update({look:r.look});return 'تم التطبيق. افتح الرئيسية لتحديث محتوى الفريق.'
      })})})
     }
     if(Cloud.allowed('live')){
      line('مفضلة القنوات · '+(s.linked?'الحساب المرتبط':'نفس الترخيص الفعّال ورقم الملف')+' · نفس مزوّد Xtream. يتم تبادل أرقام القنوات فقط.');
      add('دمج المفضلة',function(){confirm41('رفع أرقام القنوات واستيراد المفضلة المشتركة من غير حذف المفضلة المحلية؟',function(){run('المفضلة',function(){return syncFav('merge',s.linked)})})});
      add('تنزيل المفضلة',function(){run('المفضلة',function(){return syncFav('pull',s.linked)})});
      add('مسح النسخة السحابية',function(){confirm41('حذف مفضلة هذا المزود من السحابة لكل الأجهزة المرتبطة؟',function(){run('حذف',function(){return syncFav('erase',s.linked)})})})
     }
    }
    if(s.linked)add(s.owner?'حذف حساب الربط':'فصل الجهاز',function(){confirm41(s.owner?'حذف الربط وتفضيلاته السحابية لكل الأجهزة؟ سيظل الاشتراك فعالًا.':'فصل الملف الحالي عن الحساب؟',function(){run('فصل الربط',async function(){await call('leave',{},true);return 'تم فصل الربط'})})});
    add('اشتراك الجهاز',function(){close();Cloud.openAccount()})
   })
  }).catch(function(){msg('تعذر الاتصال بحساب جرينتا. راجع الاتصال والاشتراك.')})
 })
}
function sport(){
 show('المركز الرياضي',function(add,line){
  var hidden=!!Store.get('hideScores');
  line(hidden?'إخفاء النتائج مفعّل للفريق':'تابع مباريات فريقك وأخبار اللاعبين وتنبيهات الأهداف');
  if(window.FanZone&&Cloud.allowed('matches'))add('فريقي والمباريات',function(){close();FanZone.open()},'main41');
  if(tv&&Screens.matches&&Cloud.allowed('matches'))add('مباريات اليوم',function(){close();App.go('matches')});
  if(tv&&Screens.tables&&Cloud.allowed('tables'))add('الترتيب والهدافون',function(){close();App.go('tables')});
  if(Cloud.allowed('news'))add(tv?'الأخبار':'أخبار اليوم',function(){close();if(tv)App.go('news');else document.getElementById('open-daily').click()});
  add(hidden?'إظهار نتائج الفريق':'إخفاء نتائج الفريق',function(){Store.set('hideScores',!hidden);sport()});
  if(!hidden)add(Store.get('goalAlerts')===false?'تشغيل تنبيهات الأهداف':'إيقاف تنبيهات الأهداف',function(){Store.set('goalAlerts',Store.get('goalAlerts')===false);sport()})
 })
}
function player(){
 show('المشغل ومؤقت النوم',function(add,line){
  line('انتظار أثناء التشغيل في هذه الجلسة · '+stalls+' مرة. عند التقطيع جرّب جودة أقل من إعدادات المشغل إن توفرت.');
  line(sleepAt?'يتوقف بعد '+Math.ceil((sleepAt-Date.now())/60000)+' دقيقة':'اختر مدة لإيقاف تشغيل المحتوى على هذا الجهاز. يتطلب بقاء التطبيق نشطًا.');
  line('سرعة الفيديو عند الطلب في مشغل الويب · '+(state().speed||1)+'×');
  [0.75,1,1.25,1.5].forEach(function(n){add(n+'×',function(){update({speed:n});document.querySelectorAll('#mobile-video-wrap video,#player video').forEach(applySpeed);player()})});
  [15,30,60,90].forEach(function(m){add(m+' دقيقة',function(){sleepAt=Date.now()+m*60000;player()})});
  if(sleepAt)add('إلغاء المؤقت',function(){sleepAt=0;player()});
  if(window.GrintaMulti)line('للمشاهدة المتعددة اختر تقسيم الشاشة من أدوات المشغل أثناء البث.');
 })
}
setInterval(function(){
 if(!sleepAt||Date.now()<sleepAt)return;
 sleepAt=0;
 if(window.GrintaMulti&&GrintaMulti.close)GrintaMulti.close();
 if(window.Player&&Player.isOpen&&Player.isOpen())Player.close();
 if(window.GrintaMultiCurrent&&document.getElementById('stop'))document.getElementById('stop').click();
 [window.GrintaRadio,window.Radio,window.Devotional].forEach(function(r){if(r&&typeof r.stop==='function')r.stop()});
},1000);
function applySpeed(v){
 if(!can('player')||child()||!state().speed||!Number.isFinite(v.duration)||v.duration<=0)return;
 if([0.75,1,1.25,1.5].indexOf(state().speed)>=0)v.playbackRate=state().speed
}
document.addEventListener('loadedmetadata',function(e){if(e.target.matches&&e.target.matches('#mobile-video-wrap video,#player video'))applySpeed(e.target)},true);
var running=new WeakSet();
['playing','waiting','error','emptied'].forEach(function(name){
 document.addEventListener(name,function(e){
  var v=e.target;
  if(!v||v.tagName!=='VIDEO'||(!v.closest('#mobile-video-wrap,#player')&&v.id!=='video')||child())return;
  if(name==='playing'&&!running.has(v)){running.add(v);count('play')}
  if(name==='waiting'&&running.has(v)&&!v.seeking&&!v.paused){stalls++;count('stall')}
  if(name==='error')count('error');
  if(name==='emptied')running.delete(v)
 },true)
});
function personalize(){
 show('شكل مساحتي',function(add,line){
  line('ألوان مساحة الوصول السريع');
  Object.keys(looks).forEach(function(k){add(looks[k][0],function(){update({look:k});personalize()},(state().look||'night')===k?'main41':'')});
  if(can('smart'))add(state().smart===false?'ترتيب ذكي على هذا الجهاز':'تثبيت ترتيب الإدارة',function(){update({smart:state().smart===false});personalize()});
  add(state().still?'السماح بالحركة':'تقليل الحركة',function(){update({still:!state().still});personalize()});
  add('مسح سجل اختصاراتي',function(){update({recent:[]});personalize()});
  if(can('counts')||state().optIn){
   line('اختياري · مشاركة عدد ضغطات الاختصارات وبدء الفيديو والانتظار والأخطاء لتحسين الخدمة، من غير عنوان المحتوى أو كلمات البحث. تُجمّع حسب اليوم والمنصة.');
   add(state().optIn?'إيقاف مشاركة الأعداد':'أوافق على مشاركة الأعداد',function(){update({optIn:!state().optIn});personalize()})
  }
 })
}
function guide(valid,go){
 count('guide');
 show('مساعد جرينتا',function(add,line,msg,wrap){
  line('دليل محلي · اكتب طلبك أو اختر القسم المناسب. البحث في المحتوى متاح من زر البحث.');
  var input=watchInput(node(wrap,'input',null,'entry41'));input.placeholder='مثلًا اسمع القرآن أو شغّل ماتش';input.maxLength=100;input.autocomplete='off';
  var output=node(wrap,'div',null,'row41');output.style.width='100%';
  function draw(){
   output.textContent='';
   var q=input.value.trim().toLowerCase().replace(/[أآإ]/g,'ا').replace(/[ً-ْ]/g,'');
   var map={devotional:/قران|قصص|قارئ|سور|تلاو|انبياء/,radio:/راديو|اذاع|اسمع/,matches:/مبار|كوره|كرة|ماتش|فريق|اهلي|زمالك|دوري/,library:/ترشيح|رشح|اعلي|اعلى|تقييم|مكتب|احسن|افضل/,vod:/فيلم|افلام|اكشن/,series:/مسلسل|حلق/,live:/قناه|قناة|قنوات|بث|مباشر/,market:/سوق|تسوق|عرض|خصم/,favorites:/مفضل/};
   var hits=Object.keys(map).filter(function(k){return map[k].test(q)&&valid(k)});
   if(/نوم|تقطيع|بيقطع|جوده|جودة|تشغيل/.test(q)&&can('player'))button(output,'ضبط المشغل',player,'main41');
   if(/اشتراك|ربط|حساب|مزامن/.test(q))button(output,'حساب جرينتا',account,'main41');
   if(!q)hits=['live','library','radio','devotional'].filter(valid);
   hits.slice(0,4).forEach(function(k){button(output,labels[k],function(){go(k)},'main41')});
   if(q&&!output.children.length)msg('جرّب البحث في فهرس المحتوى');else msg('');
   if(valid('search'))button(output,'بحث شامل',function(){go('search');if(!q)return;setTimeout(function(){
    var f=document.querySelector('.sr-box input,#extra-mobile input[type=search],input[type=search]:not([hidden])');
    if(f&&f.offsetWidth){f.value=input.value.trim();f.dispatchEvent(new Event('input',{bubbles:true}))}
   },200)})
  }
  input.oninput=draw;draw()
 })
}
function refresh(){
 if(!window.Cloud||!Cloud.support||!Cloud.allowed||!window.Store)return;
 var host=document.querySelector('.home2:not(.search-screen) .home-inner')||document.querySelector('#cinema-home:not([hidden])');
 if(!host)return;
 tv=host.classList.contains('home-inner');
 if(tv&&(!window.App||!App.current||App.current()!=='home'))return;
 var old=host.querySelector('.panel41'),tier=document.documentElement.classList.contains('grinta-free-mode')?'free':'pro';
 var conf=(Cloud.support().studio4||{})[tier]||{},opts=conf[tv?'tv':'touch']||{};
 var keys=Array.isArray(opts.keys)?opts.keys:['search','live','library','radio','devotional','favorites'];
 var p=state(),skin=looks[p.look]?p.look:'night',unread=Cloud.unread?Cloud.unread():0;
 if(child()||opts.off||Cloud.state()!=='ok'){if(old)old.remove();return}
 function find(k){return document.querySelector('#cinema-nav '+selectors[k]+',#more-sheet '+selectors[k])}
 function valid(k){
  if(!Object.prototype.hasOwnProperty.call(labels,k)||child()||Cloud.state()!=='ok')return false;
  if(k!=='search'&&!Cloud.allowed(k==='favorites'?'live':k))return false;
  if(k==='matches'&&!tv)return !!window.FanZone&&can('sports');
  if(tv)return !!(window.Screens&&Screens[k]&&window.Nav&&window.App);
  var b=find(k);return !!(b&&!b.disabled&&!b.hidden&&b.style.display!=='none')
 }
 function go(k){
  if(!valid(k))return;
  close();track(k);
  if(k==='matches'&&can('sports'))return sport();
  if(tv)App.go(k);else find(k).click()
 }
 keys=keys.filter(function(k,i,a){return a.indexOf(k)===i&&valid(k)}).slice(0,6);
 var smart=can('smart')&&p.smart!==false&&Array.isArray(p.recent)&&p.recent.length>0;
 if(smart){
  var weights={};p.recent.forEach(function(k,i){weights[k]=(weights[k]||0)+1/(1+i*.25)});
  keys.sort(function(a,b){return (weights[b]||0)-(weights[a]||0)})
 }
 var sig=JSON.stringify([viewer(),tier,keys,opts,skin,p.still,unread,controls(),!!smart]);
 if(old&&old.dataset.sig===sig)return;
 if(old)old.remove();
 if(!keys.length)return;
 var html=document.documentElement;
 html.classList.add('g41night');html.classList.toggle('g41still',!!(p.still||opts.still));
 var accent=({mint:'#62ebc6',sky:'#8acbff',rose:'#ff8898'})[opts.accent];
 html.style.setProperty('--gr41',p.look?looks[skin][1]:accent||looks[skin][1]);
 var shell=document.createElement('section');shell.className='g41 panel41';shell.dataset.skin=skin;shell.dataset.sig=sig;
 if(!p.look&&accent)shell.style.setProperty('--hot',accent);
 var top=node(shell,'div',null,'top41'),cap=node(top,'div');
 node(cap,'small','GRINTA  /  '+tier.toUpperCase(),'brand41');node(cap,'b',smart?'الأقرب لذوقك':'وصول سريع');
 function desk(){
  show('مساحتي',function(add,line){
   add('حساب جرينتا والربط',account,'main41');
   add('تخصيص الرئيسية',personalize);
   if(can('guide'))add('مساعد جرينتا',function(){guide(valid,go)});
   if(can('player'))add('المشغل ومؤقت النوم',player);
   if(can('sports')&&Cloud.allowed('matches')&&window.FanZone)add('المركز الرياضي',sport);
   if(!tv&&document.getElementById('open-list'))add('قائمتي وأكمل المشاهدة',function(){close();document.getElementById('open-list').click()});
   if(tv&&Screens.inbox||!tv&&document.getElementById('open-support'))add('الرسائل · '+unread,function(){close();if(tv)App.go('inbox');else document.getElementById('open-support').click()});
  })
 }
 button(top,'مساحتي'+(unread?' · '+unread:''),desk,'main41');
 var bar=node(shell,'div',null,'g4bar'+(opts.compact?' compact':'')+(opts.still?' still':''));
 bar.setAttribute('role','navigation');bar.setAttribute('aria-label','وصول سريع');
 keys.forEach(function(k){
  var b=button(bar,'',function(){go(k)});b.dataset.quick=k;
  b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';b.appendChild(document.createTextNode(labels[k]));
 });
 var row=node(shell,'div',null,'row41');
 if(can('guide'))button(row,'مساعد جرينتا',function(){guide(valid,go)});
 if(can('sports')&&Cloud.allowed('matches')&&window.FanZone)button(row,'مركز الرياضة',sport);
 var anchor=host.querySelector('.cinema-hero,.hero');
 host.insertBefore(shell,anchor&&anchor.parentNode===host?anchor.nextSibling:host.firstChild)
}
var timer;
new MutationObserver(function(ms){if(timer)return;for(var i=0;i<ms.length;i++){var m=ms[i];if(m.target.id==='cinema-home'||m.target.classList&&m.target.classList.contains('home-inner')||m.addedNodes.length&&m.target.id==='content'){timer=setTimeout(function(){timer=null;refresh()},50);break}}}).observe(document.body,{childList:true,subtree:true});
setInterval(function(){if(!document.hidden)refresh()},2500);
refresh()
})();

(function(){
'use strict';
var styles=document.createElement('style');
styles.textContent=`
html.g42 :is(.extra-grid,.poster-row){gap:14px}
html.g42 :is(.poster-art,.rail .card,.team-row button,.more-grid button,.theme-card){border-radius:16px;overflow:hidden;box-shadow:0 5px 18px #0004}
html.g42 :is(.poster-card,.rail .card,.nav-item,.more-grid button){transition:transform .17s ease,background-color .2s ease}
html.g42 :is(.poster-card,.rail .card,.nav-item,.more-grid button):is(.focused,:focus-visible){outline:3px solid var(--gr41,#81ecd1);outline-offset:-3px;transform:scale(1.025)}
html.g42 :is(#more-sheet,#gr-settings,.fz-panel,#modal-box,.theme-box,.touch-overlay,.support-success-box){background:linear-gradient(145deg,#17293b,#09131f 72%);color:#f2f7fc;border:1px solid #395063;border-radius:22px;box-shadow:0 18px 70px #0007}
html.g42 :is(#extra-mobile,#catalog,#dev-mobile,#daily-mobile,.search-screen,.settings-inner) :is(h2,h3){border-inline-start:4px solid var(--gr41,#81ecd1);padding-inline-start:12px;line-height:1.5}
html.g42 :is(#catalog,#extra-mobile,.search-screen,#gr-settings,.fz-panel,#modal-box) :is(input,select){background:#102033;color:#f4f9ff;border:1px solid #456078;border-radius:13px;min-height:44px}
html.g42 :is(#catalog,#extra-mobile,.search-screen,#gr-settings,.fz-panel,#modal-box) :is(input,button,select):focus-visible{outline:2px solid var(--gr41,#85efd2)}
html.g42 :is(#sidebar,#cinema-nav){background:linear-gradient(155deg,#142337,#09111e);border-color:#34465b}
html.g42 .nav-item.active{box-shadow:inset -4px 0 var(--gr41,#81ecd1);background:#ffffff12}
html.g42 :is(.fz-nav,.more-grid) button{min-height:44px;border-radius:14px}
html.g42 :is(#play-options,#stop,#fullscreen){border-radius:12px;background:#172537;color:#fff}
html.g42 :is(#pl-bar,#gr-transport){background:linear-gradient(0deg,#030913f7,#0a192ad9);border-radius:18px}

html.g41still :is(.poster-card,.rail .card,.nav-item,.more-grid button){transition:none!important}
@media(prefers-reduced-motion:reduce){html.g42 :is(.poster-card,.rail .card,.nav-item,.more-grid button){transition:none!important}}
`;document.head.appendChild(styles);
function enabled(k){return !!(window.Cloud&&Cloud.support&&((Cloud.support().studio4||{}).controls||{})[k]!==false)}
function paint(){document.documentElement.classList.toggle('g42',enabled('visual'))}
paint();setInterval(paint,5000);
function terms(it){
 var words=String(it.name||it.title||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/[^a-zا-ي0-9 ]/g,' ').split(/ +/).filter(function(w){return w.length>2&&!/^(the|and|فيلم|مسلسل|مترجم|مدبلج|[0-9]+)$/.test(w)});
 return words.concat(String(it.genre||it.category||it.group||'').toLowerCase().split(/[,،|]/).map(function(t){return t.trim()}).filter(Boolean)).slice(0,14)
}
window.grPicks42=function(items,kind){
 if(!enabled('picks')||!Cloud.allowed(kind)||!Array.isArray(items)||document.documentElement.classList.contains('kids-mode')||(window.Kids&&Kids.active())||(window.FamilyProfiles&&FamilyProfiles.childMode&&FamilyProfiles.childMode()))return [];
 var saved=new Set((Store.get('watchlist')||[]).concat((Store.get('mobileWatchlist')||[]).map(function(x){return x.key}))),pos=Store.get('progress')||{},w=Object.create(null),type=kind==='vod'?'movie':'series',seen=new Set();
 var list=items.filter(function(x){if(!x||!x.id||seen.has(x.id))return false;seen.add(x.id);return true});
 function known(x){return saved.has(type+':'+x.id)||saved.has(kind+':'+x.id)||pos[kind+':'+x.id]}
 list.filter(known).slice(0,80).forEach(function(x){terms(x).forEach(function(t){w[t]=(w[t]||0)+1})});
 return list.filter(function(x){return !known(x)}).map(function(x){return {it:x,score:terms(x).reduce(function(n,t){return n+Math.min(4,w[t]||0)},0)}}).filter(function(x){return x.score>0}).sort(function(a,b){return b.score-a.score}).slice(0,10).map(function(x){return x.it})
};
})();

(function(){
 const style=document.createElement('style');
 style.textContent=`
body #cinema-home .cinema-hero:not(.score-slide){display:flex!important;position:relative;isolation:isolate;overflow:hidden;flex-direction:column!important;justify-content:flex-end!important;align-items:stretch!important;min-height:clamp(350px,105vw,520px)!important;height:auto!important;background:#080e19;border-radius:22px!important}
body #cinema-home .cinema-hero:not(.score-slide) img.hero-image{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-height:none!important;object-fit:cover!important;object-position:center 28%!important;z-index:-2!important;background:transparent!important;opacity:1!important}
body #cinema-home .cinema-hero:not(.score-slide).wide43 img.hero-image{height:74%!important;object-position:center!important}
body #cinema-home .cinema-hero:not(.score-slide):after{content:"";position:absolute;inset:0;display:block!important;z-index:-1!important;pointer-events:none;background:linear-gradient(0deg,#060a14 1%,#060a14ee 19%,#060a1499 35%,transparent 65%,#060a142e)}
body #cinema-home .cinema-hero:not(.score-slide) .hero-copy{background:transparent!important;position:relative!important;inset:auto!important;width:100%!important;box-sizing:border-box;padding:15px!important;text-shadow:0 2px 8px #000;max-width:none}
body #cinema-home .hero-copy h1{line-height:1.24;font-size:clamp(24px,6vw,42px);margin:6px 0;color:#fff}
body #cinema-home .hero-copy button{min-height:42px;border-radius:13px}
body #cinema-home .hero-copy .hero-tag{color:#fff;background:#121826aa;border:1px solid #ffffff30;border-radius:18px;padding:4px 11px;display:inline-block}
@media(min-width:700px){body #cinema-home .cinema-hero:not(.score-slide){min-height:clamp(345px,47vw,580px)!important}body #cinema-home .cinema-hero:not(.score-slide).wide43 img.hero-image{height:100%!important}body #cinema-home .cinema-hero:not(.score-slide):not(.wide43) img.hero-image{width:50%!important;object-fit:contain!important}body #cinema-home .cinema-hero:not(.score-slide) .hero-copy{width:50%!important;align-self:flex-start;background:linear-gradient(270deg,#080d19cc,transparent)!important}}
`;
 document.head.appendChild(style);
 document.addEventListener('load',function(e){var im=e.target;if(!im.matches||!im.matches('.cinema-hero img.hero-image'))return;var hero=im.closest('.cinema-hero');hero.classList.toggle('wide43',im.naturalWidth>im.naturalHeight*1.2);if(!hero.classList.contains('score-slide')){var bg=hero.firstElementChild;if(bg&&bg.tagName==='DIV'){bg.style.backgroundImage='url('+JSON.stringify(im.src)+')';bg.style.filter='blur(24px) brightness(.55)';bg.style.transform='scale(1.2)'}}},true)
})();
