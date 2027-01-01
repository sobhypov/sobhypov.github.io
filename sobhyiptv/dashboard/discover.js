/* Shared with the dashboard. A missing list enables defaults; an empty list is intentional. */
window.GrintaDiscover=(function(){
 var cards=[
  {id:'radio',feature:'radio',name:'الراديو',text:'من القاهرة للعالم العربي، اختار محطتك المفضلة',action:'استكشف الإذاعات'},
  {id:'cairo',feature:'radio',name:'إذاعة القرآن الكريم',text:'اسمع إذاعة القرآن الكريم من القاهرة على الراديو',action:'افتح إذاعات القرآن'},
  {id:'quran',feature:'quran',name:'القرآن الكريم',text:'اختار القارئ والسورة واسمع التلاوة بصوتك المفضّل',action:'اختار قارئ'},
  {id:'stories',feature:'stories',name:'قصص الأنبياء',text:'من قصة نوح لباقي قصص الأنبياء، اختار قصة واسمعها',action:'استمع للقصص'},
  {id:'library',feature:'library',name:'مكتبة الأفلام',text:'اختار فيلم الليلة من المكتبة حسب النوع أو التقييم',action:'افتح المكتبة'},
  {id:'market',feature:'market',name:'سوق جرينتا',text:'اكتشف العروض المتاحة لجهازك في سوق جرينتا',action:'تصفّح السوق'},
  {id:'sports',feature:'matches',name:'المركز الرياضي',text:'تابع نتائج فريقك ومواعيد مبارياته وترتيبه',action:'تابع فريقك'},
  {id:'young',feature:'stories',name:'قصص الأنبياء للأطفال',text:'شاهد حكاية مصوّرة بصوت عربي وجاوب على سؤالها',action:'شاهد مع طفلك'},
  {id:'liveTV',feature:'live',name:'البث المباشر',text:'اختار قناتك وابدأ المشاهدة مباشرة',action:'افتح القنوات'},
  {id:'dailyNews',feature:'news',name:'الأخبار',text:'اقرأ أحدث الأخبار واختر القسم اللي يهمك',action:'تصفّح الأخبار'},
  {id:'movies',feature:'vod',name:'أفلام',text:'دور على فيلمك وشوف تفاصيله قبل ما تبدأ',action:'استكشف الأفلام'},
  {id:'devices',feature:'live',name:'حساب جرينتا والربط',text:'اربط أجهزتك وتابع مفضلاتك من نفس الحساب',action:'إدارة الأجهزة'},
  {id:'shows',feature:'series',name:'المسلسلات',text:'اختار مسلسلك وتابع الحلقات حسب الموسم',action:'استكشف المسلسلات'},
  {id:'personal',feature:'live',name:'تخصيص الرئيسية',text:'رتّب اختصاراتك وخلي اللي بتحبه قدامك',action:'خصص شاشتك'},
  {id:'sleep',feature:'live',name:'المشغل ومؤقت النوم',text:'حدّد وقت إيقاف المشاهدة وتحكم في سرعة الفيديو',action:'إعدادات المشغل'},
  {id:'helper',feature:'live',name:'مساعد جرينتا',text:'اكتشف اختصارات تساعدك توصل للي بتدور عليه',action:'افتح المساعد'},
  {id:'fav',feature:'live',name:'المفضلة',text:'ارجع لقنواتك المفضلة من مكان واحد',action:'افتح المفضلة'},
  {id:'lookup',feature:'live',name:'البحث',text:'ابحث عن القنوات والأفلام والمسلسلات',action:'ابدأ البحث'}
 ];
 function list(cfg,tier){
  var ids=cfg.discover&&cfg.discover[tier];
  return cards.filter(function(c){return !Array.isArray(ids)||ids.indexOf(c.id)>=0;});
 }
 function allowed(c){
  var tv=!!window.Screens;
  if(c.id==='sports'&&(!window.FanZone||!FanZone.enabled()))return false;
  if(c.id==='sleep'&&(!window.grTechnical||!grTechnical.can('player')))return false;
  if(c.id==='helper'&&(!window.grTechnical||!grTechnical.can('guide')||!window.grOpenGuide))return false;
  if(tv&&['radio','cairo'].includes(c.id)&&!Screens.radio)return false;
  var dest={liveTV:'live',movies:'vod',shows:'series',dailyNews:'news',lookup:'search',fav:'favorites',market:'market',library:'library'}[c.id];
  if(tv&&dest&&!Screens[dest])return false;
  if(!tv&&dest&&!['library','market'].includes(dest)&&!document.querySelector({news:'#open-daily',search:'#open-search',favorites:'[data-mode=fav]'}[dest]||'[data-mode='+dest+']'))return false;
  return window.Cloud&&Cloud.allowed&&Cloud.allowed(c.feature)&&(c.id!=='library'||Cloud.allowed('vod'))&&
    !document.body.classList.contains('family-kids')&&!(window.FamilyProfiles&&
     ((FamilyProfiles.isKids&&FamilyProfiles.isKids())||(FamilyProfiles.childMode&&FamilyProfiles.childMode())))&&
     !(window.Kids&&Kids.active&&Kids.active());
 }
 function mix(existing,cfg,license){
  if(!license||license.state!=='active')return existing;
  var trial=!!license.trial, extra=list(cfg,trial?'free':'pro').filter(allowed).map(function(c){
    return {discover:c.id,text:c.text,caption:(trial?'جرّب GRINTA Free':'اكتشف GRINTA Pro')+' · '+c.name};
  });
  var result=[];
  for(var i=0;i<Math.max(extra.length,existing.length);i++){
   if(extra[i])result.push(extra[i]);
   if(existing[i])result.push(existing[i]);
  }
  return result;
 }
 function art(id,cls){
  var idx=cards.findIndex(function(c){return c.id===id});if(idx<0)return null;
  var box=document.createElement('div'),photo=document.createElement('div');
  box.className=cls||'';box.setAttribute('role','img');box.setAttribute('aria-label',cards[idx].name);
  box.style.cssText='position:relative;overflow:hidden;width:100%;isolation:isolate;'+(cls?'aspect-ratio:1.65':'height:222px');
  photo.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:100%;min-height:100%;aspect-ratio:1.5;background-image:url(art/grinta-discover.webp);background-size:204% 204%;background-position:'+(idx%2?'99%':'1%')+' '+(idx>=2?'99%':'1%');
  if(idx>=6){
    photo.style.backgroundImage='url(art/features422.webp)';
    var pos=[0,1,2,3,4,5,4,5,5,3,2,4][idx-6];
    photo.style.backgroundSize='303% 304%';
    photo.style.backgroundPosition=(pos%2?'87.5%':'12.5%')+' '+(['.25%','50%','99.75%'][Math.floor(pos/2)]);
  }else if(idx>=4){
    photo.style.backgroundImage='url(art/discover-library.webp)';
    photo.style.backgroundSize='204% 100%';
    photo.style.backgroundPosition=(idx===4?'1%':'99%')+' center';
  }
  box.appendChild(photo);return box;
 }
 function link(slide,tv){
  var c=cards.find(function(x){return x.id===slide.discover});
  var b=document.createElement('button');b.type='button';b.textContent=c.action+' ←';b.className='discover-open';
  b.style.cssText='background:#ffda71;color:#132335;border:0;padding:9px 16px;border-radius:12px;cursor:pointer;font-weight:bold;width:fit-content;font-size:'+(tv?'21px':'15px');
  function open(){
    if(!allowed(c))return;
    if(c.id==='young')return grBook();
    if(c.id==='sports')return FanZone.open();
    if(c.id==='devices')return grTechnical.account();
    if(c.id==='personal')return grTechnical.customize();
    if(c.id==='sleep')return grTechnical.player();
    if(c.id==='helper')return grOpenGuide();
    var dest={liveTV:'live',movies:'vod',shows:'series',dailyNews:'news',lookup:'search',fav:'favorites'}[c.id];
    if(dest){if(tv)App.go(dest);else document.querySelector({news:'#open-daily',search:'#open-search',favorites:'[data-mode=fav]'}[dest]||'[data-mode='+dest+']').click();return}
    if(c.id==='market'){
      if(tv)App.go('market');else document.getElementById('gr-shop').click();
    }else if(c.id==='library'){
      if(tv)App.go('library');else GrintaCinema.go('vod',true);
    }else if(tv)App.go(c.feature==='radio'?'radio':'devotional',{section:c.id});
    else if(c.feature==='radio')GrintaRadio.page(c.id==='radio'?'egypt':'quran');
    else GrintaCinema.openDevotional(c.id);
  }
  if(tv&&window.Nav)Nav.make(b,open);else b.onclick=open;
  return b;
 }
 return {cards:cards,list:list,mix:mix,art:art,link:link};
})();
