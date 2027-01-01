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
 if(title==='المركز الرياضي')box.classList.add('sports422');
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
window.grTechnical={player:player,account:account,customize:personalize,can:can};
function sport(){
 if(!can('sports')||!Cloud.allowed('matches'))return;
 show('المركز الرياضي',function(add,line){
  var hidden=!!Store.get('hideScores');
  line(hidden?'إخفاء النتائج مفعّل للفريق':'تابع مباريات فريقك وأخبار اللاعبين وتنبيهات الأهداف');
  if(window.FanZone&&Cloud.allowed('matches'))add('فريقي والمباريات',function(){close();FanZone.open()},'main41');
  if(tv&&Screens.matches&&Cloud.allowed('matches'))add('مباريات اليوم',function(){close();App.go('matches')});
  if(tv&&Screens.tables&&Cloud.allowed('tables'))add('الترتيب والهدافون',function(){close();App.go('tables')});
  if(Cloud.allowed('news'))add('أخبار الرياضة',function(){
   close();
   if(tv){window.grSportsNews=true;App.go('news');return}
   document.getElementById('open-daily').click();
   var attempts=0,wait=setInterval(function(){
    var tabs=document.querySelector('.daily-filters');
    var b=tabs&&Array.from(tabs.querySelectorAll('button')).find(n=>['الرياضة','Sports'].includes(n.textContent.trim()));
    if(!b){if(++attempts>=40)clearInterval(wait);return}
    clearInterval(wait);b.click();
    var section=tabs.closest('section')||tabs;section.style.scrollMarginTop='90px';section.style.minHeight='calc(100vh - 90px)';
    requestAnimationFrame(()=>section.scrollIntoView({block:'start'}))
   },80)
  });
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
 document.querySelectorAll('.fz-entry').forEach(b=>b.hidden=!can('sports')||!Cloud.allowed('matches'));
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
 window.grOpenGuide=()=>guide(valid,go);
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
   add('تخصيص الرئيسية',personalize);add('اللغة / Language',()=>{close();grLanguage(false)});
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
html.g42 #cinema-nav{background:linear-gradient(155deg,#142337,#09111e);border-color:#34465b}
html.g42 #sidebar .nav-item.active{box-shadow:inset -4px 0 var(--ac);background:var(--ac-soft);color:var(--t1)}
html.g42 #sidebar .nav-item.focused{outline-color:var(--ac);background:var(--ac-soft);color:var(--t1)}
html.g42 #sidebar .nav-item.focused .ic{color:inherit}
html.g42 #sidebar .nav-item:not(.active):not(.focused){color:var(--t2)}
html body .news-detail{background:var(--s1);color:var(--t1)}
html body .news-detail .ntitle{color:var(--t1)}
html body .news-detail .ndesc,html body .news-detail .imeta{color:var(--t2)}
html body .card-clubnews b{color:#fff!important;text-shadow:0 1px 4px #000}
html body .card-clubnews:before{background:linear-gradient(transparent,#060913c9 40%,#060913fa)!important}
html[data-club="8201"]:not(.ramadan) body .club-card :is(h2,p,bdi,small),html[data-club="8201"]:not(.ramadan) body .hero :is(.h-title,.h-plot,.h-kicker,.h-meta){color:#142037!important;text-shadow:none!important}
html[data-club="8201"]:not(.ramadan) body .hero-content{background:linear-gradient(270deg,#fffffffa,#fffffff2 85%,transparent);border-radius:18px;padding:14px 20px}
html[data-club="8201"]:not(.ramadan) #sidebar .nav-item.focused .ic{color:white!important}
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

// GRINTA interface language and content selection
(function(){
 var key='grinta.ui.language',language=null;
 try{language=localStorage.getItem(key)}catch(e){}
 var english=language==='en';
 window.grSummary=function(){
  for(var s of arguments){
   if(typeof s!=='string')continue;
   var a=(s.match(/[ء-ي]/g)||[]).length,b=(s.match(/[a-z]/gi)||[]).length;
   if(english?b>a:a>b)return s
  }
  return ''
 };
 var labels=Object.fromEntries(`ضيف اشتراكك|Add a subscription
اشتراك البرنامج - تجربة غير محدودة|App subscription - Unlimited trial
تجربة غير محدودة|Unlimited trial
اشتراك مدى الحياة|Lifetime membership
إسلاميات|Faith
الماتشات|Matches
الجداول|Standings
باقات التجديد|Renewal plans
تفاصيل الاشتراك ›|Plan details ›
أسبوع|Week
شهر|Month
سنة|Year
باقه اسبوعيه|Weekly plan
باقه شهريه|Monthly plan
باقه سنويه|Annual plan
مشاهدة القنوات المجانية|Watch free channels
تجديد اشتراك IPTV|Renew IPTV subscription
إعداد مزوّد الخدمة أو إضافة قائمة M3U|Set up a provider or add an M3U playlist
كلمة السر|Password
اتصال|Connect
إضافة اشتراك البرنامج|Add app subscription
كود التفعيل|Activation code
حفظ وتفعيل|Save and activate
قنوات مجانية|Free channels
القنوات المجانية|Free channels
نقل الاشتراك|Transfer subscription
تجديد الاشتراك|Renew subscription
تسجيل الدخول بالكود|Sign in with a code
أدخل كود التفعيل|Enter activation code
اختر ملف المشاهدة|Select a profile
تغيير الملف|Switch profile
إضافة ملف|Add profile
إدارة الملفات|Manage profiles
وضع الأطفال|Kids mode
الفريق المفضل|Favorite team
اختر فريقك|Choose your team
اختر الثيم|Choose a theme
كل الدوريات|All leagues
ابحث باسم النادي|Search by club
ناديك المفضل|Favorite club
غيّر فريقك|Change your team
تفاصيل الخبر|Read story
مباريات الفريق|Team matches
آخر النتائج|Latest results
تابع مباريات فريقك وأخبار اللاعبين وتنبيهات الأهداف|Follow fixtures, player news and goal alerts
إخفاء النتائج مفعّل للفريق|Scores hidden for this team
جارٍ تحديث بيانات الفريق…|Refreshing team data…
لا توجد مواعيد متاحة حاليًا|No upcoming fixtures available
لم يصل ترتيب موثّق للدوري.|Standings are unavailable
لم يصل سجل موثّق لهذا الفريق بعد.|No results available
يظهر التشكيل عند وصول قائمة أساسية مؤكدة للمباراة.|The lineup will appear once confirmed
المصادر المفعّلة|Enabled sources
حسب المدينة المحددة|Based on your city
مواقيت الصلاة|Prayer times
إعدادات الصلاة والأخبار|Prayer and news settings
الفجر|Dawn
الشروق|Sunrise
الظهر|Noon
العصر|Afternoon
المغرب|Sunset
العشاء|Night
جارٍ تحميل الأخبار|Loading news
لا توجد أخبار|No news
الراديو والقرآن|Radio and Quran
استكشف الإذاعات ←|Explore radio →
اختار القارئ|Choose a reciter
جرّب GRINTA Free · الراديو|Explore GRINTA Free · Radio
من القاهرة للعالم العربي، اختار محطتك المفضلة|Choose your favorite radio station
فيلم مميز|Featured movie
مسلسل مميز|Featured series
▶ تشغيل|▶ Play
البحث الشامل|Global search
العودة للرئيسية|Back to home
إرسال|Send
متصل|Online
غير متصل|Offline
الإشعارات|Notifications
الخصوصية والبيانات|Privacy and data
تلقائي|Automatic
الافتراضي|Default
الاشتراكات|Subscriptions
تفعيل|Activate
تجديد|Renew
الدعم|Support
تواصل معنا|Contact us
إعدادات المشغل|Player settings
الرقابة الأبوية|Parental controls
الشاشة الرئيسية|Home screen
حول البرنامج|About
معلومات الجهاز|Device info
تحديث البرنامج|Update app
العودة|Back
جديد|New
استماع|Listen
ابدأ الآن|Start now
الرئيسية|Home
القنوات|Channels
مباشر|Live
القنوات المباشرة|Live TV
القنوات اللايف|Live TV
أفلام|Movies
الأفلام|Movies
المسلسلات|TV shows
مسلسلات|TV shows
المكتبة|Library
مكتبة|Library
مكتبة الأفلام|Movie library
مكتبة الأفلام والمسلسلات|Movies and shows
سوق جرينتا|Grinta Market
المزيد|More
الإعدادات|Settings
إعدادات|Settings
ترتيب|Reorder
اسحب لتغيير الترتيب|Drag to reorder
تخصيص الرئيسية|Customize home
حساب جرينتا والربط|Account and devices
المشغل ومؤقت النوم|Player and sleep timer
فحص التحديثات|Check for updates
الحساب والاشتراكات|Account and subscriptions
اشتراك القنوات وتفعيل البرنامج|Channel subscription and activation
المظهر والفريق|Appearance and team
الثيمات والتبديل التلقائي والفريق المفضل|Themes, schedules and favorite team
العائلة|Family
الملفات الشخصية ووضع الأطفال|Profiles and parental controls
الدعم الفني|Support
الرسائل والتواصل مع الدعم|Messages and support
الصلاة والأخبار|Prayer and news
مواعيد الصلاة والتنبيهات والأخبار|Prayer times, reminders and news
اللغة|Language
تغيير اللغة|Change language
لا يوجد ملخص متاح بهذه اللغة|No summary available in this language
الأخبار|News
آخر الأخبار|Latest news
أخبار الرياضة|Sports news
مواقيت اليوم|Prayer times
الصلاة التالية|Next prayer
السياسة|Politics
الفن|Arts
عام|General
الرياضة|Sports
المركز الرياضي|Sports center
فريقي والمباريات|My team and matches
المباريات|Matches
مباريات اليوم|Today’s matches
الترتيب والهدافون|Standings and top scorers
المباراة القادمة|Next match
المباريات القادمة|Upcoming matches
آخر خمس مباريات|Last five matches
الترتيب|Standings
التشكيل|Lineup
متابعة الفرق|Follow teams
التنبيهات|Alerts
المصادر|Sources
إغلاق ×|Close ×
إظهار نتائج الفريق|Show scores
إخفاء نتائج الفريق|Hide scores
تشغيل تنبيهات الأهداف|Enable goal alerts
إيقاف تنبيهات الأهداف|Disable goal alerts
تحديث بيانات الفريق|Refresh team
مركز الفريق|Team center
مركز الرياضة|Sports center
تغيير الفريق|Change team
المفضل|Favorite
المفضلة|Favorites
المفضلات|Favorites
قائمتي|My list
قائمتي وأكمل المشاهدة|My list and continue watching
أكمل المشاهدة|Continue watching
متابعة المشاهدة|Continue watching
المشاهدة لاحقًا|Watch later
شاهد الآن|Watch now
مشاهدة|Watch
تشغيل|Play
استكمال|Resume
التفاصيل|Details
المواسم|Seasons
الحلقات|Episodes
الأعلى تقييمًا|Top rated
الأحدث|Latest
عرض الكل|View all
الكل|All
عرض المزيد|Show more
اقرأ المزيد|Read more
عرض أقل|Show less
إضافة للمفضلة|Add to favorites
حذف من المفضلة|Remove from favorites
وصول سريع|Quick access
الأقرب لذوقك|Picked for you
مساحتي|My space
مساعد جرينتا|Grinta assistant
الثيم|Theme
الثيمات|Themes
الملفات|Profiles
الملفات الشخصية|Profiles
ملفات المشاهدة|Viewer profiles
الملف الشخصي|Profile
ضيف اشتراك|Add subscription
إضافة اشتراك|Add subscription
اشتراك القنوات|Channel subscription
اشتراك البرنامج|App subscription
تفعيل البرنامج|Activate app
مدى الحياة|Lifetime
اسم المستخدم|Username
كلمة المرور|Password
اسم الاشتراك|Subscription name
رابط السيرفر|Server URL
دخول|Sign in
تسجيل الدخول|Sign in
تسجيل الخروج|Sign out
تخطي|Skip
تخطّي|Skip
متابعة|Continue
بدء الاستخدام|Get started
رجوع|Back
عودة|Back
إغلاق|Close
تحديث|Refresh
حفظ|Save
تأكيد|Confirm
إلغاء|Cancel
موافق|OK
نعم|Yes
لا|No
تم|Done
فتح|Open
تعديل|Edit
إضافة|Add
حذف|Delete
التالي|Next
السابق|Previous
بحث|Search
البحث|Search
ابحث|Search
رسائل|Messages
الرسائل|Messages
الراديو|Radio
راديو|Radio
القرآن الكريم|Holy Quran
القرآن|Quran
القرآن وقصص الأنبياء|Quran and stories
قصص الأنبياء|Stories of the prophets
اختر القارئ|Choose a reciter
استمع للقصص|Listen to stories
إعادة المحاولة|Retry
جارٍ التحميل…|Loading…
جاري التحميل…|Loading…
شغال|On
مقفول|Off
مفعل|Enabled
غير مفعل|Disabled
المشغل|Player
الصوت|Audio
الترجمة|Subtitles
الجودة|Quality
السرعة|Speed
سرعة التشغيل|Playback speed
مؤقت النوم|Sleep timer
الخصوصية|Privacy
سياسة الخصوصية|Privacy policy`.split('\n').map(s=>s.split('|')));
 function translate(n){
  if(n.nodeType===3){
   var raw=n.data,match=raw.trim(),word=labels[match];
   if(!word&&match.startsWith('اشتراك البرنامج -'))word=match.replace('اشتراك البرنامج','App subscription').replace('تجربة غير محدودة','Unlimited trial').replace('مدى الحياة','Lifetime').replace('ينتهي في','expires');
   if(!word&&/^[0-9]+ (مباراة|نقطة|حلقة|مواسم|صوت)$/.test(match))word=match.replace(/[^ ]+$/,k=>({'مباراة':'played','نقطة':'pts','حلقة':'episodes','مواسم':'seasons','صوت':'votes'})[k]);
   if(!word&&/^(مساحتي|الرسائل) · \d+$/.test(match))word=match.replace(/^[^ ]+/,k=>labels[k]);
   if(typeof word==='string'&&n.parentElement&&!n.parentElement.closest('script,style,textarea,[contenteditable=true],.daily-news,.gr-lang'))n.data=raw.replace(match,word);
   return
  }
  if(n.nodeType!==1)return;
  for(var attr of ['title','placeholder','aria-label']){
   var v=n.getAttribute(attr);if(v&&typeof labels[v]==='string')n.setAttribute(attr,labels[v])
  }
  for(var c of n.childNodes)translate(c)
 }
 if(english){
  document.documentElement.lang='en';document.documentElement.dir='ltr';
  new MutationObserver(events=>events.forEach(e=>{if(e.type==='characterData')translate(e.target);else e.addedNodes.forEach(translate)})).observe(document.body,{childList:true,subtree:true,characterData:true});
  translate(document.body)
 }
 window.grLanguage=function(first){
  if(document.querySelector('.gr-lang'))return;
  var old=document.activeElement,box=document.createElement('dialog');
  box.className='gr-lang';box.dir='ltr';box.style.cssText='position:fixed;inset:0;margin:auto;z-index:2147483647;background:#101c2c;color:white;text-align:center;width:min(88vw,420px);padding:26px;border:1px solid #557381;border-radius:24px;box-shadow:0 0 0 200vmax #030711df';
  box.innerHTML='<strong style="color:#8feecb;letter-spacing:.18em">GRINTA</strong><h2>اختر لغة العرض</h2><p>Choose your language</p>';
  var options=[];
  function dismiss(){window.removeEventListener('keydown',keys,true);box.remove();if(old&&old.isConnected)old.focus()}
  function keys(e){
   var k=e.keyCode;if(![13,27,37,38,39,40,10009,461].includes(k))return;
   e.stopImmediatePropagation();e.preventDefault();
   var i=Math.max(0,options.indexOf(document.activeElement));
   if(k===13)options[i].click();else if(k>=37&&k<=40)options[(i+(k<39?options.length-1:1))%options.length].focus();else if(!first)dismiss()
  }
  function add(s,fn){var b=document.createElement('button');b.textContent=s;b.style.cssText='display:block;width:100%;padding:14px;margin:10px 0;border:1px solid #678297;border-radius:14px;color:white;background:#21354a;font-size:19px';b.onfocus=()=>b.style.outline='3px solid #8feecb';b.onblur=()=>b.style.outline='none';b.onclick=fn;box.append(b);options.push(b)}
  ['ar','en'].forEach(code=>add(code==='ar'?'العربية':'English · Beta',()=>{
   try{localStorage.setItem(key,code)}catch(e){dismiss();return}
   dismiss();if(code!==(language||'ar'))location.reload()
  }));
  if(!first)add(english?'Back':'رجوع',dismiss);
  document.body.append(box);if(box.showModal)box.showModal();else box.setAttribute('open','');
  window.addEventListener('keydown',keys,true);options[english?1:0].focus()
 };
 if(!language)try{
  if(Object.keys(localStorage).some(k=>/^lawhati_(profiles|viewer|club|accounts|subs|fav|theme|playlists)/.test(k)))localStorage.setItem(key,'ar');
  else setTimeout(()=>window.grLanguage(true),300)
 }catch(e){}
})();

// Keep news cards legible even when the club palette is nearly white.
(function(){
 var style=document.createElement('style');
 style.textContent=`
html body .team-row button,html body .daily-dashboard .daily-news>*{background:#152134!important;color:#f7faff!important;border:1px solid #ffffff30!important}
html body .team-row button :is(b,span),html body .daily-dashboard .daily-news :is(b,h3,span,p){color:inherit!important}
html body .team-row button small,html body .daily-dashboard .daily-news small{color:#cfdded!important;opacity:1!important}
html body .cinema-hero .hero-copy :is(h1,p){color:white!important;text-shadow:0 2px 6px #000,0 1px 16px #000!important}
html body .fz-hero{background:linear-gradient(105deg,#08132260,#081322eb 37%,#081322 100%),var(--team)!important}
html body .fz-lead,html body .fz-lead h2,html body .fz-lead p{color:#fff!important}
html body .fz-selected,html body .fz-selected *{color:#091928!important}
.fz-art .kit-real{position:absolute;inset:5%;width:90%;height:80%;object-fit:contain;border-radius:10px}
.fz-art .kit-date{position:absolute;bottom:3%;padding:3px 7px;border-radius:8px;font-size:.68em;background:#07121edb;color:white;direction:ltr}
#more-sheet .more-heading button{min-height:42px}
#more-sheet.reorder .more-grid button{touch-action:none;user-select:none;outline:1px dashed #8feecb;cursor:grab}
#more-sheet.reorder .more-grid .moving{opacity:.6;outline:3px solid #8feecb}
#more-sheet button[data-duplicate],html body .fz-entry[hidden]{display:none!important}
html body .read-dark,html body .read-dark :is(b,small,span,h2,h3){color:#080e17!important;text-shadow:none!important}
html body .read-light,html body .read-light :is(b,small,span,h2,h3){color:#fff!important;text-shadow:none!important}
`;
 document.head.append(style);
 function light(s){
  var m=s.match(/[\d.]+/g);if(!m||m.length<3||+m[3]<.88)return null;
  return m.slice(0,3).reduce((sum,x,i)=>{var c=x/255;return sum+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4))},0)
 }
 var pending=false;
 function schedule(){
  if(pending||document.hidden)return;pending=true;
  requestAnimationFrame(()=>{
   pending=false;
   document.querySelectorAll('.team-heading button,.team-grid button,.daily-filters button,.hero-buttons button,.fz-btn,.more-grid button,#cinema-nav button,.tab.active,.focused:not(.nav-item):not(.g41 *),.daily-section button.selected').forEach(b=>{
    if(!b.getClientRects().length)return;
    var bg=light(getComputedStyle(b).backgroundColor);
    b.classList.toggle('read-dark',bg!==null&&bg>.19);b.classList.toggle('read-light',bg!==null&&bg<=.19)
   })
  })
 }
 new MutationObserver(es=>{if(es.some(e=>e.type==='childList'&&Array.from(e.addedNodes).some(n=>n.nodeType===1)||e.type==='attributes'&&e.target.matches('body,html,button,.tab,.row')))schedule()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 document.addEventListener('focusin',schedule);schedule()
})();

// Shared palette for the shortcuts, campaign artwork and primary actions.
(function(){
 var css=document.createElement('style');
 css.textContent=`
body{--gr-surface:var(--s1,var(--surface,#161822));--gr-ink:var(--t1,var(--text,#f6f7fb));--gr-active:var(--ac,var(--accent,#ff4763))}
html body .g41.panel41,html body #grinta-mobile-offers,html body .home-inner #grinta-dashboard-offers,html body #grinta-tv-plans,html body .gr-mobile-plans-section{
 --tone:var(--gr-active)!important;--hot:var(--gr-active)!important;--g4accent:var(--gr-active)!important;
 color:var(--gr-ink)!important;background:var(--gr-surface)!important;
 background:linear-gradient(118deg,color-mix(in srgb,var(--gr-active) 9%,var(--gr-surface)),var(--gr-surface) 74%)!important;
 border:1px solid #8883!important;border-color:color-mix(in srgb,var(--gr-active) 22%,transparent)!important;
 border-radius:22px!important;box-shadow:0 8px 24px #0001!important
}
html body .g41.panel41 .brand41,html body .g41.panel41 small{color:inherit;opacity:.85}
html body .g41.panel41 .g4bar button,html body .g41.panel41 .row41 button,html body .offer-controls button,html body .gr-mobile-offer-controls button{
 background:#8881!important;background:color-mix(in srgb,var(--gr-ink) 5%,transparent)!important;border:1px solid #8884!important;color:var(--gr-ink)!important
}
html body .g41.panel41 .g4bar svg{color:var(--gr-active);color:color-mix(in srgb,var(--gr-active) 65%,var(--gr-ink))}
html body .g41.panel41 button.main41,html body #grinta-mobile-offers .discover-open,html body #grinta-dashboard-offers .discover-open,html body .g41.panel41 .g4bar button.focused{
 background:var(--gr-active)!important;color:var(--gr-on-active,#10121a)!important;border:0!important;border-radius:14px!important;font-weight:800
}
html body .g41.panel41 .g4bar button.focused svg{color:inherit}
html body #grinta-mobile-offers:before,html body .home-inner #grinta-dashboard-offers:before{opacity:.08}
html body #grinta-mobile-offers:after,html body #grinta-dashboard-offers:after{display:none}
html body #grinta-mobile-offers .gr-mobile-offer-kicker,html body #grinta-dashboard-offers .offer-copy>small{color:var(--gr-ink)!important}
html body #grinta-mobile-offers .gr-mobile-offer-kicker:before,html body #grinta-dashboard-offers .offer-copy>small:before{background:var(--gr-active)}
html body #grinta-mobile-offers.gr-internal{padding:0!important;gap:0;overflow:hidden}
html body #grinta-mobile-offers.gr-internal .gr-mobile-offer-stage{display:flex;align-items:center;position:relative;gap:0;isolation:isolate}
html body #grinta-mobile-offers.gr-internal .gr-mobile-offer-art{width:57%!important;max-height:none;border-radius:0;order:2;box-shadow:none;mask-image:linear-gradient(90deg,black 64%,transparent);-webkit-mask-image:linear-gradient(90deg,black 64%,transparent)}
html body #grinta-mobile-offers.gr-internal .gr-mobile-offer-copy{padding:20px;flex:1;color:var(--gr-ink);z-index:2}
html body #grinta-mobile-offers.gr-internal .gr-mobile-offer-controls{padding:0 12px 12px;gap:16px}
html body #grinta-dashboard-offers.gr-internal{display:flex!important;flex-direction:row-reverse;align-items:stretch;gap:0!important;padding:0!important;overflow:hidden;isolation:isolate}
html body #grinta-dashboard-offers.gr-internal .offer-media{width:54%;height:auto;min-height:292px;box-shadow:none;border-radius:0;mask-image:linear-gradient(90deg,black 65%,transparent);-webkit-mask-image:linear-gradient(90deg,black 65%,transparent)}
html body #grinta-dashboard-offers.gr-internal .offer-copy{flex:1;padding:24px 32px;justify-content:center;color:var(--gr-ink)}
html body #grinta-dashboard-offers.gr-internal .offer-copy>b{font-size:30px;line-height:1.4;color:inherit}
@media(max-width:700px){
 html body #grinta-mobile-offers.gr-internal .gr-mobile-offer-stage{display:block}
 html body #grinta-mobile-offers.gr-internal .gr-mobile-offer-art{width:100%!important;aspect-ratio:1.56!important;mask-image:linear-gradient(black 56%,transparent);-webkit-mask-image:linear-gradient(black 56%,transparent)}
 html body #grinta-mobile-offers.gr-internal .gr-mobile-offer-copy{position:relative;margin-top:-15%;padding:12px 17px 14px;gap:9px}
 html body #grinta-mobile-offers.gr-internal .gr-mobile-offer-copy h2{font-size:clamp(18px,5vw,24px);line-height:1.35;font-weight:850;text-wrap:balance}
 html body #grinta-mobile-offers.gr-internal .discover-open{min-height:44px;padding:10px 20px!important}
 html body #grinta-mobile-offers.gr-internal .gr-mobile-offer-controls button{min-height:42px;min-width:78px}
}
html body .g41[role=dialog],html body .fz-mask .fz-panel,html body #modal-box:has(.sports422),html body #gr-settings{
 --sheet:var(--gr-surface)!important;--hot:var(--gr-active)!important;--tone:var(--gr-active)!important;
 background:var(--gr-surface)!important;color:var(--gr-ink)!important;border-color:#8885!important
}
html body .g41[role=dialog] :is(.muted41,.meta41,small),html body #gr-settings small,html body .fz-mask .fz-panel :is(.fz-source,.fz-lead small,.fz-row small){color:inherit!important;opacity:.85}
html body .g41[role=dialog] button,html body #gr-settings button,html body .fz-panel .fz-btn,html body .fz-entry{
 background:var(--s2,var(--raised,#252838))!important;border:1px solid #8884!important;color:var(--gr-ink)!important
}
html body .sports422 .row41{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-items:stretch}
html body .sports422 .row41>.muted41{grid-column:1/-1;line-height:1.5;padding-bottom:6px}
html body .sports422 .row41 button{margin:0;display:flex;justify-content:center;align-items:center;width:100%;min-width:0;height:4.3em;padding:.45em;line-height:1.2;font-size:clamp(14px,3.7vw,24px);border-radius:14px;overflow-wrap:anywhere}
html body .sports422 .row41 button:last-child:nth-of-type(odd){grid-column:1/-1;height:3.2em}
html body .sports422 .row41 button:is(:focus,:active,.focused),html body .g41[role=dialog] button.main41,html body .fz-panel .fz-btn[aria-pressed=true],html body .fz-panel .fz-selected,html body .fz-panel .fz-selected *{
 color:var(--gr-on-active)!important;background:var(--gr-active)!important;transform:none!important
}
html body .fz-panel .fz-btn:focus,html body .sports422 .row41 button:focus{outline:3px solid var(--gr-active);outline-offset:2px;transform:none}
html body .fz-panel .fz-hero{background:var(--gr-surface)!important;background:linear-gradient(115deg,color-mix(in srgb,var(--gr-active) 19%,var(--gr-surface)),var(--gr-surface) 75%)!important;border-color:var(--gr-active)}
html body .fz-panel :is(.fz-lead,.fz-lead h2,.fz-lead p,.fz-row,.fz-body h3){color:var(--gr-ink)!important}
html body .fz-panel .fz-row{border-color:#8884}html body .fz-panel .fz-row:not(.fz-selected) b,html body .fz-panel .fz-clock{color:var(--gr-ink)!important}
html body .fz-panel .fz-nav{background:var(--gr-surface);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.52em;padding:.7em}
html body .fz-panel .fz-nav:first-of-type{grid-template-columns:repeat(7,minmax(0,1fr))}
html body .fz-panel .fz-nav button,html body .fz-panel .fz-grid button{width:100%;margin:0;min-width:0;min-height:3.4em;line-height:1.2;padding:.35em;font-size:.82em;overflow-wrap:anywhere}
html body .fz-panel .fz-body>.fz-btn{display:block;width:100%;min-height:3em;margin:.45em 0}
@media(max-width:720px){
 html body .fz-panel .fz-nav,html body .fz-panel .fz-nav:first-of-type{grid-template-columns:repeat(3,minmax(0,1fr))}
 html body .fz-panel .fz-nav:first-of-type button:last-child{grid-column:1/-1;min-height:2.8em}
 html body .fz-panel .fz-nav:first-of-type{position:static}
 html body .sports422 .row41 button{font-size:clamp(14px,3.7vw,17px)}
}
html body .gr-story-launch{background:var(--gr-active)!important;color:var(--gr-on-active)!important;border:0;padding:12px 18px;border-radius:16px;font:inherit;font-weight:bold;white-space:normal}
.devotional-tabs+.gr-story-launch{display:block;margin:12px 0;width:100%}
.family-kids-welcome{flex-wrap:wrap}
.family-kids-welcome .gr-story-launch{flex:1 1 100%}
.gr-book{position:fixed;inset:0;margin:auto;background:var(--gr-surface);color:var(--gr-ink);padding:0;border:1px solid #8885;border-radius:23px;width:min(92vw,780px);max-height:90vh;overflow:auto;z-index:2147483647;box-shadow:0 0 0 200vmax #020712da;font:inherit;font-size:clamp(16px,1.42vw,26px)}
.gr-book header{height:clamp(100px,24vh,240px);background:url(art/features422.webp) 99.8% .2%/202% 304% no-repeat}
.gr-book section{padding:1em;text-align:start}
.gr-book h2,.gr-book p{color:inherit!important;line-height:1.7;margin:0 0 .6em;font-size:1.08em}
.gr-book h2{font-size:1.25em}
.gr-book button{color:inherit;background:#8882;width:100%;font:inherit;min-height:48px;padding:.6em;border-radius:.75em;border:1px solid #8885;margin:.22em 0}
.gr-book button:focus,.gr-book button:hover,.gr-book button.focused{background:var(--gr-active);color:var(--gr-on-active);outline:2px solid var(--gr-active);outline-offset:2px}
html[lang=en] .g41,html[lang=en] .g4bar,html[lang=en] .gr-mobile-offer-copy{direction:ltr;text-align:left}
`;
 document.head.append(css);
 var swatch=document.createElement('span');swatch.style.cssText='position:fixed;visibility:hidden;pointer-events:none;color:var(--gr-active)';document.body.append(swatch);
 function palette(){
  var values=getComputedStyle(swatch).color.match(/[\d.]+/g);if(!values)return;
  var l=values.slice(0,3).reduce((sum,v,i)=>{var x=v/255;return sum+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4))},0);
  var ink=l>.179?'#000':'#fff';
  if(document.body.style.getPropertyValue('--gr-on-active')!==ink)document.body.style.setProperty('--gr-on-active',ink)
 }
 var obs=new MutationObserver(palette);
 [document.body,document.documentElement].forEach(el=>obs.observe(el,{attributes:true,attributeFilter:['class','style','data-theme','data-club','data-finish']}));
 palette();
})();
// Local, self-contained stories. No remote links, ad placements or microphone.
(function(){
 var stories=[
 ['يونس والحوت','Yunus and the whale','تخيّل أنك في سفينة تتمايل على الماء. ركب يونس عليه السلام سفينة، ثم صار في البحر وابتلعه حوت كبير.','في الظلمات نادى يونس ربّه واعترف بخطئه. فاستجاب الله له ونجّاه، وأنبت له شجرة من يقطين.','لو أخطأت في حق صديقك، ماذا تفعل؟','أعتذر وأصلح خطئي','ألقي اللوم عليه','سورة الأنبياء ٨٧–٨٨، الصافات ١٣٩–١٤٦',
 'Imagine a ship rocking on the waves. Yunus, peace be upon him, sailed on a ship. He fell into the sea, where a great whale swallowed him.','In the darkness Yunus turned to God and admitted his mistake. God answered him, saved him and grew a gourd plant for him.','What can you do if you hurt a friend?','Apologize and make it right','Blame my friend','Al-Anbiya 87–88, As-Saffat 139–146'],
 ['سليمان والنملة','Sulayman and the ant','هل سمعت يومًا صوت نملة؟ مرّ سليمان عليه السلام بجيشه في وادي النمل. رأت نملة الجيش ونبّهت رفيقاتها أن يدخلن بيوتهن حتى لا يصيبهن أذى من غير قصد.','فهم سليمان كلامها، فتبسّم ودعا الله أن يوفّقه لشكر نعمه وعمل الخير. تخيّل كم كانت النملة صغيرة وكم كان اهتمامها بالآخرين كبيرًا!','رأيت نملًا على الطريق. ماذا تختار؟','أمشي حوله برفق','أدوس عليه','سورة النمل ١٧–١٩',
 'Have you ever heard an ant speak? Sulayman, peace be upon him, passed through a valley with his army. An ant warned the others to go inside their homes so they would not be hurt by accident.','Sulayman understood and smiled. He asked God to help him give thanks and do good. Such a tiny ant cared about so many friends!','What would you do if ants crossed your path?','Step around them gently','Step on them','An-Naml 17–19'],
 ['نوح وصناعة السفينة','Nuh builds a ship','لو أعطاك أحد ألواحًا، ماذا ستصنع؟ بأمر الله بدأ نوح عليه السلام يصنع سفينة. كان بعض الناس يسخرون منه، لكنه استمرّ في العمل.','عندما جاء أمر الله، حمل نوح في السفينة من آمن معه ومن كل زوجين اثنين. جرت السفينة وسط أمواج كالجبال، وحفظ الله من فيها.','لو سخر أحد من عمل طيب تقوم به، ماذا تفعل؟','أواصل العمل بصبر','أترك العمل وأسخر منه','سورة هود ٣٧–٤٤',
 'What would you make with wooden planks? God instructed Nuh, peace be upon him, to build a ship. Some people laughed at him, but he kept working.','When the time came, Nuh took believers and pairs of creatures aboard. The ship sailed among waves like mountains. God kept those aboard safe.','What if someone laughs at the good work you do?','Keep going patiently','Give up and laugh at them','Hud 37–44'],
 ['يوسف وسنوات الخير','Yusuf and the harvest','سبع بقرات سمان، وسبع بقرات هزيلات، وسنابل خضر وأخرى يابسة! كانت هذه رؤيا الملك. من يستطيع تفسيرها؟','بيّن يوسف عليه السلام أنهم سيزرعون سبع سنوات ثم تأتي سنوات شديدة. نصحهم أن يتركوا الحبوب في سنابلها، ويأكلوا ما يحتاجونه فقط حتى يجدوا طعامًا وقت الحاجة.','كيف نحافظ على الطعام؟','نأخذ قدر حاجتنا','نرمي ما تبقّى','سورة يوسف ٤٣–٤٩',
 'Seven well-fed cows, seven thin cows, green ears of grain and dry ones! That was the king’s dream. Who could explain it?','Yusuf, peace be upon him, explained that seven years of crops would be followed by hard years. He advised people to leave grain in its ears and eat only what they needed, saving food for later.','How can we make food last?','Take only what we need','Throw leftovers away','Yusuf 43–49']
 ];
 window.grYoungEnabled=function(){
  return !!(window.Cloud&&Cloud.allowed&&Cloud.allowed('stories')&&(!Cloud.support||(((Cloud.support()||{}).studio4||{}).controls||{}).young!==false))
 };
 window.grBook=function(){
  if(!grYoungEnabled()||document.querySelector('.gr-book'))return;
  if(window.FamilyProfiles&&FamilyProfiles.childMode()&&FamilyProfiles.canWatch&&!FamilyProfiles.canWatch())return U.toast('انتهى وقت المشاهدة اليوم');
  var en=document.documentElement.lang==='en',old=document.activeElement,d=document.createElement('dialog'),i=-1,page=0,idx=en?8:2;
  d.className='gr-book';d.dir=en?'ltr':'rtl';d.setAttribute('aria-label',en?'Prophet stories for kids':'قصص الأنبياء للأطفال');
  var cover=document.createElement('header'),body=document.createElement('section');d.append(cover,body);document.body.appendChild(d);
  if(d.showModal)d.showModal();else d.setAttribute('open','');
  var movie=null,started=0,objectUrl='',meter=0;
  window.grStoryBack=function(){back();return true};
  function pausedAway(){if(document.hidden&&movie)movie.pause()}
  document.addEventListener('visibilitychange',pausedAway);
  function meterTime(){
   var now=Date.now(),seconds=started?Math.min(3,(now-started)/1000):0;
   started=movie&&!movie.paused&&!movie.ended&&!document.hidden&&movie.readyState>=2?now:0;
   if(seconds>0&&window.FamilyProfiles&&FamilyProfiles.childMode()&&FamilyProfiles.limitSeconds()>0){
    meter+=seconds;
    if(meter>=1){var u=FamilyProfiles.usage();u.seconds=Math.min(FamilyProfiles.limitSeconds(),u.seconds+Math.floor(meter));meter%=1;Store.set('kidsUsage',u)}
   }
  }
  function dispose(){
   meterTime();started=0;
   if(movie){var m=movie;movie=null;m.onended=m.onerror=m.onplay=m.onpause=null;m.pause();m.removeAttribute('src');m.load();m.remove()}
   if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=''}
  }
  function close(){dispose();window.grStoryBack=null;document.removeEventListener('visibilitychange',pausedAway);window.removeEventListener('keydown',keys,true);clearInterval(check);d.remove();if(old&&old.isConnected)old.focus()}
  function add(tag,s,fn){var b=document.createElement(tag);b.textContent=s;if(fn)b.onclick=fn;body.append(b);return b}
  function action(s,fn){return add('button',s,fn)}
  function back(){if(i===-1)return close();if(movie){i=-1;draw();return}if(page>0)page--;else i=-1;draw()}
  function keys(e){
   if(![13,27,37,38,39,40,461,10009].includes(e.keyCode))return;
   e.stopImmediatePropagation();e.preventDefault();
   var buttons=Array.from(body.querySelectorAll('button')),n=Math.max(0,buttons.indexOf(document.activeElement));
   if([27,461,10009].includes(e.keyCode))return back();
   if(e.keyCode===13){if(!e.repeat)buttons[n].click();return}
   buttons[(n+buttons.length+([38,en?37:39].includes(e.keyCode)?-1:1))%buttons.length].focus()
  }
  function draw(){
   dispose();body.replaceChildren();var t=stories[i];cover.style.display=i<0?'block':'none';
   add('h2',i<0?(en?'Prophet stories for kids':'قصص الأنبياء للأطفال'):t[en?1:0]);
   if(i<0){
    add('small',en?'Illustrated videos · Arabic narration':'فيديوهات مصوّرة بصوت عربي');
    stories.forEach((s,j)=>action('▶  '+s[en?1:0],()=>{i=j;page=-1;draw()}))
   }else if(page===-1){
    var v=movie=document.createElement('video');v.playsInline=true;v.setAttribute('playsinline','');v.disablePictureInPicture=true;
    v.style.cssText='display:block;position:static;width:100%;height:auto;aspect-ratio:16/9;max-height:48vh;object-fit:contain;background:black;border-radius:14px';
    v.setAttribute('aria-label',t[en?1:0]);body.append(v);
    var status=add('small',en?'Loading…':'جارٍ التحميل…');
    function start(){if(movie===v&&grYoungEnabled())v.play().catch(()=>{if(movie===v)status.textContent=en?'Press Play':'اضغط تشغيل'})}
    var toggle=action(en?'Play':'تشغيل',()=>{if(v.paused)start();else v.pause()});
    action(en?'Read the story':'اقرأ القصة',()=>{page=0;draw()});
    v.ontimeupdate=()=>{if(movie===v&&v.duration)status.textContent=Math.floor(v.currentTime)+' / '+Math.floor(v.duration)+(en?' sec':' ثانية')};
    v.onplaying=()=>{if(movie===v)started=Date.now()};
    v.onplay=()=>{toggle.textContent=en?'Pause':'إيقاف مؤقت'};
    v.onpause=()=>{meterTime();toggle.textContent=en?'Resume':'استكمل'};
    v.onended=()=>{page=2;draw()};
    v.onerror=()=>{status.textContent=en?'Video unavailable. Read the story below.':'تعذر تشغيل الفيديو. يمكنك قراءة القصة.'};
    var src='art/kids'+i+'.mp4';
    if(location.hostname==='appassets.androidplatform.net'){
     fetch(src).then(r=>{if(!r.ok)throw Error('media');return r.blob()}).then(blob=>{
      if(movie!==v)return;objectUrl=URL.createObjectURL(blob);v.src=objectUrl;start()
     }).catch(()=>{if(movie===v){v.src=src;start()}})
    }else{v.src=src;start()}
   }
   else if(page<2){
    add('p',t[idx+page]);action(page===0?(en?'What happened next?':'وبعدين؟'):(en?'Try a question':'جرّب تجاوب'),()=>{page++;draw()});
   }else if(page===2){
    add('p',t[idx+2]);var msg=add('p','');msg.setAttribute('role','status');
    (i%2?[4,3]:[3,4]).forEach(k=>action(t[idx+k],()=>{if(k===3){page++;draw()}else msg.textContent=en?'Think again. You can do it!':'فكّر تاني، أنت تقدر!'}))
   }else{
    add('p',en?'Well done!':'أحسنت يا بطل!');add('p',t[idx+3]);add('small',t[idx+5]);
    action(en?'Another story':'قصة تانية',()=>{i=-1;draw()})
   }
   if(i>=0)action(en?'All stories':'كل القصص',()=>{i=-1;draw()});
   action(en?'Close':'إغلاق',close);body.querySelector('button').focus({preventScroll:true});d.scrollTop=0
  }
  var check=setInterval(()=>{meterTime();if(!d.isConnected||!grYoungEnabled()||window.FamilyProfiles&&FamilyProfiles.childMode()&&FamilyProfiles.canWatch&&!FamilyProfiles.canWatch())close()},700);
  d.oncancel=e=>{e.preventDefault();back()};window.addEventListener('keydown',keys,true);draw()
 };
 function launch(){
  if(!grYoungEnabled()){document.querySelectorAll('.gr-story-launch').forEach(b=>b.remove());return}
  document.querySelectorAll('.family-kids-welcome,.kids-screen .kd-head,.devotional-tabs,.dev-head>.dev-actions').forEach(host=>{
   if(host.querySelector('.gr-story-launch')||host.nextElementSibling&&host.nextElementSibling.matches('.gr-story-launch'))return;
   var b=document.createElement('button');b.type='button';b.className='gr-story-launch';b.textContent=document.documentElement.lang==='en'?'Prophet stories for kids':'قصص الأنبياء للأطفال';
   if(host.matches('.devotional-tabs'))host.after(b);
   if(host.matches('.kd-head,.dev-actions')&&window.Nav&&Nav.make)Nav.make(b,window.grBook);else b.onclick=window.grBook;
   if(!b.isConnected)host.append(b)
  })
 }
 window.grLaunchStories=launch;setInterval(()=>{if(!document.hidden)launch()},900)
})();