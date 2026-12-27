(function(){
 if(window.top!==window.self)return;
 var tags=Array.from(document.querySelectorAll('script[data-file]'));
 var artwork=tags.find(function(t){return /\/artwork\.js/.test('/'+t.dataset.file)});
 var scripts=tags.filter(function(t){return t!==artwork});
 function load(src){return new Promise(function(resolve,reject){var s=document.createElement('script');s.async=false;s.src=src;s.onload=resolve;s.onerror=reject;document.body.appendChild(s);});}
 // Ordered execution, with parallel downloads.
 Promise.all(scripts.map(function(t){return load(t.dataset.file)})).then(function(){
  document.dispatchEvent(new Event('grinta-web-ready'));
  if(!artwork||!('IntersectionObserver' in window))return;
  var pending=false,seen=new WeakSet(),observer=new IntersectionObserver(function(entries){
   if(pending||!entries.some(function(e){return e.isIntersecting}))return;
   pending=true;observer.disconnect();mut.disconnect();
   load(artwork.dataset.file).then(function(){
    document.querySelectorAll('.chl').forEach(function(el){if(el.refreshLogo)el.refreshLogo()});
    if(window.Logos&&Logos.paint)Logos.paint();
   }).catch(function(){});
  });
  function scan(){document.querySelectorAll('.chl').forEach(function(el){if(!seen.has(el)){seen.add(el);observer.observe(el)}})}
  var mut=new MutationObserver(scan);mut.observe(document.body,{childList:true,subtree:true});scan();
 }).catch(function(){document.body.textContent='تعذّر بدء التشغيل. راجع الاتصال ثم أعد تحميل الصفحة.';});
})();
