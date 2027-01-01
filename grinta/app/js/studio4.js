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

 var lex=Object.assign(Object.create(null),{"إغلاق":"Close","قصص الأنبياء":"Stories of the prophets","رجوع":"Back","إلغاء":"Cancel","دقيقة":"minute","د. علي بشير أحمد":"Dr. Ali Bashir Ahmed","تشغيل":"Play","إيقاف مؤقت":"Pause","التالي":"Next","السابق":"Previous","المفضلة":"Favorites","حفظ":"Save","مباشر":"Live","مسلسل":"Series","أفلام":"Movies","صوت":"votes","فيلم":"Movie","قناة":"Channel","حذف":"Delete","أإآ":"Aaah!","مسلسلات":"Serials","الدعم الفني":"Technical support","سوق جرينتا":"Grinta Market","شغال":"On","تفعيل":"Activate","وضع الأطفال":"Kids mode","تمام":"OK","المركز الرياضي":"Sports center","مساعد جرينتا":"Our assistant","بحث":"Search","جاري التحميل":"Loading","استكمال":"Resume","الراديو":"Radio","الصوت":"Audio","مدى الحياة":"Lifetime","القراء":"Reciters","مصادر الصور":"Image credits","مؤقت النوم":"Sleep timer","مركز الفريق":"Team center","المشغل ومؤقت النوم":"Player and sleep timer","ج.م":"EGP","الرياضة":"Sports","المشغّل":"Player","متبقي":"Remaining","عالمي":"International","كمّل المشاهدة":"Continue watching","المكتبة":"Library","إيقاف":"Stop","القرآن الكريم":"Holy Quran","مقفول":"Off","عربي":"Arabic","رابط":"Link","نتيجة":"Result","فتح":"Open","ينتهي في":"Expires on","المسلسلات":"TV shows","تجربة غير محدودة":"Unlimited trial","إعلان":"Ad","رقم":"Number","خروج":"Exit","يوم":"day","التحميلات":"Downloads","دراما":"Drama","حساب جرينتا":"Grinta account","مصر":"Egypt","أطفال":"Kids","قنوات مجانية":"Free channels","وثائقي":"Documentary","اتشالت من المفضلة":"Removed from favorites","لوحة الإعلانات":"Ads dashboard","أرقام":"Digits","جارٍ الاتصال":"Connecting","القنوات المجانية":"Free channels","سعود الشريم":"Saud Al-Shuraim","حفظ علامة":"Bookmark","إعلان جديد":"New announcement","مفيش نتائج":"No results","التقييم":"Rating","بعد":"in","مفيش اشتراك محفوظ":"No saved subscription","الحلقة الجاية":"Next episode","القنوات":"Channels","عيار":"Karat","حساب جرينتا والربط":"Granta's account and the connection","تخصيص الرئيسية":"Main allocation","الحسابات العائلية":"Family profiles","الشاشة":"Display","اتضافت للمفضلة":"Added to favorites","إعادة المحاولة":"Retry","أخبار":"News","الإعدادات":"Settings","انتهت مهلة الاتصال":"Connection timed out","ثانية":"seconds","تقسيم الشاشة":"Split screen","من الموبايل":"From your phone","الرمز غلط":"Incorrect PIN","انشره لكل الأجهزة":"Publish to all devices","اضغط":"Press","الأفلام":"Movies","تعذّر تحميل الحلقات":"Could not load episodes","سينما":"Cinema","المباريات القادمة":"Upcoming matches","مدبلج":"Dubbed","مترجم":"Subtitled","قائمتي":"My list","يناير":"January","فبراير":"February","مارس":"March","أبريل":"April","مايو":"May","يونيو":"June","يوليو":"July","أغسطس":"August","سبتمبر":"September","أكتوبر":"October","نوفمبر":"November","ديسمبر":"December","شهري":"Monthly","سنوي":"Annual","الأرقام من الريموت":"Use the remote keypad","يمسح رقم":"Delete one digit","الأزرق لإعادة الاتصال · رقم التليفزيون":"Blue to reconnect · TV number","شغال لحد":"Active until","الاشتراك في البرنامج":"App subscription","اختار عدد النجوم الأول":"Select a star rating first","مواقيت الصلاة":"Prayer times","آخر الأخبار":"Latest news","الحصري":"Al-Husary","العفاسي":"Alafasy","المنشاوي":"Al-Minshawi","محمد جبريل":"Mohamed Jibreel","ماهر المعيقلي":"Maher Al-Muaiqly","محمود علي البنا":"Mahmoud Ali Al-Banna","عادل الكلباني":"Adel Al-Kalbani","ناصر القطامي":"Nasser Al-Qatami","ياسر الدوسري":"Yasser Al-Dosari","سعد الغامدي":"Saad Al-Ghamdi","عبدالرحمن السديس":"Abdul Rahman Al-Sudais","تعديل":"Edit","تجربة · هدف":"Goal alert preview","هدف":"Goal","مباراة":"played","إرسال":"Send","أيام":"days","بدون تصنيف":"Uncategorized","إلغاء المؤقت":"Cancel timer","التوقيتات غير متاحة لهذا التسجيل":"Timing unavailable for this recording","أضف إلى قائمة":"Add to playlist","تأكيد الحذف":"Confirm deletion","الاستكمال بين الأجهزة":"Resume across devices","خيارات الاستماع":"Listening options","تحميل":"Download","تم التحميل · حذف":"Downloaded · Delete","حذف النسخة المحملة":"Delete download","مجود":"Mujawwad","كرة":"Football","دوري":"League","أكشن":"Action","رعب":"Horror","كوميدي":"Comedy","رومانسي":"Romance","مبدئي":"Preliminary","محدود":"Limited","الجمهور":"Audience","تفضيلاتي":"My preferences","ماتش":"Match","وصول سريع":"Quick access","مساحتي":"My space","لسه مفيش اشتراك":"No subscription yet","إعلانات":"Ads","جارٍ التحميل":"Loading","موعد الصلاة قريب":"Prayer time is approaching","رياضة":"Sports","إلى":"to","أصفر":"Yellow","انتهى وقت المشاهدة اليوم. اطلب من ولي الأمر تمديد الوقت":"Time is up for today. Ask a parent for more time","الأصلي":"Original","اللغة":"Language","أسبوع":"Week","شهر":"Month","سنة":"Year","حتى":"until","الكل":"All","الفجر":"Dawn","العصر":"Afternoon","محمود خليل الحصري":"Mahmoud Khalil Al-Husary","محمد صديق المنشاوي":"Mohamed Siddiq Al-Minshawi","محمد رفعت":"Mohamed Refaat","مصطفى إسماعيل":"Mustafa Ismail","استئناف":"Resume","الترجمة":"Subtitles","اسم المستخدم":"Username","ساعة":"hour","الجمعة":"Friday","ريموت الموبايل":"Phone remote","الرمز لازم يكون من":"PIN length must be","من الإعدادات":"In settings","بأرقام الريموت":"Use the remote keypad","تحديث":"Refresh","القنوات المفضلة":"Favorite channels","جارٍ تحميل القائمة":"Loading list","الإجمالي":"Total","إعادة التحميل":"Reload","جارٍ تحميل الحلقات":"Loading episodes","تلقائي":"Automatic","رابط مزوّد الخدمة":"Provider URL","أجل":"Postponed","الغي":"Canceled","الموسم":"Season","المزيد":"More","باقات التجديد":"Renewal plans","مدة خاصة":"Custom duration","الحالة":"Status","نوع الاشتراك":"Subscription type","ابعت":"Send","عام":"General","تفاصيل الخبر":"Read story","الأخبار":"News","أعمال":"Titles","شاهدت مؤخراً":"Recently watched","سجل التنبيهات":"Notification history","ترجمة":"Subtitles","الترتيب":"Standings","لا توجد مواعيد متاحة حاليًا":"No fixtures available","تم إرسال الرسالة بنجاح":"Message sent","جاري الإرسال":"Sending","فيلم جديد":"New movie","مسلسل جديد أو محدث":"New or updated series","تنويه":"Notice","اسم القائمة":"List name","حذف القائمة":"Delete list","م.ب":"MB","القرآن وقصص الأنبياء":"Quran and stories","قارئ":"Reciter","رجوع للقراء":"Back to reciters","ابحث بالاسم":"Search by name","حرب":"War","تشويق":"Thriller","جريمة":"Crime","خيال علمي":"Science fiction","كل الأفلام":"All movies","اكتب رسالتك":"Type your message","جارٍ التحقق":"Checking","تقييم":"Rating","اكشن":"Action","عرض":"Show","اشتراك":"Subscription","الثيم":"Theme","ضيف اشتراكك":"Add subscription","الحساب والاشتراك":"Account and subscription","غير محدد":"Not set","لسه مبدأتش":"Not started","وقفت عند":"Paused at","المكتبات":"Libraries","انتهت":"Ended","إعادة":"Replay","فرنسي":"French","ألماني":"German","هيظهر أول ما النت يوصل":"Available when you reconnect","نص الإعلان":"Ad text","إعلانات الشريط اللي تحت":"Ticker ads","على":"on","جودة البث":"Stream quality","آخر النتائج":"Latest results","وضع الأطفال يعرض محتوى الأطفال فقط":"Kids mode only shows content for children","اطفال":"Kids","كرتون":"Cartoons","انمي":"Anime","أنمي":"Anime","الصلاة والأخبار":"Prayer and news","مكتبة الأفلام":"Movie library","ليالي رمضان":"Ramadan nights","السياسة":"Politics","الفن":"Arts","تعذّر تحميل الأخبار":"Unable to load news","الشيخ هيثم الدخين":"Haitham Al-Dokhin","عبدالله الجهني":"Abdullah Al-Juhany","إزالة العلامة":"Remove bookmark","تحميل التسجيل":"Download recording","فتح المشغل الكامل":"Full player","مسار":"Track","الأساسي":"Primary","إضافة ملف":"Add profile","بلا حد":"Unlimited","تعديل الملف":"Edit profile","ملفات":"Profiles","اكتب اسم الملف":"Enter a profile name","التصنيف":"Category","كتم صوت":"Mute","تشغيل صوت":"Unmute","الدوري الإنجليزي":"Premier League","الدوري المصري":"Egyptian Premier League","أخبار الرياضة":"Sports news","الرمز":"Code","فحص التشغيل":"Playback test","مفضلة":"Favorite","خطأ":"Error","في مشغّل التليفزيون":"In the TV player","الجديد":"Latest","جديد":"New","مين بيتفرج":"Who’s watching","تعذّر تحميل المكتبة":"Library unavailable","إشعارات الصلاة":"Prayer notifications","اختيار":"Select","القصص":"Stories","الاشتراك":"Subscription","إأآ":"Aaah!","الماتشات":"Musketeers","الشريط بقى إعلانات":"The tape is still ads","الشريط بقى أخبار":"The tape's still news","اختار رمز للوحة الإعلانات":"Choose a code for the billboard","أرقام أو أكتر":"Figures or numbers","الرمز ده بيحمي الإعلانات من أي حد يغيّرها على التليفزيون":"The code is to protect the ads from any limit that changes them on television","رمز لوحة الإعلانات":"The billboard","إعلاناتك":"Your ads","الإعلانات دي بتظهر على التليفزيون ده على طول. عشان توصل لكل اللي مشغّلين التطبيق اضغط":"D's ads are on TV","كلام بس، من غير روابط":"Just talk. No connections","يبدأ من":"Starts who","اختياري، مثلاً":"My choice, for example","اختياري":"My choice","وقت البداية اختياري":"First time, my choice","مع المنطقة الزمنية":"With the time zone","مدة العرض بالدقائق":"Duration of the presentation by minutes","اكتب نص الإعلان":"Write the script","اكتب التاريخ كده":"Write history like that","المدة من دقيقة لحد":"It's only a minute","راجع وقت البداية":"Check the start time","لفوق":"Up","تعديل إعلان":"Amendment of the Declaration","ريموت الموبايل، افتح صفحة الموبايل":"Remot Mobile, open the mobile page","وبعدها":"And then","انسخ النص":"Copy that","افتح ملف الإعلانات على":"Open the ad file on me","امسح القديم والزق الجديد، واضغط":"Wipe the old and new slip, press","كل تليفزيون مشغّل التطبيق هيجيب الإعلانات الجديدة خلال نص ساعة تقريباً":"Every TV operator is answering the new ads in about an hour","النشر لكل الأجهزة":"Publishing of all equipment","خدمة التطبيق مش شغالة دلوقتي. ده النص اللي يتحط في ملف":"Apply service is busy","تعذّر تحميل التصنيف. جرّب تاني":"Cannot load category. Try again","عرض المزيد":"Show more","تكبير الفيديو":"Expand video","تغيير مزوّد الخدمة":"Change provider","تم تفعيل":"Activated","تم قبول الكود. جارٍ تحديث الاشتراك":"Code accepted. Updating subscription","زجاج":"Glass","ليلي هادي":"Quiet night","نيون":"Neon","ملعب":"Stadium","محيط":"Ocean","ملكي":"Royal","الأحمر":"Red","كل الدوريات":"All leagues","إنجلترا":"England","إسبانيا":"Spain","إيطاليا":"Italy","ألمانيا":"Germany","فرنسا":"France","السعودية":"Saudi Arabia","اختيار الثيم":"Select theme","مركز الفريق والمتابعة":"Team center and following","التفاصيل":"Details","الحلقات":"Episodes","التقييم غير متاح":"Rating unavailable","سينما واسعة":"Widescreen","المدرّج":"Grandstand","زجاج مضيء":"Bright glass","خفيف":"Minimal","شكل العرض · يحتفظ بألوان الثيم":"Display style · Keep theme colors","شكل العرض الحالي":"Current display style","يومي":"Daily","أسبوعي":"Weekly","تجريبي حتى":"Trial until","اشتراك البرنامج":"App subscription","جاري مراجعة الاشتراك":"Checking subscription","استنى لحظات، مش محتاج تدخل الكود دلوقتي":"Please wait. No code is needed yet","تعذّر حفظ بيانات التفعيل":"Unable to save activation","تعذّر استرجاع تسجيل الجهاز":"Unable to restore device registration","انتهت التجربة المجانية":"Free trial ended","تواصل مع الدعم الفني لتجديد اشتراكك، ثم أدخل كود التفعيل":"Contact support to renew, then enter your activation code","اشتراكك في البرنامج خلص":"Your subscription has expired","كلّم الدعم الفني علشان تجدد، وبعدين ادخل الكود الجديد هنا":"Contact support to renew and enter the new code here","الاشتراك ده موقوف":"This subscription is suspended","كلّم":"Contact","علشان تعرف السبب":"for details","البرنامج محتاج إنترنت":"Internet connection required","التليفزيون ما اتصلش بالإنترنت من فترة. وصّله بالإنترنت وهيفتح لوحده":"Reconnect your TV to the internet to resume","ادخل كود التفعيل اللي وصلك":"Enter your activation code","الكود ده غلط. راجعه وجرّب تاني":"Check the code and try again","الكود ده شغال على تليفزيون تاني":"Code already active on another TV","الكود ده موقوف":"Code disabled","الكود ده مدته خلصت":"Code expired","جربت كتير. استنى ساعة وجرّب تاني":"Too many attempts. Try again in an hour","مفيش اتصال بالسيرفر. اتأكد من الإنترنت":"Server unavailable. Check your connection","انتظر اكتمال المزامنة ثم اضغط":"Wait for sync to finish, then press","لازم الكود يبقى":"Code length must be","بفعّل الكود":"Activating","مقدرتش أفعّل الكود":"Activation failed","اضغط الأزرق لتحديث حالة التفعيل":"Press blue to refresh activation","البرنامج اتفعّل. استمتع بالمشاهدة":"Activated. Enjoy watching","تعذر الاتصال بخدمة التفعيل":"Unable to reach activation service","شغال مدى الحياة":"Lifetime access","باسم":"Registered to","ادخل كود تجديد":"Enter renewal code","كود تجديد":"Renewal code","ادخل الكود الجديد. لو اشتراكك لسه شغال، المدة الجديدة بتتزوّد على اللي فاضل":"If you're involved in a bush, the new time is getting fed up to me","التواصل مع الدعم الفني":"Communication with substantive support","قيّم البرنامج بالأسهم واضغط":"Appraise the program with the stock and press","ولو عندك رأي أو مشكلة، امسح الكود بالموبايل واكتبها، وسيب رقمك لو حابب نرجعلك":"And if you have an opinion or a problem, wipe the code with the pipes and write it down","شكراً، تقييمك وصل":"Thanks for your rating","بعت تقييمات كتير النهارده، جرّب بكرة":"Daily limit reached. Try tomorrow","مفيش اتصال دلوقتي، جرّب بعد شوية":"Offline. Try again later","رسالة من":"Message from","جاري الاتصال":"Connecting","الحساب: التفعيل والدعم الفني":"Account, activation and support","التواصل مع الدعم الفني وتقييم البرنامج":"Support and feedback","جارٍ تحميل الأخبار":"Loading news","الشروق":"Sunrise","الظهر":"Noon","المغرب":"Sunset","العشاء":"Night","صافي":"Clear","غائم جزئياً":"Partly cloudy","غائم":"Cloudy","شبورة":"Fog","رذاذ":"Drizzle","مطر":"Rain","تلج":"Snow","عاصفة رعدية":"Thunderstorm","مشاري راشد العفاسي":"Mishary Rashid Alafasy","عبدالباسط":"Abdul Basit","عبد الباسط عبد الصمد":"Abdul Basit Abdus Samad","محمدرفعت":"Mohamed Refaat","الشريم":"Al-Shuraim","مصطفىاسماعيل":"Mustafa Ismail","ملكية عامة. المصدر":"Public domain. Source","إعادة استخدام وفق صفحة المصدر":"See source for reuse terms","عبد الباسط":"Abdul Basit","ملكية عامة":"Public domain","محمد رفعت · ملكية عامة وفق المصدر":"Mohamed Refaat · Public domain","مصطفى إسماعيل · مؤلف غير معروف، اقتصاص للصورة":"Mustafa Ismail · Cropped photo by unknown artist","أغلفة القصص والزخارف من تصميم":"Story cover design by","مكتبة القصص الصوتية":"Audio stories","قارئ القرآن الكريم":"Quran reciter","استئناف التشغيل":"Resume playback","رجوع ١٥ ثانية":"Back 15 seconds","تقديم ١٥ ثانية":"Forward 15 seconds","إيقاف التشغيل":"Stop playback","مشغل الصوت":"Audio player","موضع التشغيل":"Playback position","فتح مشغل الصوت":"Open audio player","دليل القراء غير متاح":"Reciters unavailable","سورة":"Surah","دقيقة على صلاة":"minutes until prayer","حان وقت صلاة":"Prayer time","تقبّل الله طاعتكم":"May God accept your prayers","من القاهرة للعالم العربي، اختار محطتك المفضلة":"Choose a station from Cairo and beyond","استكشف الإذاعات":"Explore radio","إذاعة القرآن الكريم":"Quran Radio","اسمع إذاعة القرآن الكريم من القاهرة على الراديو":"Listen to Quran Radio from Cairo","افتح إذاعات القرآن":"Open Quran stations","اختار القارئ والسورة واسمع التلاوة بصوتك المفضّل":"Choose a reciter and a surah","اختار قارئ":"Choose a reciter","من قصة نوح لباقي قصص الأنبياء، اختار قصة واسمعها":"Discover and listen to stories of the prophets","استمع للقصص":"Listen to stories","اختار فيلم الليلة من المكتبة حسب النوع أو التقييم":"Find a movie by genre or rating","افتح المكتبة":"Open library","اكتشف العروض المتاحة لجهازك في سوق جرينتا":"Explore offers available for your device in Grinta Market","تصفّح السوق":"Browse market","تابع نتائج فريقك ومواعيد مبارياته وترتيبه":"Follow your team’s results, schedule and standings","تابع فريقك":"Follow your team","قصص الأنبياء للأطفال":"Prophet stories for kids","شاهد حكاية مصوّرة بصوت عربي وجاوب على سؤالها":"Watch a story in Arabic and try the quiz","شاهد مع طفلك":"Watch together","البث المباشر":"Live TV","اختار قناتك وابدأ المشاهدة مباشرة":"Choose a channel and start watching","افتح القنوات":"Open channels","اقرأ أحدث الأخبار واختر القسم اللي يهمك":"Read the latest headlines in your favorite section","تصفّح الأخبار":"Browse news","دور على فيلمك وشوف تفاصيله قبل ما تبدأ":"Find a movie and check its details before watching","استكشف الأفلام":"Explore movies","اربط أجهزتك وتابع مفضلاتك من نفس الحساب":"Connect devices and sync favorites using one account","إدارة الأجهزة":"Manage devices","اختار مسلسلك وتابع الحلقات حسب الموسم":"Browse episodes of your favorite shows by season","استكشف المسلسلات":"Explore shows","رتّب اختصاراتك وخلي اللي بتحبه قدامك":"Put your favorite shortcuts within reach","خصص شاشتك":"Customize home","حدّد وقت إيقاف المشاهدة وتحكم في سرعة الفيديو":"Set a sleep timer and adjust playback speed","إعدادات المشغل":"Player settings","اكتشف اختصارات تساعدك توصل للي بتدور عليه":"Find shortcuts to the features you need","افتح المساعد":"Open assistant","ارجع لقنواتك المفضلة من مكان واحد":"Find your favorite channels in one place","افتح المفضلة":"Open favorites","البحث":"Search","ابحث عن القنوات والأفلام والمسلسلات":"Search channels, movies and shows","ابدأ البحث":"Start searching","جرّب":"Try","اكتشف":"Discover","اقرأ المزيد":"Read more","لا يوجد ملخص متاح بهذه اللغة":"No summary available in this language","بطولة":"Starring","طاقم التمثيل":"Cast","استكمال المشاهدة":"Continue watching","مسح السجل":"Clear history","إعدادات المشغّل":"Player settings","سرعة التشغيل":"Playback speed","اكتب رمز ولي الأمر لإدارة الملفات":"Enter the parent PIN to manage profiles","عمر مرموش":"Omar Ramos","شيكابالا":"Chipala","تليجراف مصر":"Telegraph Egypt","محمود كهربا":"Mahmoud Kruna","عبد الله السعيد":"Abdullah Al-Said","محمد هاني":"Muhammad Hani","محمد مجدي أفشة":"Muhammad Majdi Afisha","محمود تريزيجيه":"Mahmoud Treziji","يوزوا كيميش":"Yozo Kimish!","كاي هافرتز":"Kai Havtz","إيرلينغ هالاند":"Irling Haland","فيل فودين":"Phil Fodden","كيليان مبابي":"Kelian Mappa","كريستيانو رونالدو":"Christiano Ronaldo","محمد عبد المنعم":"Muhammad Abdul-Mun al-Ma &apos; im","روبرت ليفاندوفسكي":"Robert Levandowski","كريم بنزيما":"Karim Benzima","علي جبر":"Ali Gabr","أحمد حجازي":"Ahmed Hajazi","عمرو السولية":"Omero Sully","مروان محسن":"Marwan Mohsen","هاري كين":"Harry Kane","جمال موسيالا":"Jamal Musiyala","محمد صلاح":"Muhammad Salah","محمد الشناوي":"Muhammad al-Shanawa","أحمد فتحي":"Ahmed Fathi","الأيام المصرية":"Egyptian days","حان موعد المباراة":"It's game time","تأجيل":"Adjournment","مؤجل":"Deferred","ملغاة":"Aborted","مؤكد":"Sure","انطلاق المباراة":"The game's off","هدف عكسي":"Reverse target","تصحيح النتيجة":"Correction of outcome","تحديث النتيجة":"Update of outcome","نهاية المباراة":"End of game","نهاية الشوط الأول":"End of the first half","شاهد":"Watch","المباراة القادمة":"Next game","الساعة لم تُحدد":"The clock's not set","المباريات":"Games","التشكيل":"Composition","متابعة الفرق":"Follow-up to variances","التنبيهات":"Alerts","المصادر":"Sources","صورة القميص":"Picture of the shirt","جارٍ تحديث بيانات الفريق":"Team data update ongoing","تحديث بيانات الفريق":"Refresh team","آخر خمس مباريات · النتائج مخفية":"The last five games: the results are hidden","آخر خمس مباريات":"Last five games","لم يصل سجل موثّق لهذا الفريق بعد":"No documented record of this team yet","الترتيب مخفي لتجنب كشف النتيجة":"The arrangement is hidden to avoid a finding","ترتيب جزئي حسب النتائج المتاحة":"Partial arrangement by available results","الترتيب حسب النقاط وفارق الأهداف":"Order by point and difference of objectives","نقطة":"points","لم يصل ترتيب موثّق للدوري":"Not a certified patrol arrangement","آخر تشكيل مؤكد":"Last confirmed lineup","التشكيل المؤكد":"Confirmed lineup","يظهر التشكيل عند وصول قائمة أساسية مؤكدة للمباراة":"The formation appears upon arrival of a confirmed core list of matches","فريق الثيم":"The garrison team","فريق تتابعه. اضغط اسم فريق لتغيير المتابعة":"Squeeze the name of a follow-up change team","إظهار النتائج وتنبيهات الأهداف":"Show scores and goal alerts","إخفاء النتائج وإيقاف التنبيهات":"Hide scores and goal alerts","تجربة تنبيه هدف":"Preview goal alert","وقت جلب البيانات":"Last updated","آخر تحديث":"Last update","التغطية حسب توافر البيانات":"Coverage by data availability","رسالتك وصلت للدعم الفني":"Your letter's arrived for technical support","رسائل الدعم":"Support letters","لسه مفيش رسايل":"For his sake","إنت":"You","اشتراك القنوات - تاريخ الانتهاء غير متاح":"Participation of channels - completion date not available","اشتراك القنوات - انتهى":"Canal involvement. Over","تواصل مع الدعم للتجديد":"Continuation with support for renovation","اشتراك القنوات - باقي":"Contribution of channels - rest","اشتراك القنوات - ينتهي في":"Canal involvement - ends in","اشتراك القنوات قرب ينتهي: باقي":"Canal subscription near ends:","بيانات الدخول غير مقبولة":"Entry data are unacceptable","كل القنوات":"All channels","بيانات الدخول مش مقبولة من السيرفر":"Entry data is not acceptable to the server","الرابط مفيهوش قنوات":"The link's a tactic","القائمة مش موجودة":"The list isn't there","مركز الاستماع":"Hearing centre","راجع القيمة المطلوبة":"Check the required value","هيتوقف الصوت بعد":"It's stopped after","تم إلغاء المؤقت":"Temporary cancellation","انتهى مؤقت النوم":"Time's up","مؤقت النوم · القرآن والراديو":"Temporary sleep: Koran and Radio","مدة مخصصة":"Ad hoc duration","الدقائق من ١ إلى ٧٢٠":"Minutes 1 to 720","ورد الاستماع اليومي":"The daily hearing","استمعت اليوم إلى":"I listened to me today","دقيقة من القرآن":"Minute of the Koran","تحديد الورد بالدقائق":"Identification of roses by minutes","الورد بالدقائق من ١ إلى ٢٤٠":"Roses in minutes 1 to 240","تغيير الموعد":"Change of date","تفعيل التذكير":"Reminder activated","الوقت بنظام ٢٤ ساعة مثل":"Time is 24 hours old, like","اكتب الوقت مثل":"Write time like","إيقاف التذكير":"Denunciation","إلغاء الورد":"Abort the rose","التذكير داخل التطبيق مرة يوميًا بتوقيت الجهاز":"Reminding within application once a day of the time of the organ","أتممت ورد اليوم · تقبّل الله منك":"I'm done today's rose","جارٍ تحميل الآيات":"In the process of loading","اضغط تشغيل للاستكمال":"Push up for the update","أضف إلى قائمة خاصة":"Add a special list","قوائم الاستماع":"Lists of hearings","قائمة جديدة":"New list","الاسم مستخدم":"Name used","شغّل سورة أو قصة ثم اختار":"Play a bracelet or story, and then pick","لحفظها هنا":"To save her here","تشغيل الكل":"Running all of it","إزالة":"Clear","كل القوائم":"All lists","جارٍ حساب المساحة":"Area calculation ongoing","الصوتيات على الجهاز":"Sounds on the device","المتاح للتطبيق تقريبًا":"Almost available","حذف نسخة الجهاز من":"Delete the copy of the device","الملف مشترك بين ملفات المشاهدة على الجهاز":"The file is in common with the viewing files on the device","تعذّر الحذف":"You can't delete","تعذّر قراءة مساحة التخزين":"It's impossible to read the storage space","التسجيل ده ملوش معرّف ثابت":"The recording is a fixed-knowledged mattress","ابدأ الاستماع أولًا":"Start listening first","تم حفظ موضع الاستماع":"Hearing's been filed","المزامنة غير متاحة، التقدم محفوظ محليًا":"The synchronization is unavailable. Progress is reserved locally","مفيش استماع غير مكتمل":"Unfinished hearing","التسجيل غير متاح على الجهاز":"Registration is not available on the machine","استكمال من جهاز آخر":"Completion from another device","تعذّرت المزامنة. تأكد من الاتصال وتفعيل نفس الترخيص":"Make sure you call and activate the same license","استخدم نفس الترخيص ونفس رقم الملف على الجهازين. رقم الملف هنا":"He used the same license and the same file number on both devices","أي شخص يستخدم نفس الرقم على الترخيص يقدر يسترجع الموضع":"Anyone who uses the same number on a license can retrieve","عند التفعيل يُحفظ معرّف آخر تسجيل وموضعه كل ٤٥ ثانية وعند الإيقاف":"When activated, the latest recording and location is kept every 45 seconds and at the stop","استرجاع آخر استماع":"Retrieval of last hearing","حفظ الموضع الآن":"Now save the place","إيقاف المزامنة":"Stop the synchronization","تفعيل المزامنة":"Activating synchronization","خدمة المزامنة غير متاحة لهذا الاشتراك":"The synchronization service is not available for this contribution","مرات التشغيل":"Operating times","عدد المرات شامل الحالية · ١ إلى ٩٩":"Number of current comprehensive times: 1 to 99","إخفاء الآيات":"Hide the Wraith","عرض الآيات مع التلاوة":"Showing the angles with the croak","الورد اليومي":"Daily rose","قوائمي":"My lists","التحميلات والمساحة":"loadings and space","وردك اليومي":"Your daily rose","دقيقة من التلاوة":"A minute of decay","هيقف التنزيل بعد الملف الحالي":"She's standing down after the present file","استكمال التحميل":"Complete loading","تم تحميل":"loaded","توقف بعد":"Stop it!","تسجيلات. راجع المساحة والاتصال وإتاحة المصدر":"Check space, contact and source access","اضغط مرة تانية للتأكيد":"Press once again for sure","تعذر الحذف":"Can't delete","تعذّر تشغيل التسجيل":"You can't run the recording","آخر تشغيل":"Last run","قوائم التشغيل":"Operating lists","كل القراء":"All the readers","رجوع للروايات":"Back to the novels","تم النسخ":"Copy","عروض":"Presentations","سوق جرينتا، عروض جديدة":"Grenta Market, new offers","فتح العرض":"Open the show","اختار عدد الشاشات ثم المحتوى لكل شاشة. الصوت من شاشة واحدة فقط":"He picked the number of screens and then the content for each screen","شاشات":"Snipers","اختار محتوى":"Choose content","تغيير":"Change","ابدأ العرض":"Start the show","اختيار محتوى الشاشة":"Selection of screen content","بث مباشر":"Live broadcast","بدون اسم":"No name","رابط التشغيل غير متاح":"Operating link not available","المحتوى غير متاح في اشتراك البرنامج":"Content not available in programme participation","القوائم غير متاحة":"Lists are not available","جارٍ تحميل القنوات":"Canal loading","تعذّر تحميل القائمة":"You can't upload the list","تعذّر تحميل القائمة. راجع الاشتراك":"You can't upload the list","تعذّر التشغيل على الجهاز":"It's not possible to run on the device","إنهاء":"Termination","رد غير مفهوم من السيرفر":"Unconceived response from the server","مفيش أخبار في المصدر ده":"News inspector at source","رياضي":"Sports","منتخب":"Elected","أهداف":"Objectives","كأس":"A cup","لاعب":"Player","نادي":"Club","مهرجان":"Festival","ممثل":"Representative","ممثلة":"A representative","أغنية":"A song","فنان":"An artist","فنّان":"An artist","موسيقى":"Music","غناء":"Sing","سياسة":"Policy","سياسي":"Political","رئيس":"Chairman","حكومة":"Government","وزير":"Minister","برلمان":"Parliament","انتخابات":"Elections","دبلوماسي":"Diplomacy","وزارة":"Ministry","حزب":"Party","جيش":"Army","مكتبة التطبيق":"Applied Library","دلوقتي":"This is my time","أفضل":"Better","رائج هذا الأسبوع":"Wow, this week","جواهر مخفية":"Hidden jewels","الأفضل حسب السنة":"Best by year","مصري":"Egyptian","عائلي":"Family","أقل من":"Less than","مزاج خفيف":"Light temperament","شبيه بما شاهدت وأحببت":"Like what I saw and loved","اختيارات الإدارة":"Management selections","جديد وقليل الأصوات":"New and little voices","تقييم الجمهور":"Public evaluation","قيّم ما شاهدت":"Assess what I saw","موثوق":"Reliable","ثقة مرتفعة":"High confidence","تعذر تحديث التقييم":"Evaluation not updated","لا توجد أصوات مؤكدة":"There are no confirmed votes","بالعنوان":"Address","تم حفظ تقييمك":"Your assessment has been filed","لم تكتمل نسبة المشاهدة":"The watch rate is not complete","تعذر حفظ التقييم":"Non-preservation of evaluation","بلا تقييم مؤكد":"No confirmed assessment","طلب الاشتراك":"Request for participation","مراسلة الدعم":"Support reporter","تقييم البرنامج":"Programme evaluation","مهتم":"Interesting","رمز الرابط":"The code of link","فتح الرابط":"Open the link","هنبعت طلبك للدعم من غير خصم أو تفعيل تلقائي":"I've sold your request for backup without a discount or automatic activation","تعليق اختياري":"Selection comment","تقييمك":"Your assessment","تأكيد الطلب":"Application confirmed","اكتب رسالتك الأول":"Write your first letter","شكرًا، وصلنا تقييمك":"Thank you. We got your evaluation","تم الإرسال للدعم":"Support sent","تعذر تأكيد الإرسال، حاول تاني":"You can't confirm the transmission. Try Tanni","إعلان · الزر الأخضر للتفاعل · رجوع للإغلاق":"Declaration on the Green Line of Interaction: Revert to closure","تعذّر فحص التحديثات":"I can't check updates","تحديث جديد":"New update","عندك أحدث إصدار":"You've got your latest issue","لو نسختك من المتجر، افتح صفحة":"If you copy the store, open a page","فيه للتحديث. النسخ التجريبية تحتاج تثبيت يدوي":"Experimental versions need manual fixing","افتح المتجر عند توفر النسخة":"Open the store when you have the copy","تحديث الآن":"Modernization now","لاحقًا":"Later","دوري أبطال أوروبا":"Europe champions' turn","الدوري الإسباني":"Spanish patrol","الدوري الإيطالي":"Italian periodicals","الدوري الألماني":"German patrol","الدوري الفرنسي":"French periodic","كأس مصر":"The glass of Egypt","كأس الرابطة المصرية":"A glass of the Egyptian League","الكونفدرالية الأفريقية":"African Confederate","الدوري السعودي":"Saudi patrol","الدوري الأوروبي":"European Union","دوري المؤتمر الأوروبي":"Role of the European Conference","كأس الاتحاد الإنجليزي":"The glass of the English Union","كأس ملك إسبانيا":"A cup of Spain","كأس الرابطة الإنجليزية":"The English League Cup","دوري الأمم الأوروبية":"European roles","مباريات ودية دولية":"International friendly games","الإسكندرية":"Alexandria","تعذّر حفظ الإعدادات على التليفزيون":"It's not possible to keep preparations on television","إسلاميات":"Faith","فحمي":"Protective","بحري":"Naval","بنفسجي":"Violet","أسود":"Black","تأكيد الاختيار":"Confirmation of selection","تأكيد":"Confirm","تم الحفظ":"Preserve","تعذرت العملية. راجع الاتصال والصلاحية وحاول مجددًا":"I couldn't do it","العودة لحسابي":"Back to my account","يتطلب مزوّد":"It takes a supply","وجهازًا يدعم المزامنة الآمنة":"And a device that supports the safe synchronization","أضف قنوات من اشتراكك إلى المفضلة أولًا":"Add channels from your participation to your favorite first","الحد الأقصى ٥٠٠ قناة":"Maximum limit 500 channels","حُذفت نسخة القنوات من السحابة فقط":"I deleted a copy of the channels from the cloud only","لا توجد مفضلة محفوظة لهذا المزود":"There's no favour reserved for this supplier","السحابة":"The cloud","أضيف محليًا":"Add locally","الأجهزة":"Organs","مالك":"Malik","مرتبط":"I'm in","اربط الملفات الشخصية لمشاركة تفضيلاتك دون مشاركة صلاحيات الاشتراك":"Connect personal files to share your preferences without sharing participation powers","رمز ربط جهاز":"A tie code","الرمز صالح ٣ دقائق لجهاز واحد. شاركه فقط مع جهازك. الربط يسمح بقراءة وتعديل المفضلة والتفضيلات المشتركة":"Symbol 3 minutes for one device, shared only with your machine, allowing for reading and altering of preferences and common preferences","ربط جهاز آخر":"Connect another device","جارٍ إنشاء الرمز":"The code is being established","انتهت المهلة":"Time's up","تعذّر الربط":"You can't connect","افتح مساحتي ثم حساب جرينتا على الجهاز الآخر وأدخل الرمز. لا تشاركه مع أي شخص":"Open my space, then account for Granta on the other device and enter the code","إدخال رمز ربط":"Introduce a tie code","إدخال الرمز":"Introduce code","رقمًا من جهازك الآخر":"Number from your other device","ربط هذا الملف":"Connect this file","أدخل ١٢ رقمًا":"Enter 12 digits","راجع الرمز أو أنشئ رمزًا جديدًا":"Check the code or create a new symbol","تعذر الربط":"You can't connect","رفع تفضيلاتي":"My preferences are raised","استبدال لون المساحة والفريق وإخفاء النتائج في الحساب المشترك":"Replacement of the colour of space and team and concealment of results in the joint account","حُفظت التفضيلات":"Preferences were kept","تنزيل تفضيلاتي":"Take off my preferences","تطبيق تفضيلات الحساب المشترك على هذا الملف":"Application of co-account preferences to this file","ارفع تفضيلاتك من الجهاز الآخر أولًا":"I'll give you your preferences from the other one first","تم التطبيق. افتح الرئيسية لتحديث محتوى الفريق":"Open the key to updating the team's content","مفضلة القنوات":"The favorite channels","الحساب المرتبط":"Associated account","نفس الترخيص الفعّال ورقم الملف":"Same effective license and file number","نفس مزوّد":"Same supplier","يتم تبادل أرقام القنوات فقط":"Canal numbers are exchanged only","دمج المفضلة":"Favorite merger","رفع أرقام القنوات واستيراد المفضلة المشتركة من غير حذف المفضلة المحلية":"Canal numbers and common favorite imports without deleting local preferences","تنزيل المفضلة":"My favorite download","مسح النسخة السحابية":"Wipe the cloud version","حذف مفضلة هذا المزود من السحابة لكل الأجهزة المرتبطة":"Delete the favourite of this one from the cloud to all associated devices","حذف حساب الربط":"Delete the link account","فصل الجهاز":"Separation of the device","حذف الربط وتفضيلاته السحابية لكل الأجهزة؟ سيظل الاشتراك فعالًا":"Delete the link and its cloud preferences for all devices? Participation will remain effective","فصل الملف الحالي عن الحساب":"Separate the current file from the account","فصل الربط":"Linkage class","تم فصل الربط":"The link is separated","اشتراك الجهاز":"Participation of the organ","تعذر الاتصال بحساب جرينتا. راجع الاتصال والاشتراك":"You can't call Greenta's account","إخفاء النتائج مفعّل للفريق":"Hiding the results is effective for the team","تابع مباريات فريقك وأخبار اللاعبين وتنبيهات الأهداف":"Follow fixtures, player news and goal alerts","فريقي والمباريات":"My team and games","مباريات اليوم":"Today's games","الترتيب والهدافون":"Arrangement and targets","إظهار نتائج الفريق":"Showing the results of the team","إخفاء نتائج الفريق":"Hide the team's findings","تشغيل تنبيهات الأهداف":"Operation of target alerts","إيقاف تنبيهات الأهداف":"Stop alerting targets","انتظار أثناء التشغيل في هذه الجلسة":"Pending in operation at this meeting","مرة. عند التقطيع جرّب جودة أقل من إعدادات المشغل إن توفرت":"Once, when you're cut, try less quality than the operator if available","يتوقف بعد":"He stops yet","اختر مدة لإيقاف تشغيل المحتوى على هذا الجهاز. يتطلب بقاء التطبيق نشطًا":"Choose a time to stop the operation of content on this device requires that application remain active","سرعة الفيديو عند الطلب في مشغل الويب":"Video speed on request in the Web operator","للمشاهدة المتعددة اختر تقسيم الشاشة من أدوات المشغل أثناء البث":"For multiple viewings, choose to divide the screen from the operator's tools during transmission","شكل مساحتي":"My space form","ألوان مساحة الوصول السريع":"The colors of the freeway","ترتيب ذكي على هذا الجهاز":"Smart arrangement on this device","تثبيت ترتيب الإدارة":"Consolidation of management arrangement","السماح بالحركة":"Let's move","تقليل الحركة":"Movement reduction","مسح سجل اختصاراتي":"Wipe my record of my briefs","اختياري · مشاركة عدد ضغطات الاختصارات وبدء الفيديو والانتظار والأخطاء لتحسين الخدمة، من غير عنوان المحتوى أو كلمات البحث. تُجمّع حسب اليوم والمنصة":":: Participation in the number of abbreviations, commencing of videos, waiting and errors to improve service, other than content or search words, compiled by day and platform","إيقاف مشاركة الأعداد":"Stop the numbers","أوافق على مشاركة الأعداد":"I agree to share numbers","دليل محلي · اكتب طلبك أو اختر القسم المناسب. البحث في المحتوى متاح من زر البحث":"- Write your request or select the appropriate section","مثلًا اسمع القرآن أو شغّل ماتش":"Like I hear the Quran or I turn on Much","أآإ":"Aah!","ً-ْ":"- What?","قران":"A couple of centuries","قصص":"Stories","سور":"Sur","تلاو":"Tallo!","انبياء":"Prophets","راديو":"Radio","اذاع":"Radio","اسمع":"Listen","مبار":"A match","كوره":"Korra","فريق":"Team!","اهلي":"Eat up","زمالك":"Your colleagues","ترشيح":"Candidacy","رشح":"Nominate","اعلي":"Up","اعلى":"Up","مكتب":"Office","احسن":"Good","افضل":"Better","افلام":"Films","حلق":"Throat","قناه":"We're on","قنوات":"Channels","سوق":"Market","تسوق":"Marketing","خصم":"A discount","مفضل":"Preferably","نوم":"Sleep","تقطيع":"Cut","بيقطع":"Cut","جوده":"Good","جودة":"Quality","ضبط المشغل":"Operator set","ربط":"A tie","حساب":"Account","مزامن":"Constable","جرّب البحث في فهرس المحتوى":"Try the content index search","بحث شامل":"Comprehensive research","الأقرب لذوقك":"Picked for you","قائمتي وأكمل المشاهدة":"My list and I'm watching","الرسائل":"Communications","مركز الرياضة":"Sports Centre","ا-ي":"A-Y","الأحد":"Sunday","الاثنين":"Monday","الثلاثاء":"Tuesday","الأربعاء":"Wednesday","الخميس":"Thursday","السبت":"Saturday","إأآا":"No","القائمة الرئيسية":"Main list","الرئيسية":"Home","تجديد اشتراك":"Renewal of participation","اسم المستخدم وكلمة السر":"User name and password","إضافة اشتراك البرنامج":"Addition of programme participation","كود التفعيل":"Activation code","حفظ وتفعيل":"Reservation and operationalization","ينتهي":"It's over","تمام، الاشتراك شغال":"All right, subscription's on","كمّل من":"Push who","شاهد الآن":"Watch now","شغالة":"Operating","مشغّل سامسونج":"Samsong operator","متاح":"Available","مش متاح":"Not available","تجريبي":"Experimental","اختبار الصوت":"Voice test","افتح القناة":"Open the channel","هنبهك قبل ماتشات":"Here before Matchat","وهوريك الأجوان":"And hippies","وقفت متابعة":"I stood up","العظمى":"Great","الصغرى":"Smaller","بيتحدّث كل نص ساعة":"He'll talk every hour","قنواتك المفضلة":"Your favorite channels","النهارده":"Day","القنوات المباشرة":"Direct channels","كل التصنيفات":"All classifications","انتهى وقت المشاهدة اليوم":"Screen time is up for today","مفيش حلقات":"A ringwriter","للتفاصيل":"For details","تأجل":"Delayed","استراحة":"Break","التصنيفات دي مقفولة. اضغط":"Class D's locked","واكتب الرمز":"And write the code","الممثل":"Representative","الآن":"Now","بعده":"After him","إنجليزي":"English","تركي":"Let go of me","إسباني":"Spanish","شيل من المفضلة":"Shel's my favorite","شكل الترجمة":"Translation format","مقاس الصورة":"The size of the picture","الطقس":"The weather","مفيش دليل برامج للقناة دي":"Mitch is a programme guide for channel D","مفيش عناصر":"Elements detected","اختار تصنيف":"He chose to classify","جاري تحميل":"Loading","جاري تحميل الأخبار":"Firing up the news","الحساب":"Account","ملفات المشاهدة":"Viewing profiles","قفل الكبار":"Elder lock","الخصوصية والبيانات":"Privacy and data","المصدر أتاح العنوان والصورة فقط":"The source only made the address and picture available","اتصال":"Contact","رابط التشغيل غير متاح. راجع اشتراك القنوات":"Operating link is not available","القناة دي مش متاحة حاليًا. جرّب قناة تانية":"Channel D isn't available right now","توفير البيانات":"Data availability","أبيض بدون خلفية":"White with no background","تخطّي المقدمة":"Get over the front","كارتون":"Carton","سبيس":"Spice","كيدز":"Kids","براعم":"Bullshit","ماجد":"Majid","طيور":"Birds","باقي":"Stay","للكبار":"To adults","كبار فقط":"Just big","قنوات أطفال مجانية":"Free baby channels","أفلام كرتون":"Carton movies","فحص التحديثات":"Examination of updates","راجع المساحة المتاحة ثم اضغط الأزرق":"Go over the space available, then push the blue","تواصل مع الدعم برقم التلفزيون قبل استخدام كود جديد":"Connect with backup on TV before using a new code","تم التحميل":"loaded","التنبيه قبل الصلاة":"Alert before prayer","التنبيه عند الأذان":"Alert alert","صوت تنبيه عند الأذان":"A warning sound at ears","دقيقة على الصلاة التالية":"One minute at the next prayer","أفلام جديدة":"New movies","مسلسلات جديدة":"New show","أخبار عامة":"Public news","فتح الفيديو":"Open the video","زيارة الرابط":"Contact visit","تكبير الإعلان":"Enlargement of advertising","الباقة المناسبة":"Appropriate suit","تجديد الاشتراك":"Renewal of participation","جدد اشتراك":"New participation","تواصل لمعرفة السعر":"Continuing to know the price","تعذر تحميل التصنيف":"No ratings","تحت على الشمال":"Down on the north","تحت على اليمين":"Down on the right","فوق على الشمال":"Up north","فوق على اليمين":"Up on the right","فوق في النص":"Over the script","تابعنا واشترك ليصلك كل جديد":"We followed and shared each other's connection","تيك توك · يوتيوب · فيسبوك":"Tek Tok, YouTube Facebook","كل القنوات العربية":"All Arab channels","قنوات مصر":"channels of Egypt","قنوات السعودية":"Saudi Channels","قنوات الإمارات":"U.S. channels","وصّل الموبايل على نفس الواي فاي":"Mobile got on the same Wi-Fi","صوّر الكود بالكاميرا":"Picture the code with the camera","المحتوى":"Content","اشتراكك":"Your participation","ثواني":"Two seconds","الرمز الحالي":"Current symbol","جداول الدوريات":"Schedules of patrols","كرتون وقنوات أطفال بس":"Cartons, baby cans","هيبدأ التنزيل داخل التطبيق، وبعد التحقق هيفتح مثبت أندرويد":"She starts downloading into the application, and after verification, she opens an Android stabilizer","هيفتح رابط التنزيل. وافق على التثبيت من أندرويد بعد التحميل":"He's opening the downloading link","دليل البرامج":"Programme manual","الشريط اللي تحت":"The tape underneath","اختار فريق":"Choose a team","خفيفة":"Light","مباريات الفريق":"Team games","راجع صلاحية المشاهدة في اشتراك البرنامج":"Check the watch on the program's involvement","بنحاول نرجع البث":"We're trying to get the feed back","الحلقة التالية":"Next!","محفوظًا":"Keeper","تم تسجيل الخروج من":"Getting out of here is recorded","تعذّر التشغيل":"It's not working","الأهلي":"The parents","الاهلي":"The people","الأهلى":"The parents","الاهلى":"The parents","منتخب مصر":"Elected Egypt","الأهلي السعودي":"The Saudi people","أهلي جدة":"My parents are grandmothers","البنك الأهلي":"Community Bank","البنك الاهلي":"Civil bank","الصباح":"Morning","المساء":"Evening","بداية النهار":"Starting day","بداية المساء":"The beginning of the evening","ترتيب":"Arrangement","للتجديد والتفعيل تواصل مع الدعم الفني":"Renovation and operationalization communicate with substantive support","امسح الكود بكاميرا الموبايل لعرض الباقات والتواصل مع الدعم على واتساب":"Wipe the code with the Mobile Camera to offer bouquets and communicate with support to Watch","وليد أيوب":"Walid Ayub","نوم ٣٠ دقيقة":"30 minutes","تحكم سريع في الصوت":"Quick control of the voice","المشغّل الكامل":"Full operator","التسجيل محفوظ على الجهاز":"The recording is kept on the device","تحميل التسجيل على الجهاز؟ هيستخدم الإنترنت لو مش محفوظ":"She's using the Internet if she doesn't have a reservation","اتحفظت علامة للتسجيل":"I kept a sign of registration","تعذّر تشغيل الصوت، جرّب تسجيل تاني":"You can't turn it on. Try a recording","قناة أو فيلم أو مسلسل أو ممثل أو قارئ":"Channel, movie, show, actor or reader","الممثلون":"Representatives","اكتب رمز ولي الأمر لتبديل الملف":"Write a code for me to change the file","الملف الشخصي":"Personal file","ملفات. سجل المشاهدة والمفضلة والتقدم منفصلة لكل ملف. حد الطفل اليومي يُحسب عند تشغيل الفيديو أو القناة":"The record of watching, favouring and progress is separate for each file, the child's daily limit is calculated at the time of the video or channel","وقت اليوم":"Today's time","الملف المحدد":"Specific file","تبديل":"Switch","ماينفعش تحذف الملف الأساسي أو الملف المفتوح":"What's in it is to delete the core file or open file","اتحذف الملف":"Delete the file","اسم الملف":"Name of file","مثال: أحمد":"Example: Ahmed","وقت الطفل يوميًا بالدقائق":"The baby's time is every day in minutes","إضافة ملف عائلي":"Add a family file","اتحفظ ملف":"Keep a file","وصلت للحد الأقصى":"I'm at the max","رمز ولي الأمر":"The symbol of the guardian","متابعة":"Follow-up","الرمز غير صحيح":"The code's not right","دقيقة يوميًا":"One minute a day","ملف عائلي":"Family file","ملف عائلي جديد":"New family file","اختيار صورة للملف":"Choose a picture of the file","اختار صورة أصغر من":"He picked a smaller picture than","ميجابايت":"Megabit","صورة اختيارية":"Selection photo","الحد اليومي بالدقائق":"Daily limit of minutes","حفظ الملف":"Reservation of the file","الحد الأقصى":"Maximum ceiling","الشبكة":"Network","مسح التفضيلات":"Switching preferences","نقل القناة للخانة السابقة":"The channel was moved to the former tent","نقل القناة للخانة التالية":"Transfer the channel to the next tent","تعذر الاتصال المباشر. راجع الرابط ودعم السيرفر لاتصالات التلفزيون":"Check the link and support the server for television communications","الاتصال المباشر فقط":"Just direct contact","إبراهيم الأخضر":"Ibrahim Al-Khara","أكرم العلاقمي":"I'm a moralist","ماجد العنزي":"Majid Al-Sunzi","محمد الأيراوي":"Muhammad Al-Irawi","محمد البراك":"Muhammad al-Barak","محمد الطبلاوي":"Muhammad al-Tallawi","محمد اللحيدان":"Mohamed Al-Lahidan","محمد المحيسني":"Muhammad al-Masini","محمد أيوب":"Muhammad Ayub","الحسيني العزازي":"My thirsty sympathy","محمد صالح عالم شاه":"Mohammed Saleh Alam Shah","محمد عبدالكريم":"Mohamed Abdalkarem","محمد عبدالحكيم سعيد العبدالله":"Mohamed Abdelhakim Said Al-Abdalla","إدريس أبكر":"Idris Abakir","مشاري العفاسي":"My brass","مصطفى اللاهوني":"Mustafa Al-Lahoni","مصطفى رعد العزاوي":"Mustafa Ra &apos; s al-Azziyah","معمر الأندونيسي":"The Indonesian Meadow","مفتاح السلطني":"The key to the Sultani","الزين محمد أحمد":"Al-Za &apos; id Muhammad Ahmed","محمد سايد":"Muhammad Said","عبدالرحمن السويّد":"Abdul Rahman al-Sweid","عبدالإله بن عون":"Abdullah Bin Aoun","أحمد طالب بن حميد":"Ahmed Talib Bin Hamid","نورين محمد صديق":"Noreen Muhammad is a friend","ماجد الزامل":"Majid Zamil","القارئ ياسين":"The reader, Yassin","ماهر شخاشيرو":"Maher Shakhashiro","العشري عمران":"Ten-year-old Omaran","محمد المنشد":"Muhammad al-Dashid","محمود الشيمي":"Mahmoud al-Shaimi","ياسر سلامة":"Good night","أخيل عبدالحي روا":"Akhil Abdulhai Rwa","أستاذ زامري":"Mr. Zamri","خالد المهنا":"Khaled Al Mahna","العيون الكوشي":"Khushi eyes","موسى بلال":"Moses Bilal","حسين آل الشيخ":"Hussein Al-Sheikh","حاتم فريد الواعر":"Waref Fred Whar","إبراهيم الجرمي":"Ibrahim al-Jarrim","محمود الرفاعي":"Mahmoud Al-Rafiyah","ناصر العبيد":"Nasser Al-Abid","واصل المذن":"Keep your ears on","توفيق الصايغ":"Tawfiq al-Saig","إبراهيم الدوسري":"Ibrahim Aldosri","جمال شاكر عبدالله":"Jamal Shaker Abdullah","جمعان العصيمي":"Two inner circles","رضية عبدالرحمن":"Radiya Abdulrahman","رقية سولونق":"Sulong Chicken","سابينة مامات":"Mamma's daughter","سيدين عبدالرحمن":"Sideen Abdulrahman","عبدالغني عبدالله":"Abdulgni Abdullah","عبدالله فهمي":"Abdallah Hafia","حمد الدغريري":"Hamad Al-Dagrey","محمد الحافظ":"Muhammad al-Qafi","محمد حفص علي":"Muhammad Haqf Ali","محمد خير النور":"Muhammad Khair Al-Naur","يوسف بن نوح أحمد":"Yusuf bin Noah Ahmed","جمال الدين الزيلعي":"Jamaldin Al-Zali &apos; i","معيض الحارثي":"Hot eggs","محمد رشاد الشريف":"Mohammed Rashad Al-Sharif","إبراهيم الجبرين":"Ibrahim al-Jabri","خالد الجليل":"Khalid Al-Ghalil","أحمد الطرابلسي":"Ahmad Al-Trablesi","عبدالله الكندري":"Abdallah Al-Kenderi","أحمد عامر":"Ahmad Amer","إبراهيم السعدان":"Ibrahim Al-Saadan","أحمد الحذيفي":"Ahmed Al-Haffi","محمد عثمان خان":"Mohamed Osman Khan","يوسف الدغوش":"Yousef Daguish","الدوكالي محمد العالم":"Dukali Mohammed the world","وشيار حيدر اربيلي":"And Hyder Arbilee","خالد القحطاني":"Khalid Al-Qahtani","الفاتح محمد الزبير":"Al-Faht Muhammad al-Zabi","عبدالله القرافي":"Abdallah Al-Karafi","عبدالبديع غيلان":"Abd al-Badi &apos; a Gylan","محمد برهجي":"Muhammad Barahji","يوسف العيدروس":"Yusuf Al-Aidros","حسن الدغريري":"Okay, Dragon","محمد الفقيه":"Muhammad al-Quqi","جنيد آدم عبدالله":"Genid Adam Abdullah","خالد الزيادي":"Khalid Al-Zadi","الوليد الشمسان":"The new one, the sun","إبراهيم الشهري":"Ibrahim Al-Sharif","عبدالرحمن بن عبدالرزاق البدر":"Abdul Rahman bin Abdullah Al-Badirzak Al-Bader","عليجان قوري حمدان":"Alijan Guri Hamdan","محمد الزبيدي":"Mohamed Al-Zabedi","عبد المجيب بنكيران":"Abd al-Majib Bakhran","طارق عبدالغني دعوب":"Tariq Abdulgni Nasab","محمد ديبيروف":"Mohamed Debrov","عاصم اللح":"Salt capital","دان":"Dan","محمود حرفوش":"Mahmoud Harsh","أيمن رشدي سويد":"Ayman Rushdy Swede","مصطفى غربي":"Mustafa West","نور الدين المسلاتي":"Nourdin Al-Slatsi","أنس المالك":"Forget the owner","عثمان الأنصاري":"Osman al-Ansari","بندر بليله":"Bender at night","خالد الشريمي":"Khalid al-Sharimi","وديع اليمني":"Yemeni deposit","خالد عبدالكافي":"Khalid Abdelkafi","رعد محمد الكردي":"Ra &apos; ad Muhammad al-Kurdi","عبدالرحمن العوسي":"Abdul Rahman Al-Ossi","خالد الغامدي":"Khaled Al-Ghamdi","رمضان شكور":"Ramadan Shakhur","عبدالمجيد الأركاني":"Abdul Majid al-Qa &apos; i","محمد خليل القارئ":"Muhammad Khalil al-Qa &apos; ir","خالد الوهيبي":"Khalid Al-Wahbi","رامي الدعيس":"Rami Al-Sarez","هزاع البلوشي":"The Blushi conflict","عبدالرحمن الماجد":"Abdul Rahman al-Majad","مروان العكري":"Moran of the diabetes","خليفة الطنيجي":"Tajik hive","سلمان العتيبي":"Salman al-Autai","عبدالله الموسى":"Abdullah Al-Mossi","عبدالله الخلف":"A slave to the back","منصور السالمي":"Mansour Al-Salem","صلاح مصلي":"Salah Masli","خالد الشارخ":"Khalid Shark","ناصر العصفور":"Nasser Al-Asifour","داود حمزة":"David Hamza","محمد البخيت":"Muhammad al-Bakhit","ناصر الماجد":"Nasser Al-Majad","أحمد السويلم":"Ahmed Soilem","إسلام صبحي":"Islam Sobe","بدر التركي":"Turkish Bader","هيثم الجدعاني":"She's after my grandfather","أحمد خليل شاهين":"Ahmed Khalil Shahin","سعد المقرن":"Sa &apos; d Al-Moon","أحمد النفيس":"Ahmed Al Nafis","رشيد إفراد":"Rashid Al-Auda","عمر الدريويز":"Omar Aldryus","عبدالعزيز العسيري":"Abdalaziz Al-Asri","يونس اسويلص":"Younis Asles","أحمد ديبان":"Ahmed Dibban","عبدالله كامل":"Abdullah Kamel","بيشه وا قادر الكردي":"Bisheh and Creed","رشيد بلعالية":"Rashid Al-Aa &apos; a","نذير المالكي":"The owner's vow","عكاشة كميني":"Ambush","هيثم الدخين":"She's the smoker","محمد أبو سنينة":"Muhammad Abu Sunina","محمد الأمين قنيوة":"Mohammed Al-Amin Janu","محمود عبدالحكم":"Mahmoud Abdal-Kahm","أحمد عيسى المعصراوي":"Ahmad Issa Al-Masrawi","إبراهيم كشيدان":"Ibrahim Kashidan","زكريا حمامة":"Bathroom zakrya","هاشم أبو دلال":"Hashim Abu Dalal","فؤاد الخامري":"The crude ouad","سيد أحمد هاشمي":"Mr. Ahmed Hashemi","خالد كريم محمدي":"Khalid Karim Mohamadi","مال الله عبدالرحمن الجابر":"Mallah Abd al-Rahman Al Jaber","سلمان الصديق":"Salman friend","حسن صالح":"Hassan Saleh","عبدالرحمن الشحات":"Abdul Rahman al-Sha &apos; ah","عيسى عمر سناكو":"Issa Omar Snako","هارون بقائي":"Aaron, stay","عبدالله بخاري":"Abdallah Bakhari","صالح القريشي":"Saleh Al-Qarishi","إبراهيم العسيري":"Ibrahim Al-Asri","صالح الشمراني":"Saleh Al-Shamrani","فيصل الهاجري":"The Hungarian Visal","أنس العمادي":"I forget the mayor","عبدالملك العسكر":"Abdul King Al-Askar","عبدالكريم الحازمي":"Abdul Karim Al-Hazimi","هشام الهراز":"The hippies","عبدالله المشعل":"Abdallah Al-Maslam","عبدالعزيز سحيم":"Abdal`izzi Sahim","سهل ياسين":"Easy, Cin","زكي داغستاني":"Zaki Dagstan","سامي الحسن":"Sammy Alassane","سامي الدوسري":"Sammy Dusri","سيد رمضان":"Mr. Ramadan","شعبان الصياد":"The hunter's people","شيرزاد عبدالرحمن طاهر":"Sherzad Abdelrahman Tahir","صابر عبدالحكم":"Saber Abdul Al-Qaq","شيخ أبو بكر الشاطري":"Sheikh Abubakar al-Saqibiyah","صالح الصاهود":"Good for the Jews","صالح آل طالب":"Saleh Al-Talib","صالح الهبدان":"Saleh Al-Huddan","صلاح البدير":"Salah al-Badir","صلاح الهاشم":"Salah al-Hashim","صلاح بو خاطر":"Salah Bo risked","مختار الحاج":"Mukhtar El Hadj","عادل ريان":"Adel Ryan","عبدالبارئ الثبيتي":"Abdul Barbetti","أحمد بن علي العجمي":"Ahmed Ben Ali Al-Ajmi","عبدالبارئ محمد":"Abdelbarah Muhammad","عبدالباسط عبدالصمد":"Abdulbasit Abdal Samad","عبدالعزيز الأحمد":"Abdelaziz Al-Ahmed","عبدالعزيز الزهراني":"Abdulaziz Al-Zahrani","عبدالله البريمي":"Abdallah Al-Barimi","عبدالله البعيجان":"Abdallah Al-Baheijan","عبدالله المطرود":"Abdallah Al-Amraud","أحمد الحواشي":"Ahmed Notes","عبدالله بصفر":"Abdallah Basfar","عبدالله خياط":"Abdallah Khat","عبدالله عواد الجهني":"Abdullah Awaad Al-Jahni","عبدالله غيلان":"Abdullah Gylan","عبدالرشيد صوفي":"Abdul Rashid Sofi","عبدالمحسن الحارثي":"Abdalhom Al-Harith","عبدالمحسن القاسم":"Abdul Mohsen Al-Qassim","عبدالمحسن العسكر":"Abdalm Al-Husan al-Askar","عبدالمحسن العبيكان":"Abdul Mohsen Al-Abhikan","أحمد سعود":"Ahmed Saud","عبدالهادي أحمد كناكري":"Abdalahadi Ahmad Kanakari","عبدالودود حنيف":"Abdaloud Hanif","عبدالولي الأركاني":"Abdalouly Al-Jamen","علي أبو هاشم":"Ali Abu Hashim","علي بن عبدالرحمن الحذيفي":"Ali Bin Abdul Rahman Al-Haffi","علي جابر":"Ali Jaber","علي حجاج السويسي":"On the asyxis pilgrimage","عماد زهير حافظ":"Imad Zahir Hafi","عبدالعزيز التركي":"Turkish Abdulaziz","أحمد صابر":"Ahmed Saber","عمر القزابري":"Omar Al-Zabri","فارس عباد":"Faris Abbad","فهد العتيبي":"The cradle of the tyrant","فهد الكندري":"Al-Kandari","فواز الكعبي":"Heel wins","لافي العوني":"No help","نبيل الرفاعي":"Rabbi noble","نعمة الحسان":"Grace of the Hassan","هاني الرفاعي":"Hani Rafe","أحمد نعينع":"Ahmad Na &apos; a","وليد الدليمي":"Walid Al-Delimi","وليد النائحي":"Walid Al-Naqumi","ياسر القرشي":"Archbishop","ياسر الفيلكاوي":"Felcao secret","ياسر المزروعي":"Garrison","يحيى حوا":"Long live!","يوسف الشويعي":"Yusuf Al-Shaweyeh","عبدالله عبدل":"Abdullah Abdul","الفاتحة":"Open","البقرة":"Cow","آل عمران":"Al Amran","النساء":"Women","المائدة":"Table","الأنعام":"The oath","الأعراف":"Confederation","الأنفال":"The Valentine","التوبة":"Retirement","يونس":"Yunus","هود":"Hood","يوسف":"Yusuf","الرعد":"Thunder","إبراهيم":"Ibrahim","الحجر":"The stone","النحل":"Bees","الإسراء":"Families","الكهف":"The cave","مريم":"Mary","الأنبياء":"Prophets","الحج":"Hail","المؤمنون":"Insured","النور":"Light","الفرقان":"Variations","الشعراء":"Hairs","النمل":"Ant","العنكبوت":"Spider","الروم":"The rum","لقمان":"Foreman","السجدة":"The glory","الأحزاب":"Parties","سبأ":"Spit it out","فاطر":"Breakfast","الصافات":"Distances","الزمر":"Zimmer","غافر":"Gaffer","فصلت":"I got fired","الشورى":"The barbecue","الزخرف":"The sarcastic","الدّخان":"The smoker","الجاثية":"Jethro","الأحقاف":"Ha ha!","محمد":"Muhammad","الفتح":"Open","الحجرات":"Chambers","الذاريات":"The maths","الطور":"Breakfast","النجم":"Star","القمر":"The moon","الرحمن":"Mercy","الواقعة":"Location","الحديد":"Iron","المجادلة":"The quarry","الحشر":"The bug","الممتحنة":"The test","الصف":"Class","المنافقون":"The hypocrite","التغابن":"Gaga","الطلاق":"Divorce","التحريم":"Define","الملك":"The king","القلم":"The pen","الحاقة":"The bouquet","المعارج":"Meadows","نوح":"Noah","الجن":"The paradise","المزمل":"Disincentive","المدثر":"The scattered","القيامة":"Do it","الإنسان":"Humanity","المرسلات":"Transmissions","النبأ":"Prophecy","النازعات":"Frequents","عبس":"I'm sterile","التكوير":"Confusion","الإنفطار":"Breakfast","المطففين":"Expenses","الإنشقاق":"Splinter","البروج":"Protege","الطارق":"The race","الأعلى":"Up","الغاشية":"The fascist","البلد":"Country","الشمس":"Sun","الليل":"Night","الضحى":"Victim","الشرح":"Explanation","التين":"Tin","العلق":"Hang on","القدر":"Destiny","البينة":"The fat one","الزلزلة":"The slipper","العاديات":"Normals","القارعة":"The slick","التكاثر":"Reproduction","الهمزة":"The Hamza","الفيل":"The elephant","قريش":"Krish","الكوثر":"The cooter","الكافرون":"The cavrons","النصر":"Victory","المسد":"The lion","الإخلاص":"Devotion","الفلق":"Football","الناس":"People","إذاعات مصر":"Radio Egypt","إذاعات عربية":"Arab radios","المحطات":"Stations","بي بي سي عربي":"BBC, Arab","سكاي نيوز عربية":"Skai News is Arab","فرانس":"Francine","دويتشه فيله عربي":"Douche, Arab Phil","الجزيرة نت":"The island stinks","قصة آدم عليه السلام":"Adam's story has peace","قصة آدم وإدريس عليهما السلام":"The story of Adam and Idris on them is peace","قصة نوح عليه السلام":"The story of Noah peace","قصة هود عليه السلام":"The story of a holy man, peace","قصة صالح عليه السلام":"Good story for peace","قصة إبراهيم عليه السلام":"The story of Ibrahim is peace","قصة إسماعيل وإسحاق عليهما السلام":"The Ismail and Isaac story of peace","قصة لوط عليه السلام":"A story of peace","قصة يعقوب ويوسف عليهما السلام":"The story of Jacob and Joseph have peace","قصة يوسف عليه السلام":"The story of Yousef is peace","قصة شعيب عليه السلام":"The story of a paranoid peace","قصة أيوب عليه السلام":"The story of Aube has peace","قصة يونس عليه السلام":"The story of Yonis is peace","قصة موسى عليه السلام":"Moses' story has peace","قصة داود عليه السلام":"The story of David is peace","قصة سليمان عليه السلام":"Solomon's story is peace","قصة إلياس واليسع وذي الكفل وعزير عليهم السلام":"The story of Elias, the Messiah, the bail and their peace","قصة زكريا ويحيى عليهما السلام":"The story of Zachariah and salute them","قصة عيسى عليه السلام":"The story of a peace","الملفات":"Viewing profiles","تسجيل خروج من اشتراك":"Registration of exit from participation","باقات":"Cards","التجديد":"Renewal","تجديد باقتك":"Renovate your friendship","الخدمة مش شغالة":"Service is busy","خدمة التطبيق":"Application service","فيديو":"Video","مشغّل التليفزيون العادي":"Normal TV operator","المشغّل الإضافي":"Additional operator","مع تعلية":"With an explanation","طريقة الصوت":"Sound method","إعدادات التليفزيون":"Television preparations","إعدادات الخبراء":"Preparations of experts","صيغة صوت الخرج الرقمي":"Digital exit sound formula","افحص تاني":"Check out Tanni","تغيير رمز ولي الأمر":"Change the symbol for me","الافتراضي":"Virtual","تعذّر التحميل":"You can't load","الكاس":"Cass","تعذّر تحميل القنوات":"Can't load the channels","حاول تاني بعد شوية":"Tani tried after barbecue","تنبيهات الماتشات":"Mitchat alerts","الصلاة والطقس":"Praying and weather","تصنيفات الأخبار":"News classifications","إصدار":"Issuance","الأخبار فقط":"Just the news","مفتاح":"Key","دليل تجهيز المشاهدة":"Watching manual","اتصال الشبكة":"Network contact","وصّل التلفزيون بكابل شبكة إن أمكن. جرّب الاقتراب من الراوتر لو بتستخدم واي فاي":"Trying to get closer to the radar if you use Wye Fae","راجع مستوى صوت الجهاز ومخرج الصوت المختار قبل تشغيل الفيديو":"Revisit the level of voice and the chosen sound director before the video works","راجع دقة الشاشة وتوافق منفذ":"Check the monitor's accuracy and match the window","مع جهاز البث":"With the transmitter","المشاهدة على الموبايل":"Watching on the mob","استخدم شبكة مستقرة وراجع إعدادات جودة الفيديو لتقليل استهلاك البيانات":"Used a stable network and reviewed video quality preparation to reduce data consumption","مدة العرض":"Duration of the presentation","من لوحة الأرقام":"From the billboard","التليفزيون":"Television","الموبايل":"Mobile","رقم الجهاز":"Device ID","قنوات البث المباشر":"Direct transmission channels","عدد العناوين في التصنيف":"Number of titles in classification","مفيش قنوات متاحة في التصنيف ده حاليًا":"There's no channels available in the classification","مفيش محتوى في التصنيف ده":"Content in classification","مفيش تصنيفات متاحة حاليًا":"Disaggregated currently available","تعذّر تحميل القائمة من المصدر":"It's not possible to upload the list from the source","نتائج البحث":"Research findings","اضغط على النجمة بجانب أي قناة عشان تحفظها هنا":"Press the star next to any channel you keep here","رجوع للمسلسلات":"Back to the show","استكمال المشاهدة من":"Watching from","من البداية":"From the beginning","جارٍ الاتصال بالبث":"On-the-board contact","جارٍ تشغيل القناة":"The channel is running","تعذّر تشغيل القناة دي. جرّب قناة تانية":"You can't run channel D. Try a second channel","اضغط تشغيل داخل المشغّل":"Push the run inside the operator","جارٍ تحميل الفيديو":"Video downloading ongoing","جارٍ فتح المشغّل المتوافق":"Consistent operator opening","تعذّر تشغيل الفيديو. جرّب مرة تانية أو اختار محتوى مختلف":"Try again or choose different content","تصغير الفيديو":"Minimize the video","رابط القائمة":"List link","إعداد مزوّد الخدمة أو إضافة قائمة":"Preparation of a service provider or addition of a list","أدخل رابط القائمة":"Enter the list link","اكتب كود التفعيل المكوّن من ١٢ رقم":"Write up a 12-digit operational code","جارٍ التحقق من الكود":"Code check","الكود غير صالح أو مستخدم. راجع الكود مع الدعم":"The code's unfit or used","تعذّر تأكيد التفعيل. راجع الاتصال وحالة الاشتراك":"Revisit contact and state of involvement","نقل تقدم المشاهدة":"Move, watch","حفظ التقدم للسحابة":"Save the progress for the cloud","جلب التقدم من السحابة":"Bringing progress from the cloud","حفظ مواضع المشاهدة على حساب البرنامج":"Keeping viewpoints on the programme's expense","دمج مواضع المشاهدة من حساب البرنامج":"Merge viewpoints from the programme account","تم حفظ التقدم":"Progress has been saved","تم دمج":"Incorporated","موضع مشاهدة. افتح العنوان لاستكماله":"Open the address to complete","تعذّر الاتصال بخدمة النسخ السحابي. تأكد من تفعيل البرنامج وإتاحة الخدمة":"Make sure you activate the program and provide service","واجهة سينمائية وصفوف بوسترات":"A movie facade and posters","لوحة شبكية ونوافذ عائمة":"Website and floating windows","قائمة تحريرية ونوافذ جانبية":"Editorial list and side windows","شبكة عريضة ونوافذ كاملة":"A wide network and full windows","بطاقات أفقية وقائمة جانبية":"Horizontal cards and side list","عرض مقسوم ورفوف عريضة":"Exhibited and broad shelves","إطارات للبوسترات ونوافذ وسطية":"Boxes for busters and middle windows","قائمة مضغوطة وبطاقات أفقية":"A list of strings and horizontal cards","ابحث باسم النادي":"Find out the name of the club","استرجاع الثيم العادي":"Retrieval of the regular garrison","فريقي":"My team","اختار فريقك المفضل":"Choose your favorite team","قراءة الخبر من المصدر":"Reading the news from the source","تغيير الفريق":"Change of team","محتوى الفريق غير متاح حاليًا":"The content of the team is not available at this time","لون مخصص":"Ad hoc colour","مسلسل مميز":"A special show","فيلم مميز":"A special film","الشريحة":"Slice","عرض الكل":"Show everyone","مشاهدة القنوات المجانية":"Watching free channels","جارٍ تحميل الصور والمكتبة":"The images and library are being loaded","أحدث الأفلام":"The latest movies","أحدث المسلسلات":"The latest show","عرض المفضلة":"The favourite offer","القرآن":"The Koran","الصلاة":"Praying","الدعم":"Support","اختار الباقة المناسبة ليك":"Choose the right suit, Lake","الصلاة التالية":"Next prayer","مواقيت اليوم":"The timing of the day","حسب المدينة المحددة":"By the specific city","المصادر المفعّلة":"Effective sources","إعدادات الصلاة والأخبار":"Praying and news","مفيش أخبار متاحة للتصنيف ده حاليًا":"There's no news available for classification right now","المواعيد غير متاحة":"Dates are not available","راجع المدينة أو الاتصال":"Go back to town or call","المواعيد تحتاج تحديث":"Dates need to be updated","تعذّر جلب مواعيد اليوم":"You can't bring today's dates","رجوع للرئيسية":"Back to the president","بندور على أعماله الموجودة في مكتبتك":"Bender's on his books in your library","ملقيناش عمل مطابق بالاسم في الأفلام أو المسلسلات المتاحة في اشتراكك":"A name-conformed businessman in the movies or serials available for your participation","تعذّر تحميل أعمال الممثل دلوقتي":"It's impossible to upload the act of a representative","عرض أقل":"Less offer","عرض الحلقات":"The show of the rings","في قائمتي":"On my list","أضف لقائمتي":"Add my list","موسم واحد":"One season","موسمان":"Mosman","مواسم":"Moses","حلقة واحدة":"One ring","حلقتان":"Two rings","حلقات":"Workshops","حلقة":"Workshop","اعرض أعماله":"Expose his work","مفيش عناصر دلوقتي":"I'm not sure what you're talking about","قائمتي واستكمال المشاهدة":"My list and watch update","الأفلام والمسلسلات المفضلة":"Films and favorite show","البحث الشامل":"Comprehensive research","اكتب اسم اللي بتدور عليه":"Write the name of the one you rot in","جارٍ تحميل الفهرس":"Index downloading","مسح السجل ومواضع استكمال المشاهدة من هذا الجهاز":"Check the log and checkpoints from this device","مسح":"Clear","الصلاة القادمة":"Next prayer","ساعة و":"An hour and","إعدادات التنبيه":"Alert preparation","لسه مفيش تنبيهات":"He's not alert","مسار الصوت":"Sound trajectory","رابط ترجمة":"Translation link","تشغيل الترجمة":"Translation","إيقاف الترجمة":"Interpretation","خصوصية الإعلانات":"Privacy of advertising","اكتب رسالتك للدعم":"Write up your backup message","تعذر الإرسال، جرّب تاني":"You can't send, try again","مكتبة التلاوات":"Library of Twins","اختار تسجيل للاستماع":"He chose a record to listen","التسجيل السابق":"Previous registration","التسجيل التالي":"Next record","المزيد من أدوات المشغل":"More operator tools","الشيخ":"Sheikh","جارٍ تحميل دليل القراء":"The reader's manual is being downloaded","ابحث عن قارئ":"Find a reader","نوع التلاوة":"Type of diversion","بصور شخصية":"Personal images","مفيش قراء مطابقين":"A matched reader","تعذّر تحميل دليل القراء":"It's impossible to download the reader manual","جارٍ تحميل التسجيلات":"Records downloading","ابحث عن سورة أو قصة":"Find a secret or story","حفظ في المفضلة":"Preserve in my favorite","مفيش تسجيلات مطابقة":"Complimentary records","اسم قائمة التشغيل":"Name of operating list","حفظ القائمة":"Maintenance of the list","تعذّر تحميل التسجيلات":"It's impossible to upload the recordings","احفظ قائمة من شاشة التسجيلات":"Keep a list of the tape screens","قبل الصلاة ب":"Before you pray","جرّب الإشعار":"Try the notice","اسم مدينة الصلاة":"The name of the city of prayer","تحديث المدينة":"City upgrade","المدينة مش موجودة":"The city isn't there","اتحدثت المدينة":"I spoke to the city","تعذّر البحث عن المدينة":"You can't look for the city","تصنيفات شريط الأخبار":"News tape classifications","تنويه من المكتبة":"He's going to the library","السعر الدولي لم يُحدد بعد. تواصل مع الدعم لمعرفة السعر":"The international price has not yet been determined","السعر المحلي تقديري بسعر مرجعي. التحويل المطلوب بالدولار":"The local price is my estimate for a reference price","نسخ":"Copies","عنوان الدفع":"Payroll","تحويل بنكي":"Bank transfer","المستفيد":"Benefit","البنك":"Bank","عملة الحساب":"Currency of account","تفاصيل باقة":"Details of bouquet","جهاز":"Machine","رقم الطلب":"Request number","إرسال الإيصال للدعم على واتساب":"Sending delivery to support Watsab","أريد تفعيل باقة":"I want to activate a bouquet","طلب":"Request","سأرفق الإيصال":"I'll attach the receipt","أريد معرفة السعر":"I want to know the price","تواصل مع الدعم":"Connect with support","يتم التفعيل بعد تأكيد وصول التحويل من البنك":"Activated after confirmation of bank transfer","العروض والباقات":"Offers and plans","مقوّي واي فاي":"Wai Fae","غرفة بعيدة عن الراوتر":"A room away from the radar","لو الإشارة بتضعف عند الشاشة، جرّب تحريكه لنقطة بين الراوتر والتلفزيون قبل الشراء. اتأكد من توافق نطاق التردد":"If the signal's weakening at the screen, try to move it to a point between the radar and the TV before buying","وصلة شبكة سلكية":"Wireless link","ثبات البث قرب الراوتر":"Steady broadcasting near the radar","للتلفزيون القريب من الراوتر، الكابل يقلل تأثر المشاهدة بزحمة الواي فاي. قِس مسار الكابل واتأكد من وجود منفذ شبكة":"For TV near the radar, cable reduces the impact of watching on the Wye Fae","جهاز بث للتلفزيون":"Television broadcaster","شاشة بتطبيقات محدودة":"Limited applications screen","راجع دعم التطبيقات المطلوبة ودقة الشاشة. لو تلفزيونك بيشغّلها بسلاسة، غالبًا مش محتاج جهاز إضافي":"If your TV is running it smoothly, you probably don't need an extra device","كابل":"Kabul","توصيل جهاز خارجي":"Delivery of an external device","طابق مخرج الجهاز مع مدخل الشاشة. لو بتشاهد بدقة":"If you're going to be seen carefully,","راجع معدل الإطارات المدعوم على الطرفين":"Revisit the rate of tyres supported by both parties","سماعات للمشاهدة":"Watchers","المشاهدة بالليل":"Watching at night","قبل الاختيار راجع دعم التلفزيون لإرسال الصوت بالبلوتوث، وتأخير الصوت المعلن عند مشاهدة الأفلام":"Before the choice, we go over TV support to send a sound in the crystals and delay the voice advertised when watching movies","ريموت بديل":"Remot is a substitute","بديل للريموت الأصلي":"Alternative to the original Remot","طابق رقم موديل التلفزيون قبل الطلب. التحكم الصوتي ممكن يحتاج اقتران أو ريموت أصلي":"A TV number match before request. Sound control may need a genuine combination or remote","شوف اقتراح تاني":"Suggested","رجوع للسوق":"Back to the market","ريموت":"Remote","سماعات":"Hearings","سلكية":"Wire","واي فاي":"Wye Fae","أمازون مصر":"Egypt Amazon","افتح التفاصيل":"Open the details","عرض التفاصيل":"Presentation of details","عروض إعلانية":"Advertising presentations","الصوت والترجمة":"Voice and translation","القرآن والقصص":"Quran and stories","إعداد مزوّد الخدمة":"Preparation of a service provider","قائمة":"List","كلمة السر":"Password","بيانات القنوات منفصلة عن تفعيل البرنامج":"Canal data is separate from the operation of the programme","الباسورد":"Bassour","إخفاء":"Hide","إظهار":"Show","اتصال وحفظ":"Communication and archiving","اكتب ١٢ رقم":"Write 12 numbers","الكود غير صالح أو مستخدم":"The code is unfavourable or used","تعذّر تأكيد التفعيل. راجع الاتصال":"You can't confirm the activation","أسهل من موبايلك":"Easier than Mubailk","اكتب بياناتك واضغط":"Write your data and press","اشتراكاتك المحفوظة":"Your contributions are reserved","المستخدم دلوقتي":"The user is my time","اتغيّر الاشتراك ل":"Change the subscription to","لسه مفيش اشتراك محفوظ":"He's not a booked shareholder","محفوظ":"Keeper","تاريخ الانتهاء غير محدد":"Completion date not specified","بتحقق من الاشتراك":"By checking in","متصل · ينتهي":"Relayed: Ended","أجهزة":"Organs","تعذّر التحقق من الاشتراك. راجع البيانات وحاول مرة تانية":"I can't check the subscription","اكتب رابط":"Write a link","يبدأ ب":"Starts with","اكتب اسم المستخدم وكلمة السر":"Write the user name and password","أدخل رابط مزوّد الخدمة أول مرة":"I first introduced a service provider link","بتصل بالسيرفر":"Call the server","لقيت":"I'm dead","قناة في الرابط":"Channel in connection","عدد الأجهزة المسموح":"Number of permissible devices","الاتصال ما نجحش. راجع بيانات الاشتراك وجرب تاني":"Check the subscription data and try Tani","الخدمة مش شغالة. اقفل التطبيق وافتحه تاني من":"The service is busy, lock the application and open it from me","وصلت البيانات من الموبايل. بجرّبها دلوقتي":"The data came from the mob","أيوه":"Oh","اضغط رجوع تاني عشان تخرج":"Pull back, Tanni","النسخ متاح لاشتراكات":"Copies are available for contributions","استبدال النسخة السحابية لهذا الملف؟ الأجهزة على نفس الترخيص تقدر تقرأ المفضلة وتقدم المشاهدة":"The devices on the same license can read their favourites and show up","دمج المفضلة وقائمتي وتقدم المشاهدة؟ استخدم نفس مزود":"Use the same supplier","ونفس رقم الملف":"And the same file number","تم الدمج · افتح العنوان لاستكمال المشاهدة":"- Open the address to complete the watch","مفيش نسخة متاحة":"A copy is available","تعذر النسخ · راجع إعداد خدمة النسخ والاتصال":"Refreshment: Revision and communication service","المواسم والحلقات":"The seasons and the rings","كمّل":"Go ahead","حذف من قائمتي":"Delete from my list","الإعلان":"Declaration","الأبطال":"Heroes","مسلسلات شبهه عندك":"You've got a similar show","أفلام شبهه عندك":"You've got similar movies","إخراج":"Get out!","رجوع عشان تقفل الإعلان":"Back in the day, you're closing the ad","تعذّر استئناف الصوت، جرّب تاني":"I can't get the voice back. Try me again","مفيش تسجيل بعده في القائمة":"Not yet on the list","ده أول تسجيل في القائمة":"This is the first registration on the list","المكتبة الصوتية":"Sound library","اختار تسجيل الأول":"He chose to record the first","اختار عنصر من المحتوى واضغط موافق":"Choose an element of content and press yes","بحث في المكتبة":"Research in the library","اسم القارئ أو السورة":"Name of reader or bracelet","السور":"Wall","الروايات":"The novels","للتنقل · موافق للاختيار":"For mobility: approved for selection","ضيف رابط مكتبة قصص صوتية مرخّصة من الإعدادات":"The guest of a licensed voice-style library link from the prep","تعذّر تحميل المكتبة. راجع اتصال الإنترنت وافتح القسم تاني":"You can't download the library","مجوّد":"Good","مرتّل":"Wet","عرض السور":"Show the fence","حفظ قائمة التشغيل":"Maintenance of the operating list","قائمة تشغيل جديدة":"New operating list","تشغيل القائمة":"Operation of the list","مفيش روايات متاحة للقارئ ده":"A novel available to the reader","بيبدأ دلوقتي":"Starting with my time","بعدين":"After","جوووون":"Joo Won","سجّل":"Sign up","اختار القناة اللي بتجيب الماتش، وهفتكرها المرة الجاية":"He chose the channel to answer the mattress, and he gave it away","الدوري ده":"The league","هفتكر":"Hafkar","لماتشات":"For what's wrong?","بطّل متابعة":"Follow-up champion","تابع":"Go on","بطّل متابعة الماتش ده":"Slowly follow the mattress","نبهني للماتش ده بس":"Just give me a heads-up","هنبهك قبل الماتش وهوريك الأجوان":"Here's before the match and your horse hip","اتلغى التنبيه":"Call off the alarm","إحصائيات وتشكيل":"Statistics and composition","خلصت كل الحلقات المتاحة من":"I've got all the available rings","بجهّز الجديد على اشتراكك":"Prepare your new involvement","أحدث الأفلام والمسلسلات وماتشات النهارده هتظهر هنا خلال ثواني":"The latest movies, the show and the day match are coming up here in a few seconds","أهلاً بيك":"Hey, Beck","كل التليفزيون في مكان واحد":"All television in one place","أضيف":"Add","افتح المسلسل":"Open the show","كل المسلسلات":"All the show","كل الماتشات":"All the matches","فاضل":"Loser","خلصت الحلقة اللي فاتت. اضغط علشان تبدأ اللي بعدها":"I'm done with the missing ring","شغّل الحلقة الجاية":"Play the Jet","كل اللي بتتفرج عليه":"All I'm watching","حسب الهيئة المصرية العامة للمساحة. تقدر تغيّر المدينة من الإعدادات":"According to the Egyptian State Space Authority, the city's change is estimated in preparation","غيّر المدينة":"Change the city","الطقس في":"Weather is in the weather","الرطوبة":"Wetness","الرياح":"Wind","أسعار الدهب للجرام":"Prices of bear for gram","محسوبة من سعر الأونصة العالمي وسعر الدولار، ومن غير مصنعية. سعر محلات الصاغة بيختلف شوية":"Calculated from the World Stock Price, the dollar price and non-familiar","سعر الدولار":"dollar price","جنيه مصري":"Egyptian pound","السعر الرسمي من":"The official price of","من حيث وقفت، والحلقة الجاية":"From where I stood, and the jeep ring","أفلام أضيفت حديثاً":"Newly added movies","مسلسلات اتحدّثت مؤخراً":"I've been talking lately","ماتشات النهارده":"What's the day?","بتتحدّث كل دقيقة":"Talk every minute","عناوين الأخبار":"New addresses","ترشيحات الليلة":"Candidatures tonight","بتتغيّر كل يوم على حسب اللي بتحبه":"You change every day, depending on what you love","دلوقتي على الشاشة":"This is my time on the screen","من قنواتك المفضلة":"From your favorite channels","استكشف":"Explore","بحث ذكي":"Smart research","قنوات وأفلام ومسلسلات":"Channels, movies and series","أكشن · عربي · كوميدي · رعب · وأكتر":"Axen: Arab","الاشتراك والثيمات":"Participation and reproduction","أفلام تناسب ذوقك":"Films that fit your taste","مسلسلات تناسب ذوقك":"Serials fit your taste","إرسال رسالة للدعم":"Send a message for backup","نص الرسالة":"Text of the letter","رسالة للدعم":"Support message","اكتب الرسالة الأول":"Write the first letter","مقدرتش أبعت الرسالة، جرّب تاني":"I've got the message. Try Tani","رسالة":"A letter","الجزيرة للأطفال":"Island for children","اكتب الرمز عشان تخرج من وضع الأطفال":"Write the code till you get out of a baby situation","الأطفال":"Children","أهلاً يا بطل":"Welcome","اختار اللي تحب تتفرج عليه":"Choose something to watch","بجهّز الكرتون":"Cartoon gear","قنوات الكرتون":"Cartoons","مسلسلات كرتون":"Cartons","مش لاقي قنوات أو أفلام أطفال في الاشتراك دلوقتي":"I don't have any channels or movies for kids to share","الأعلى تقييماً":"The highest assessment","حركة":"Move!","مغامر":"Adventurous","مرعب":"Terrible","إثارة":"Sexy","اثارة":"Aroused","أفلام عربي":"Arab movies","عرب":"Arab","خليج":"Bay","سعود":"Saud","لبنان":"Lebanon","سوري":"Suri","مغرب":"Morocco","افلام عربي":"Arab movies","كوميد":"Comed","ضحك":"Laughing","جريم":"Grimm","بوليس":"Polyce","مافيا":"Mafia","خيال":"A fantasy","فانتازيا":"Fantasia","عيلة وكرتون":"The carton elephants","عائل":"Family","رسوم":"Fees","رومانس":"Romance","وثائق":"Documentation","مليون تقييم":"1 million evaluations","ألف تقييم":"A. Evaluation","مليون":"A million","المكتبات بتشتغل مع اشتراك":"The libraries are working together","مرتّبة بالتقييم وعدد المقيّمين":"Imaged by evaluation and number of evaluators","المكتبة متوقفة":"The library's stopped","الترتيب بيحسب التقييم وعدد الناس اللي قيّمت مع بعض، فالفيلم اللي واخد":"The arrangement calculates the evaluation and the number of people that value each other","شخص مش هيسبق فيلم واخد":"Someone who wasn't preceded by a movie and took","من نص مليون":"From a million-dollar text","الترتيب حسب تقييم الأفلام المتاحة في اشتراكك":"Arrangement according to the evaluation of films available for your participation","علشان بتحب":"I'm in love","النوع ده":"The kind","من الأعلى تقييماً في اشتراكك":"From the top, you're in","ترشيح الليلة":"Candidacy tonight","نهاية الشوط":"End of the line","اتأجلت":"I'm late","اتلغت":"I'm canceled","ترجيح":"A swing","إضافي":"Additional","تعذّر الوصول لمصدر الماتشات":"Impossible access to the source of the conquest","للتشغيل":"To work","مفيش حاجة في التصنيف ده":"There's no need for classification","مفيش نتائج · راجع الفلترة في الإعدادات":"Revisit the flute in preparation","حلقات ومسلسلات":"Workshops and series","الأفلام بتشتغل مع اشتراك":"The movies work with a share","بس. لو رابط":"Not if it's connected","فيه أفلام هتلاقيها في القنوات":"It's got a matching movie on the channels","تصنيفات الأفلام":"Film classifications","للتفاصيل والإعلان":"For details and advertising","المسلسلات بتشتغل مع اشتراك":"The show works with a share","تصنيفات المسلسلات":"Serial classifications","للمواسم والحلقات":"For seasons and rings","المواسم":"The seasons","تشغيل · رجوع للمسلسلات":"Operation · Repatriation of serials","تصنيفات مقفولة":"Covered classifications","اكتب الرمز":"Write the code","وتقدر تغيّره من الإعدادات":"He appreciates his change in preparation","التصنيفات دي مقفولة":"Classifications D are closed","اتفتحت لحد ما تقفل التطبيق":"I opened up until the application was closed","من شغله اللي موجود في اشتراكك":"Who's your job to share with you?","مش لاقي":"I'm not staying","ليه في اشتراكك":"I wish you could","خدمة التطبيق لازم تكون شغالة علشان أدوّر في اشتراكك":"Appliance service must be a busy business. I'm counting on your involvement","أفلامه":"His movies","مسلسلاته":"His show","أصلي":"Original","زوم":"Zoom","ملء الشاشة":"Fill the screen","الصوت مكتوم من التليفزيون. اضغط":"It's sealed off the TV","أو أي زرار عشان يرجع":"Or any buttons coming back","الصورة شغالة بس مفيش صوت بيوصل من القناة دي. جرّب":"The picture's a little busy, but a Piculse video from Channel D. Try","المسار الصوتي":"Sound track","من قايمة المشغّل أو قناة تانية":"From the operator's tent or a channel","القائمة · فوق":"List: above","تحت أو":"Underneath","تغيير القناة · الأرقام لرقم القناة":"Canal change: Channel number","مفضلة · رجوع للخروج":"Favored to go back out","قائمة التشغيل والصوت والترجمة · يمين":"List of operation, sound and translation: right","شمال تقديم وترجيع":"North presentation and retrograde","اضغط تاني يسرّع":"Pull me up. Hurry up","تحت القائمة · رجوع للخروج":"Under the list · To go back out","في المفضلة":"In my favorite","مشغّل التليفزيون":"Television operator","مش قادر أشغّل القناة دي دلوقتي":"I'm not able to operate Canal De Ludley","جرّب قناة تانية أو اضغط":"Try a second channel or press","لإعادة المحاولة":"To try again","اضغط فوق أو تحت لتغيير القناة":"Push up or down to change the channel","مفيش رد خلال":"Repeat through","انتهى البث":"Broadcasting's over","القناة لا توفر الرجوع في البث الحالي":"The channel doesn't provide a return on the current broadcast","البث وقف · بنعيد الاتصال":"Recontinuation of communication","البث متوقف":"Broadcasting's off","وقفت التشغيل بمؤقت النوم. تصبح على خير":"I stood up in bedtime","أبيض على خلفية داكنة":"White on the back of a dark corner","أصفر على خلفية داكنة":"Yellow on the back of a dark corner","صغير":"Small","متوسط":"Average","كبير":"Big","كبير جدًا":"Very big","بدون تأخير":"No delay","تأخير نصف ثانية":"Half a second delay","تأخير ثانية":"Second delay","مش قادر أغيّر المسار ده":"I can't change course","السرعة دي مش مدعومة هنا":"Speed D's not backed up here","تعذّر تشغيل البث المجمّع":"It's impossible to run the combined transmission","مفيش عدد كافي من القنوات المتاحة":"A sufficient number of available channels","تعذّر التشغيل · رجوع للعرض الفردي":"Unoperability: Back per capita supply","تعذّر تشغيل كل القنوات معًا، رجعنا للقناة المختارة":"You can't run all the channels together. We came back to the chosen channel","الأسهم للصوت":"Voice divides","للتكبير · رجوع للخروج":"Enlargement: Back out","تخطي ٩٠ ث":"Over 90 seconds","القناة السابقة":"The previous channel","ضيف للمفضلة":"A guest of the favourite","صورة داخل صورة":"A picture inside a photo","الجهاز منع العرض المصغر":"Micro-delivery Prevention Organ","السرعة":"Speed","من غير مؤقت":"It's not temporary","التشغيل هيقف بعد":"Operating. Stand by","اتلغى مؤقت النوم":"Time to sleep","من غير ترجمة":"No","مفيش مسارات صوت تانية في البث ده":"Than sound pathways in the broadcast","مفيش ترجمة في البث ده":"Fashioned","تكمّل من مكان ما وقفت":"Complemented somewhere. I stood up","من الأول":"From the first","الحلقة الجاية من":"♪ The Game of","بتبدأ بعد":"Starting yet","شغّلها دلوقتي":"Play it right now","مفيش قناة سابقة لسه":"Pre-season TV","المصدر لا يسمح بالإيقاف حاليًا":"The source is not allowed to stop right now","مفيش قناة رقم":"No","هتظهر أول ما النت يوصل":"The first thing you're driving","الصلاة الجاية":"Praying","الدهب":"Duchess","دهب عيار":"Gunshot","للجرام":"For the gram","سعر عالمي تقريبي من غير مصنعية":"A global price, roughly non-manufacture","الدولار":"United States","الدولار الأمريكي":"United States dollar","أونصة الدهب":"The ounce of bear","تقدر تكتب بيانات اشتراكك":"You can write your subscription data","أو رابط":"Or a connection","فيها إعادة":"It's got a refund","على برنامج فات":"On the Fat program","على برنامج قادم للتذكير":"On a program coming to remember","أخضر":"Green","جاري تحميل الدليل":"I'm loading the evidence","البرنامج ده مش متاح للإعادة":"Programme D not available for re-establishment","اكتب جزء من الاسم":"Write a part of the name","التصنيفات":"Classifications","جاري تحميل القنوات":"Downloading channels","بحث في القنوات":"Canal search","نتايج البحث":"Finding results","مفيش قنوات بالاسم ده":"No, no","القوائم":"Lists","جاري التجهيز":"Processing ongoing","لسه مفيش قنوات في المفضلة. اضغط الزرار الأصفر على أي قناة عشان تضيفها":"Press the yellow button on any channel you add","امبارح":"Bamrah","بكرة":"Creepy","بعد بكرة":"After a ball","جاري تحميل ماتشات":"Matchat loading","مفيش ماتشات في اليوم ده في الدوريات اللي اخترتها. تقدر تختار دوريات أكتر من الإعدادات":"Mitchat's on a day in the patrols I picked, she can pick more patrols than prep","تعذّر تحميل الماتشات. اتأكد إن النت شغال واضغط تحديث":"You can't load the machinations, make sure that you're busy and press updates","مفيش أخبار دلوقتي من المصدر ده":"I don't know how much time from source","تعذّر تحميل":"No loading","تقدر تغيّر الرابط من الإعدادات":"Appreciate the change of connection from preparation","البحث بيلاقي أي جزء من الاسم، ومش بيفرق بين أ وا وإ أو ة وه، وبيستحمل غلطة صغيرة في الكتابة":"Finding Bellaqi any part of the name, walking a difference between AWO or UH, and a baseball with a little mistake in writing","بحثت قبل كده عن":"I looked a little before","بدوّر":"Cold","مفيش نتايج ل":"Mnh-mnh-mnh","جرّب كلمة أقصر أو جزء تاني من الاسم":"Try a shorter word or a second part of the name","الشكل":"Figure","شريط":"Tape","تابعنا":"Follow us","العيلة":"The elephants","اضغط للتعديل أو لإضافة اشتراك تاني":"Push the amendment or add a second contribution","لسه مفيش اشتراك · اضغط عشان تضيفه":"I don't have a shareholder","إصدار البرنامج":"Programme issuance","إخفاء تصنيفات الكبار":"Hide the adult ratings","تغيير الرمز":"Symbol change","الرمز الجديد":"The new code","تغيير رمز قفل الكبار":"Change the adult lock code","الرمز الحالي غلط":"The current code is wrong","اتغيّر الرمز":"Change the code","مستخدم":"User","اتغيّر الثيم ل":"Change the garlic for","كاملة":"Full","أسرع على التليفزيونات القديمة":"Hurry up on old TV","الحركة والتأثيرات":"Movement and effects","الخط":"Line","فحص تحديث التطبيق":"Examination of application update","رجّع كل الإعدادات للأصل":"Repeat all the original preparations","ده هيمسح الاشتراك والمفضلة وكل الإعدادات من التليفزيون. متأكد":"It's a subscription, favourite and all the preparations from TV","رجعت الإعدادات للأصل":"I'm back on the original","امسح لفتح العرض":"Wipe to open the show","عروض إعلانية · امسح الكود بالموبايل أو اضغط":"Advertisements: Wipe the code in the moddle or press","للتكبير":"To grow up","مفيش عروض نشطة لجهازك حاليًا. هنعلّم زر السوق لما ينزل عرض جديد":"They're teaching the marketplace to bring in a new show","الجداول":"Tables","الدوري":"Periodicity","الهدافين":"Targets","الفريق":"Panel","للمتابعة":"To follow up","لعب":"Game","فاز":"Fez","تعادل":"Equity","خسر":"Lose","الفارق":"The difference","نقط":"Points","اللاعب":"Player","ماتشات":"Matchat","أجوان":"Joan","مفيش بيانات للدوري ده دلوقتي":"I've got a record on the patrol","تعذّر تحميل البيانات. اتأكد إن النت شغال":"You can't upload data","أسود عميق وصور على الشاشة كلها":"Deep black and pictures on the whole screen","ألوان شفق متحركة وكروت عريضة":"Moving pity colors and a wide croque","الماتشات في الواجهة وألوان نيون":"In the face and colors of Nyun","ألوان دافية وحركة خفيفة للسهر":"Aloan Davya and a light movement for the smelting","أسود وفوشيا وسماوي بإضاءة متحركة":"Black, fascist and sky-light","كحلي غامق ودهبي وصور على الشاشة كلها":"Like my dark, dumb, hippie, and pictures on the screen","تركواز وأزرق هادي وكروت عريضة":"Turks and blue Hadi\" and a petition card","أحمر وأبيض والماتشات في الواجهة":"Red, white and mattresses in the front","حسب الثيم":"By the garrison","الثيم العادي":"The regular garrison","حدد الدوري":"Define the league","جارٍ تحميل الخبر":"The news is being loaded","أسفل الخبر":"Down the news","أعلى الخبر":"The top of the news","النتيجة":"Outcome","موعد المباراة":"Game date","مباريات":"Games","كل المباريات":"All games","غيّر فريقك":"Change your team","ناديك المفضل":"Your favorite club","المواعيد غير متاحة حاليًا":"Dates are not available at the moment","جارٍ تحديث المباريات":"Games are being updated","أخبار وصور":"News and pictures","البيت":"Home","مشاهد ٢":"2 scenes","مشاهد ٣":"3 scenes","مشاهد ٤":"4 sights","سجل ومفضلة لكل شخص · الاشتراكات مشتركة":"Register and preference for each person","تعديل اسم المشاهد":"Modification of the name of the scene","اسم المشاهد":"The name of the scene","الاسم":"Name","اكتب من حرف إلى":"Write from letter to","حرف":"A letter","نسخ ملف المشاهدة للسحابة":"Copy the watch file for the cloud","دمج النسخة السحابية":"Integrating the cloud version","التشغيل والاتصال":"Operating and liaising","فحص الاتصال والاشتراك":"Contact check and participation","اختبار":"Testing","سرعة التنزيل التقريبية":"Rate of downloading","دمج الروابط المتكررة عند تحميل":"Repeated linkages merged when loaded","حجم ترجمة سامسونج النصية":"The size of the Smsong texting","تنبيهات الماتشات والنتائج":"Match and results alerts","دليل البرامج والمفضلة":"Programme and Preferendum Manual","دليل خارجي لقنوات":"External evidence of channels","دليل أسبوعي حسب المصدر":"Weekly guide by source","غير مضغوط · اتركه فارغ للمسح":"- Leave it empty for the scan","راجع الرابط":"Check the link","دليل قنوات المفضلة":"The favorite channel guide","ترتيب القنوات المفضلة":"Order of preferred channels","نقل لأول القائمة":"Transfer of first list","ضيف قنوات الأول":"Guest of First Channels","نقل قناة لأول المفضلة":"Transferred a channel for the first favourite","ترتيبها الحالي من":"Her current arrangement","راجع ترتيب القناة":"Check out the channel arrangement","مشاهدة قناتين":"Watching two channels","مشاهدة أربع قنوات":"Watching four channels","تجريبي · من المفضلة":"Experimental: from preference","فلترة الأفلام والمسلسلات":"Film and show","السنة والتقييم والنوع":"Year, assessment and type","سيب الخانات فاضية لإلغاء الفلاتر":"Seb, the vaults are loose to cancel the Flutter","من سنة":"From a year","أقل تقييم":"Less evaluation","النوع أو كلمة في الاسم":"Type or word in name","راجع السنة والتقييم":"Review the year and evaluation","فحص الاتصال":"Contact check","مللي ثانية":"Mellie again","تعذر الاتصال أو رفض الطلب":"No contact or refusal of request","اتصال مباشر بدون خدمة محلية":"Direct communication without local service","الخدمة المحلية":"Local service","التفعيل":"Activation","سرعة التنزيل من":"The speed of removal from","تعذر القياس. راجع اتصال الإنترنت":"I can't measure","ميجابت":"Megabe","ثانية · جرّب":"Try again","الاستحواذ":"Taking possession","التسديدات":"Reimbursement","على المرمى":"On the goal","ركنيات":"Knees","الأخطاء":"Mistakes","إنذارات":"Alerts","طرد":"Expulsion","المصدر لسه موفرش التفاصيل":"Source for details","تعذر تحميل التفاصيل من":"Details could not be downloaded","هنفكّرك قبلها بدقيقة والتطبيق مفتوح":"Think about it a minute ago and the application is open","اتلغى التذكير":"Remind the reminder","تعذر تحميل":"Not loaded","استخدم":"Use","غير مضغوط بحجم صغير":"Not small-sized","ضيف قنوات بدليل برامج للمفضلة الأول":"Guest of channels with a first-favoured programme manual","المفضلة · اختار برنامج قادم للتذكير":"Choose a next memorial program","الدليل غير متاح":"The evidence is not available","ضيف قنوات أكتر للمفضلة الأول":"A guest of more favourite channels","تأكد إن الاشتراك والجهاز يسمحوا بعدد اتصالات متزامنة":"Make sure the subscription and device allows a number of simultaneous contacts","نبدأ":"Start","البث غير مدعوم أو الاتصال مرفوض":"Broadcasting is unsubstantiated or denied","مشاهدة متعددة · مشغّل الجهاز":"Multiple viewing: Power operator","تبديل الصوت":"Sound switch","تعذر إتمام الطلب. راجع اتصالك وحاول مرة أخرى":"You can't finish the order, go over your call and try again","التطبيق لسه بيتحقق من التفعيل. انتظر لحظة واضغط تحديث لو الرسالة استمرت":"The application for his tongue checks the activation. Wait a minute and press an update if the message continues","رابط الخادم غير صالح":"The servant's bond is unfit","أدخل رابط مزوّد الخدمة أو رابط قائمة":"Get a service provider or a list link","بنجرّب الاتصال الآمن بنفس المزوّد":"With a secure connection to the same supplier","افتح النسخة الآمنة أو استخدم تطبيق أندرويد للاتصال ب":"Open the safe copy or use an Underdog application to call","أدخل اسم المستخدم وكلمة السر من المزوّد":"Get the user's name and password from the supplier","جارٍ التحقق من الاتصال بموفّر الخدمة":"Service provider contact check in progress","تم الاتصال بنجاح. عدد القنوات":"Number of channels","تم الاتصال بنجاح. اشتراكك جاهز":"Your involvement is ready","اتصال الإنترنت مقطوع. اتصل بالشبكة وحاول تاني":"The internet's off","بيانات الدخول":"Entry data","المزوّد رفض بيانات الدخول. راجع اسم المستخدم وكلمة السر":"The supplier refused access data, checked user name and password","مهلة":"Duration","المزوّد اتأخر في الرد. جرّب تاني بعد شوية":"The supplier was late in the response","مفيهوش قنوات":"Canal scanners","القائمة مفيهاش قنوات صالحة. راجع الرابط مع المزوّد":"Check out the connection with the supplier","الرابط غير موجود عند المزوّد. راجع العنوان وجرب تاني":"The link isn't at the supplier","المزوّد لا يستجيب عبر":"The supplier doesn't respond across","أو لا يسمح باتصال المتصفح. استخدم تطبيق أندرويد أو اطلب رابط":"Use Underwood's app or order a link","من المزوّد":"From the supplier","تعذّر الوصول للمزوّد. راجع الرابط أو تواصل مع الدعم":"You can't get to the supplier","المتصفح يحتاج رابط بث":"The brow needs a radio link","آمن. اطلبه من مزوّد القنوات أو استخدم تطبيق أندرويد":"Ask him to supply the channels or use an Underdog application","تعذّر تشغيل البث. جرّب مرة تانية أو اختار قناة أخرى":"Try again or pick another channel","حجم الترجمة":"Translation volume","لون الترجمة والخلفية":"Translation and background","أبيض على داكن":"White on the dark","أصفر على داكن":"Yellow on the dark","توقيت الترجمة المحمّلة":"Timing of loaded translation","تقديم":"Introduction","تأخير":"Delayed","اسم المستخدم وكلمة السر لا يحددان عنوان الخادم. افتح إعداد مزوّد الخدمة وانسخ رابط":"User name and password don't specify the server address","من إعداد":"Prepared","أو من رسالة المزوّد. بعد حفظه هنا، المرات القادمة لن تحتاج إدخاله":"After keeping him here, next time you don't need to get him in","تسجيل الخروج من مزوّد":"Checking out a supplier","سيُحذف اشتراك القنوات من هذا الجهاز، وسيبقى تفعيل":"The subscription of the channels will be deleted from this device, and it will continue to activate","ما زال محفوظًا":"He's still locked up","البث الحالي لا يسمح بتغيير الوقت":"The current broadcast doesn't allow time to change","تشغيل وضع السينما الداكن":"Running a dark cinema","تبديل تلقائي صباحًا ومساءً":"Spontaneous shift in the morning and evening","من الساعة":"From the hour","حتى الساعة":"Until the hour","المكتبة تحتاج حساب":"The library needs an account","يدعم الأفلام":"Supporting movies","أهلاً يا":"Hey, there","دقيقة اليوم":"A minute today","تبديل الملف":"Switch profile","بنجهّز المحتوى المناسب للأطفال":"Prepare the appropriate content for children","مفيش قنوات أطفال مجانية متاحة حاليًا":"Free children's channels are now available","تعذّر تحميل قنوات الأطفال":"It's not possible to upload the children's channels","قنوات أطفال":"Children's channels","مسلسلات أطفال":"Kids show","مفيش محتوى أطفال متاح في الاشتراك الحالي":"Children &apos; s content available in current participation","تعذّر تحميل محتوى الأطفال":"Children's content cannot be uploaded","لأنك اخترت أفلامًا مشابهة":"Because you chose similar movies","من ذوقك في المسلسلات":"From your taste in the show","تعذّر تحميل المكتبة. افحص الاتصال أو اضغط إعادة المحاولة":"You can't download the library","الحساب والاشتراكات":"Account and subscriptions","اشتراك القنوات وتفعيل البرنامج":"Participation of channels and operationalization of the programme","المظهر والفريق":"Look and team","الثيمات والتبديل التلقائي والفريق المفضل":"Timothy, spontaneous switching and favorite team","العائلة":"Family","الملفات الشخصية ووضع الأطفال":"Personal files and children's situation","مواعيد الصلاة والتنبيهات والأخبار":"Dates of prayer, warnings and news","الرسائل والتواصل مع الدعم":"Communications and communication with support","عروض وباقات":"Presentations and cards","التجديد والتفعيل":"Renovation and operationalization","بدون ترجمة":"No","المشغّل لم يجد مسار صوت بديلًا لهذا الفيديو":"The operator didn't find an alternate sound route to this video","تفاصيل الاشتراك":"Details of participation","باقات الاشتراك":"Participation cards","إعلان عمولة":"Declaration of commission","افتح الصورة للتفاصيل. بنرتّب الاقتراحات حسب اختياراتك":"Open the picture for details","الصور وتراخيص الاستخدام":"Pictures and permits for use","صور من ويكيميديا كومنز، بنسخ مصغّرة وفق رخصة كل صورة":"Pictures from Wikimida Kommins, with miniature copies per photo license","مقوّي إشارة موصل بمقبس الحائط":"Powering a signal connecting to the wall plug","كابل شبكة متصل بمنفذ إيثرنت":"A network cable connected to the Ethernet","جهاز بث":"Broadcasting device","موصل":"Mosul","سماعة لاسلكية فوق الأذن":"Radio over ear","ريموت تلفزيون":"Remot TV","إذاعة القرآن الكريم من القاهرة":"Holy Koran Radio from Cairo","متوقف مؤقتًا":"Temporary stop","على الهواء":"On the air","إغلاق الراديو":"Radio shutdown","تعذّر تشغيل":"You can't run","جرّب إعادة المحاولة":"Try to try again","رابط الإذاعة غير متاح للتشغيل المباشر":"Radio link is not available for direct operation","محطات الراديو":"Radio stations","ابحث عن إذاعة":"Look for a radio","إذاعات":"Radios","استكمال البث":"Update of transmission","مفيش إذاعة بالاسم ده":"Radio-named Mitchell","اضغط على النجمة لحفظ محطة هنا":"Push the star to keep a station here","جارٍ تحميل المحطات":"Station loading ongoing","تعذّر تحميل المحطات":"It's not possible to load the stations","تسجيل الخروج؟ سيتم حذف بيانات مزوّد":"Exit registration?","من الجهاز، وسيظل تفعيل":"From the device, it will continue to activate","مفيش أخبار دلوقتي. تقدر تراجع مصادر الأخبار من الإعدادات":"I'm not sure how much news is going on","استخدم الأسهم للتنقل، و":"Use the stock to move, and","للاختيار، وزر الرجوع للعودة":"To choose, to return","دليل الاستخدام":"Use manual","تعذّر تحميل الأخبار دلوقتي. هحاول تاني بعد شوية":"It's impossible to load the news for my time","فيه":"In it","إعلانات جديدة":"New announcements","فيه إعلان جديد":"It's a new declaration","امسح الكود بالموبايل لفتح":"Wipe the code in the pipe to open up","وهتفضل صفحة":"Here's a page","مفتوحة على التلفزيون":"Open on TV","افتح":"Open up","بالموبايل":"Palms","رجوع للبرنامج":"Back to the program","الرابط":"The link","بدأ تشغيل":"Start running","فيه صوت":"It's got a voice","مفيش صوت بيتفك":"Face your belt","الفحص بيجرّب في شاشة صغيرة مخفية، وده بيفشل على تليفزيونات سامسونج. لو القنوات شغالة عندك فمفيش مشكلة":"Testing is experimented in a hidden little screen, and it's got to fail on Samsong TV","مفيش صورة":"A photo check","صوت خلال":"Voice through","رد السيرفر":"Server response","بيحوّل ل":"He's turning into a","مفيش رد":"Reflex","فشل":"Failure","التطبيق والتليفزيون":"Application and television","الجهاز":"Organ","نسخة":"Copy","مش شغالة":"It's busy","محاولة":"Try","والخدمة":"And service","ماسألتش":"What do I ask you?","طلبات التشغيل":"Operating requests","مش متاح في الصفحة دي":"Not available on page D","مش معروف":"Not known","للمشغّلات الإضافية":"For additional operators","شعارات القنوات":"Channel logs","روابط متاحة ل":"Links available to","قناة · مرات عرض ناجحة":"Channel · Successful times","تعذر التحميل":"You can't load","النت":"The girl","عن طريق الخدمة":"By service","بث تجريبي من النت":"Pilot feed from the net","مش من اشتراكك":"I'm not your share","قناة للتجربة":"Channel of experimentation","مش لاقي قنوات":"I'm not meeting channels","القناة اللي بجرّبها":"The channel that he tried","السيرفر":"The server","قايمة القنوات":"Canal value","آخر محاولة تشغيل فشلت":"The last attempt to run failed","قارن بصوت أي قناة عادية على التليفزيون، وجرّب تعلّي من الريموت":"Compared to the voice of any regular channel on television, and tried to get a remote from Remot","أيوه، عالي وبيعلى":"Oh, loud and up","واطي أو مش سامع":"Fly or not","مفيش":"Mitch","حالة الصوت":"Voice situation","وقت":"Time","بايتات صوت":"Voiceballs","مستوى":"Level","تحميل فشل":"Downloading failure","طالع عالي من السماعات ولا لأ":"High bulbs of earphones, not no","بجرّب":"Try it","موسيقى بمشغّل التليفزيون العادي":"Music with the regular TV operator","الموسيقى دي طالعة عالية من السماعات":"Music has a high horizon","نغمة من":"A tone of","النغمة دي طالعة عالية من السماعات":"The ringleader has a high bulb of reputations","موسيقى عن طريق":"Music through","الموسيقى المرة دي طالعة عالية من السماعات":"Music once has a high bulb of reputation","موسيقى بالمشغّل الإضافي":"Music with extra operator","والمرة دي؟ طالعة عالية من السماعات":"And once D?","طريقة الصوت اللي اتحفظت":"The way the voice is kept","كل القنوات والأفلام والراديو هيشتغلوا بيها":"All the channels, movies and radios are on it","لو عندك سماعة أو ساوند بار على":"If you have a reputation or Sund Bar on","ده بيحل المشكلة غالبًا":"It's probably the problem","فحص":"Check","بيجرّب الخدمة والمشغّل وبث تجريبي واشتراكك. بياخد حوالي دقيقة. صوّر الشاشة لما يخلص لو حاجة مش شغالة":"He tried the service, the operator, empirical transmission and your involvement","ابدأ الفحص":"Start testing","بيفحص":"Check","خلص الفحص. دلوقتي اضغط":"Cut the test","وقولّي سمعت ولا لأ":"And say I heard or not","الفحص وقف":"Disclosure","سيب ملف ولي أمر واحد على الأقل":"Seb's file, and I have at least one thing","رمز جديد من":"A new symbol from","حفظ الرمز":"Conservation of code","الرمز الحالي غير صحيح":"The current code is not true","اكتب من":"Write who","تم تغيير رمز ولي الأمر":"The symbol of the guardian has changed","ضيف اشتراك":"Participant guest","بتاعك":"Take care of you","وهتلاقي هنا أحدث الأفلام والمسلسلات، ومعاها الماتشات والأخبار والقنوات المجانية":"And I have the latest movies and shows, together with mattches, news and free channels","الترتيب والهدافين":"Arrangement and objectives","القرآن الكريم وإذاعات مصر":"Holy Koran and the Egyptian flares","امبارح والنهارده وبكرة":"Indulge, day and incredibly","دليل الإذاعات مش متاح دلوقتي":"The radio directory is not available","مفيش إذاعات دلوقتي":"Radio inspector, this is my time","الإذاعة دي مش شغالة دلوقتي، جرّب غيرها":"Radio D's busy. Now, try the other one","أي زرار يرجّع الشاشة":"Any buttons back the screen","الإذاعات":"Radios","جاري تحميل المحطات":"Plant loading","لسه مضفتش إذاعات للمفضلة. اضغط الأصفر على أي محطة":"He's not a favorite radio pump, press the yellow on any station","مفيش محطات":"Station inspector","اختار إذاعة":"Pick a radio","الراديو بيفضل شغال وإنت بتتنقل في التطبيق، وتقدر تطفي الشاشة وتسمع":"The radio's better off working, and you're moving in the application, appreciates the screen extinguishing and hearing","بيتصل بالإذاعة":"He'll call the radio","إطفاء الشاشة":"The screen's out","إيقاف الراديو":"Stop the radio","التحكم في الصوت من الموبايل مش متاح على التليفزيون ده":"Sound control from the Mobile is not available on TV","بحث من الموبايل":"Mobile search","وصلت مفاتيح التقييمات من الموبايل واتحفظت على التليفزيون":"The key to the evaluations came from the mobile and I kept on television","تحكّم في التليفزيون من موبايلك":"Control the television from Mupalik","اكتب الرمز مرة واحدة بس. الموبايل بيفضل مربوط حتى لو قفلت التليفزيون":"Write the code once, but... the mob's best tied up even if you shut down the TV","احفظ الصفحة على شاشة الموبايل الرئيسية":"Keep the page on the main cell screen","علشان تفتحها بلمسة":"You're going to open it with a touch","جاري تجهيز الريموت":"Remot processing","مش لاقي عنوان التليفزيون على الشبكة":"I'm not meeting the TV address on the web","أو افتح":"Or open","خدمة التطبيق مش شغالة، فالريموت مش متاح دلوقتي":"Apply service is busy. Remot's not available","رياض":"Sports","كور":"Corco","مفيش دليل من الاشتراك · ماتشات النهارده على":"Checking evidence of participation in today's Matchat on","القناة":"Channel","مفيش دليل من الاشتراك · ماتشات النهارده":"Visible evidence of participation: Matchat Day","القناة دي مفيهاش دليل برامج من الاشتراك":"Canal de Mvihash is a subscription program manual","مفيش قنوات متاحة في التصنيف ده دلوقتي":"There's no channels available in classification. This is my time","أعماله المتاحة في اشتراكك":"The work available in your participation","رمضان كريم":"Ramadan Kerim","تلاوات القرآن الكريم وقصص الأنبياء":"The Holy Quran and the stories of prophets","استمع الآن":"Listen now","الكورة":"Cup","الدوريات":"Patrol","التشغيل والمساعدة":"Operating and assisting","الخدمة":"Service","بتبدأ":"Start","مصادر الأخبار":"News sources","إضافة مصدر أخبار":"Addition of news source","الدوريات اللي تظهر في الماتشات":"Patrols that show up in the matches","معاينة رمضان":"Remadan's eyes","ثيم فريقي المفضل":"Them's my favorite team","الثيم الصباحي والمسائي تلقائيًا":"The morning and evening calendar is automatic","مفعّل":"Active","إعداد الجدول":"Table","تبديل تلقائي حسب الوقت":"Spontaneous change by time","الثيم الصباحي":"The morning hormone","الثيم المسائي":"The evening garrison","جدول الثيمات":"Calendar of the garrison","اكتب ساعة من":"Write an hour out","وضع السينما الداكن":"Putting in the dark cinema","اتفعّل وضع السينما الداكن":"I'm doing the dark movie situation","إعلان الفيلم في الخلفية":"The movie's in the background","إدارة الملفات":"Manage profiles","افتح وضع الأطفال":"Open up the kids","في وضع الأطفال القائمة والإعدادات بتختفي، والخروج محتاج رمز قفل الكبار":"In putting the children in place and preparing to disappear, getting out needs the adult lock code","إعلانات مؤقتة ثم أخبار":"Provisional ads, then news","الإعلانات المتاحة ثم أخبار":"The announcements are available, then news","الشريط بيعرض":"The tape is on","لسه مفيش إعلانات، ضيفها من":"He's not an ad inspector, her guest","لحد ما تضيف هيفضل يعرض الأخبار":"So far as you add, Happel's showing the news","إضافة وتعديل ونشر":"Addendum, amendment and publication","بالرمز":"With the code","بطيء":"Slow","عادي":"Normal","سريع":"Quick","سرعة الإعلانات":"Advertising speed","تقدر تعمل كل ده من موبايلك كمان: الإعدادات":"You can work every single one of Mubayalk's violin","الإعلانات بتوصل لكل اللي مشغّلين التطبيق لما تنشرها في ملف":"The ads arrive at all the app operators for what you publish in a file","المدينة":"City","اسم المدينة":"City name","عربي أو إنجليزي":"Arab or English","مدينة مواقيت الصلاة والطقس":"City of prayers and weather","دوّر":"Turn around","مش لاقي المدينة دي، جرّب اسم تاني":"I'm not meeting the city","اتغيّرت المدينة ل":"I've changed the city to","تعذّر البحث دلوقتي":"I can't look","التنبيه قبل الصلاة ب":"Alert before prayer","لمكتبة قصص صوتية مرخصة":"Licensely licensed audio library","جرّب إشعار الصلاة":"Try the prayer notice","نبهني قبل الماتش ب":"Beware me before I get caught","لسه مش متابع أي فريق. من شاشة الماتشات أو الجداول اضغط":"Not any team followers from the matches or tables","على فريقك":"On your team","إلغاء المتابعة":"Abolition of follow-up","انسى القنوات اللي اخترتها للدوريات":"Forget the channels I picked for patrols","اتمسحت، هسألك تاني لما يجي ماتش":"I wiped you out, he asked you again for what J. Mitch is","جرّب شكل التنبيه":"Try the alert form","التقييمات أونلاين":"Assessments O'Nelan","لتقييم":"Evaluation","مجاني من":"Free from","للمكتبات بيتظبط مركزيًا من لوحة التحكم وبيوصل لكل الأجهزة":"Libraries are centrally attached to the control board, and they're connected to all devices","يحسّن تقييم":"It improves evaluation","لو متاح":"If available","نوع المشغّل":"Type of operator","صيغة البث المباشر":"Direct transmission formula","اختبار الصوت بيختارها":"The sound test will be chosen","محتاج خدمة التطبيق تكون شغالة":"The application service needs to be operational","لو الصوت واطي على سماعة أو ساوند بار متوصلة ب":"If the sound is on a hearing aid or Sund Bar's coming up with","من غير تعلية":"No reason","متوسطة":"Medium","عالية":"High","عالية جدًا":"Very high","تعلية الصوت":"Voice explanatory","مش متاح هنا، هيستخدم":"Not available here. It's used","للأخبار والماتشات":"For news and masturbation","لسه بتبدأ":"For his tongue to begin","الخدمة شغالة":"Service is in operation","الخدمة لسه مش شغالة. لو فضلت كده، اقفل التطبيق وافتحه تاني من":"If you'd prefer it, lock the app and open it again","بيجرّب كل حاجة ويقولك إيه اللي شغال":"He'll try every need and say it to you","نسخة سامسونج":"Samsonge's copy","التحديثات":"Updates","تحديث هذه النسخة يتم من متجر تطبيقات سامسونج بعد نشرها":"This copy is updated from the Samsong Appliance store after publication","تُحفظ بيانات الاشتراك والمفضلة على هذا التلفزيون. يتصل التطبيق بمزوّد المحتوى ويستخدم":"The application relates to content supply and is used","للتفعيل ومزامنة حالة الاشتراك وإحصاءات مدة المشاهدة وطلبات الدعم. الخدمات الخارجية تتلقى عنوان الإنترنت عند الاتصال بها. اطلب حذف البيانات السحابية من الدعم. مسح الملفات المحلية لا يحذف سجل التفعيل":"In order to activate and synchronize the participation situation, watch time statistics and support requests, external services receive the Internet address when contacting them","اسم المصدر":"Name of source","اكتب اسم ورابط يبدأ ب":"Write a name and a connection that starts with","تعديل مصدر":"Source adjustment","مصدر أخبار جديد":"News source","العربية":"Arab Jamahiriya","إظهار نتائج المباريات والأهداف":"Showing the results of games and targets","مفيش صور أفلام أو مسلسلات متاحة من المصدر الحالي. تقدر تفتح القنوات من القائمة":"A film or show scanner available from the current source appreciates that can open channels from the list","شريط الإعلانات":"Advertising tape","إدارة محلية ومعاينة مباشرة":"Local administration and direct inspection","الإعلانات أولًا ثم الأخبار":"The ads first, then the news","وضع الشريط":"Put the tape down","اكتب الإعلان هنا":"Write the ad here","يوم واحد":"One day","إضافة وتشغيل":"Addendum and operation","الشريط مضبوط على الأخبار فقط":"The tape's just on the news","لا يوجد إعلان محلي نشط الآن":"There's no active local announcement now","متوقف":"Stop","حفظ وتشغيل":"Maintenance and operation","حذف الإعلان المحلي":"Delete the local declaration","تعذّر تحميل الصور والبيانات":"It's impossible to upload images and data","الجهاز غير متصل بالإنترنت":"The device is not connected to the Internet","تم إلغاء الاتصال":"Contact cancelled","التحديث هيتم داخل البرنامج. وافق على رسالة أندرويد، وبعدها افتح":"He's got a message, and then he opens","للتأكد من التثبيت":"To make sure you stabilize","تعذّر بدء التحديث الداخلي. اقفل البرنامج وافتحه تاني":"You can't start an internal update","مسح من التليفزيون":"Wipe of television","تمسح الاشتراك ده من التليفزيون":"Wipe the subscription off TV","اتمسح الاشتراك":"Wipe the subscription","الخدمة غير متاحة في اشتراكك":"Service is not available in your participation","استخدم الأسهم للتنقل و":"Use the stock to move and","للاختيار وزر الرجوع للعودة":"To choose and to return","ضيف اشتراكك المصرّح به علشان تشوف قنواتك وأفلامك ومسلسلاتك. المشغّل لا يوفّر محتوى أو اشتراك قنوات":"Your guest of participation, who is authorized to cover your channels, movies and serials, the operator does not provide content or subscription of channels","من ذوقك":"Your taste","علشان أجيب أفلام الممثل نفسه بس، ضيف مفتاح":"I only answer the same actress's movies, a key host","المجاني من صفحة الموبايل":"Free from the mob","المفاتيح":"Keys","دلوقتي ده بحث بالاسم":"This is my time. It's a name search","مفيش دليل مطابق للقناة دي من المصدر المتاح":"Checking evidence matching channel D from available source","تعذر تحميل دليل القناة. جرّب فتح القناة مرة تانية":"You can't download the channel manual","راجع بيانات الاشتراك في الإعدادات أو جرّب تاني":"Check the subscription data or try a second","القنوات المجانية دي من قوائم عامة، وبعضها ممكن يكون واقف":"Free D channels from public lists, some of them can be standing","اكتب اسم قناة أو فيلم أو مسلسل… حتى جزء من الكلمة":"Write the name of a channel or movie or a show... even part of the word","المساعدة والخصوصية":"Assistance and privacy","مسح سجل المشاهدة":"Check the watch log","شاهدت مؤخراً والاستكمال":"I've been watching lately, and the update","مسح سجل المشاهدة ومواضع الاستكمال من هذا التلفزيون":"Check the watch log and updates from this TV","تم مسح سجل المشاهدة":"Watch log scanned","نتائج ومواعيد":"Results and dates","إظهار النتائج والأهداف":"Demonstration of results and objectives","خصوصيتك على التلفزيون":"Your privacy is on TV","يستخدم محمد صبحي، مصر، خدمة":"Muhammad Sabhi, Egypt, is using a service","في ألمانيا لتسجيل معرّف الجهاز وطرازه وإصدار التطبيق ومصدر التثبيت وأوقات الاتصال لتفعيل اشتراكك ومنع تكرار التجربة":"In Germany, to record the I.D. and its model, apply, source of confirmation and contact times to activate your participation and prevent replication of experience","نرسل مدة المشاهدة للإحصاءات، ورسائل الدعم والتقييمات عند استخدامها. يحتفظ التلفزيون ببيانات مزوّدك وسجل المشاهدة والمفضلة. يتلقى المزوّد طلبات التشغيل، وقد تتلقى خدمات الصور والتقييمات عنوان الإنترنت واسم العمل":"We send watches for statistics, support letters and evaluations when used. Television keeps data from your supplier, the watch record and the favourite record","قد تبقى السجلات بعد انتهاء الاشتراك. لطلب الوصول أو الحذف راسلنا بالبريد. يمكنك سحب الموافقة من الإعدادات":"The records may remain after the subscription has ended, to request access or deletion, text us by post, you can withdraw consent from the preparations","الخصوصية والبيانات. سحبها يوقف الاستخدام ولا يحذف سجلات الخادم":"Withdrawal of privacy and data stops usage, and the server records are not deleted","أوافق وأتابع":"I agree and follow","لا أوافق وخروج":"I don't agree and get out","دليل تجهيز شاشتك · روابط عمولة من أمازون مصر":"Manual for the processing of your screen: ties of commission from Egypt Amazon","عند تشغيل إعلانات":"When you make announcements","قد تستخدم":"It could be used","وشركاؤها ملفات تعريف الارتباط ومعرّفات الجهاز لعرض الإعلانات وقياسها. الرفض لا يؤثر على المشاهدة. يمكنك تغيير اختيارك من هنا":"Her associates are the logs of the definition of association and the system's definitions for displaying and measuring advertising","متوقفة حاليًا":"Stopped right now","اختيارك الحالي السماح":"Your current choice is to allow","اختيارك الحالي الرفض":"Your current choice of rejection","لم تختر بعد":"You haven't chosen yet","سياسة الخصوصية":"Privacy policy","اتحفظ اختيار السماح":"Reserve the choice of permission","اتحفظ الرفض":"Reserve rejection","تعذّر حفظ الاختيار على المتصفح":"You can't keep a choice on the brow","رفض":"No","سماح":"A crook","إدارة موافقة":"Approval management","راجع مساحة الجهاز والسماح بتخزين بيانات الموقع، ثم اضغط تحديث":"Go over the space of the device and allow for the storage of site data, then press updates","افتح الموقع من نفس المتصفح اللي بدأت منه. لو المشكلة مستمرة، ابعت رقم الجهاز للدعم":"Open the site from the same browser I started","اختيارات أمازون مصر":"AMAZON &apos; S OPTIONS","بصفتي شريكًا في أمازون، أكسب من عمليات الشراء المؤهلة":"As an Amazon partner, I'm gaining from qualified purchases","دليل اختيار الأجهزة ومصادر الصور":"Manual for the Choice of Organs and Sources of Picture","استعرض على أمازون مصر":"Reviewed Egypt &apos; s Amazon","تنقّل":"Move","دليل تجهيز الشاشة":"Screen processing manual","الرابط لازم يبدأ ب":"The link has to start","تعذّر الاتصال. راجع بيانات الاشتراك وجرب تاني":"I can't call","أدخل رابط مزوّد الخدمة أول مرة عشان نعرف نتصل بمين":"First time we know we're calling Min","اسم قناة أو فيلم أو مسلسل":"Canal name, movie or show","حفص عن عاصم - مرتل":"Hafs from Asim · Murattal","من":"from","ورش عن نافع - مرتل":"Warsh from Nafi · Murattal","قالون عن نافع - مرتل":"Qalun from Nafi · Murattal","حفص عن عاصم - المصحف المجود":"Hafs from Asim · Mujawwad","حفص عن عاصم - المصحف المعلم":"Hafs from Asim · Teaching edition","الدوري عن الكسائي - مرتل":"Al-Duri from Al-Kisa’i · Murattal","الدوري عن أبي عمرو - مرتل":"Al-Duri from Abu Amr · Murattal","تم":"Done","تم تحميل المصحف":"Quran downloaded","مرتل":"Murattal","حفص عن عاصم - تلاوة مميزة":"Hafs from Asim · Featured","شعبة  عن عاصم - مرتل":"Shu’bah from Asim · Murattal","بث":"Stream","ورش عن نافع من طريق الأزرق - مرتل":"Warsh from Nafi · Al-Azraq","ابن ذكوان عن ابن عامر - مرتل":"Ibn Dhakwan from Ibn Amir","خلف عن حمزة - مرتل":"Khalaf from Hamza","السوسي عن أبي عمرو - مرتل":"Al-Susi from Abu Amr","البزي عن ابن كثير - مرتل":"Al-Bazzi from Ibn Kathir","قراءة يعقوب الحضرمي بروايتي رويس وروح - مرتل":"Yaqub Al-Hadrami","ملفات المشاهدة ووضع الأطفال":"Viewing profiles and kids mode","اختار مين بيتفرج أو افتح وضع الأطفال":"Choose a viewer or open kids mode","مزامنة الإعدادات":"Sync settings","جاري التحديث":"Updating","إدارة الحسابات":"Manage profiles","تحديث البيانات":"Refresh data","مين بيتفرج؟":"Who’s watching?","فيديوهات مصوّرة بصوت عربي":"Illustrated videos with Arabic narration","أحسنت يا بطل":"Well done","عروض GRINTA":"GRINTA offers","التنزيلات":"Downloads","إضافة حساب":"Add account","مباشر الآن":"Live now","كل القصص":"All stories","تعذّر الاتصال بخدمة التفعيل":"Activation service unavailable","تبديل الحساب":"Switch account","ثيم الفريق":"Team theme","تغيير الثيم":"Change theme","سرعة الفيديو":"Video speed","عنوان":"Title","القصة":"Story","العودة":"Back","غير متاح":"Unavailable","البرنامج":"App","التلفزيون":"TV","الأجهزة المرتبطة":"Linked devices","نعم":"Yes","لا":"No","أو":"or","جرينتا":"Grinta","إعادة التشغيل":"Restart","اللغة / Language":"Language","اختر لغة العرض":"Choose your language"},labels);
 function localized(v){
  if(!v||!/[ء-ي]/.test(v))return v;
  if(lex[v])return lex[v];
  return v.replace(/[ء-يً-ٟ][ء-يً-ٟ ،؟.!…:·ـ-]*/g,function(part){
   var core=part.replace(/[ .،؟!…:·ـ-]+$/g,'');
   if(lex[core])return lex[core]+part.slice(core.length).replace('؟','?');
   return part.split(/([·:،؟!…])/).map(w=>lex[w.trim()]?w.replace(w.trim(),lex[w.trim()]):w==='؟'?'?':w).join('')
  })
 }
 window.grText=localized;
 function translate(n){
  if(n.nodeType===3){
   var raw=n.data,match=raw.trim(),word=labels[match];
   if(!word&&match.startsWith('اشتراك البرنامج -'))word=match.replace('اشتراك البرنامج','App subscription').replace('تجربة غير محدودة','Unlimited trial').replace('مدى الحياة','Lifetime').replace('ينتهي في','expires');
   if(!word&&/^[0-9]+ (مباراة|نقطة|حلقة|مواسم|صوت)$/.test(match))word=match.replace(/[^ ]+$/,k=>({'مباراة':'played','نقطة':'pts','حلقة':'episodes','مواسم':'seasons','صوت':'votes'})[k]);
   if(!word&&/^(مساحتي|الرسائل) · \d+$/.test(match))word=match.replace(/^[^ ]+/,k=>labels[k]);
   if(n.parentElement&&!n.parentElement.closest('script,style,textarea,[contenteditable=true],.daily-news,.gr-lang,.gr-book,.detail-story,.dt-plot,.ndesc,.ntitle,.poster-title,.fz-score,.chat-msg,[translate=no]')){
    var next=typeof word==='string'?raw.replace(match,word):localized(raw);
    if(next!==raw)n.data=next
   }
   return
  }
  if(n.nodeType!==1)return;
  for(var attr of ['title','placeholder','aria-label']){
   var v=n.getAttribute(attr);if(v&&localized(v)!==v)n.setAttribute(attr,localized(v))
  }
  for(var c of n.childNodes)translate(c)
 }
 if(english){
  document.documentElement.lang='en';document.documentElement.dir='ltr';
  new MutationObserver(events=>events.forEach(e=>{if(e.type!=='childList')translate(e.target);else e.addedNodes.forEach(translate)})).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["placeholder","aria-label","title"]});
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
html[lang=en] :is(.dialog41,.gr-book,.fz-panel,#gr-settings,.more-grid,.settings-inner,.family-sheet,.devotional-tabs,.daily-dashboard,.hero-copy,.offer-copy,.gr-mobile-offer-copy,.dev-head){direction:ltr;text-align:left}
html[lang=en] :is(.fz-btn,.more-grid button,.dialog41 button,#gr-settings button,.g4bar button,.devotional-tabs button){white-space:normal;overflow-wrap:anywhere;line-height:1.22}
html[lang=en] .nav-label{font-size:clamp(9px,2.5vw,13px)}
html[lang=en] #gr-settings button{text-align:left}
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
 window.grStoryMode=function(){
  var gate=window.Cloud&&Cloud.support&&((Cloud.support()||{}).studio4||{}).storyRelease;
  return gate&&gate.version===window.GRINTA_VERSION&&Date.parse(gate.until)>Date.now()?gate.mode:'normal'
 };
 window.grYoungEnabled=function(){
  return !!(grStoryMode()!=='off'&&window.Cloud&&Cloud.allowed&&Cloud.allowed('stories')&&Cloud.allowed('young')&&(!Cloud.support||(((Cloud.support()||{}).studio4||{}).controls||{}).young!==false))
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