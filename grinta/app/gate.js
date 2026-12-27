(async()=>{
 if(window.top!==window.self)return;
 for(const tag of document.querySelectorAll('script[data-file]')){
  const s=document.createElement('script');s.src=tag.dataset.file;
  await new Promise((ok,no)=>{s.onload=ok;s.onerror=no;document.body.appendChild(s)});
 }
 document.dispatchEvent(new Event('grinta-web-ready'));
})().catch(()=>{document.body.textContent='تعذّر بدء التشغيل. راجع الاتصال ثم أعد المحاولة.'});
