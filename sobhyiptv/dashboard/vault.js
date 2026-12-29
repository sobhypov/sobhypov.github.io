(function(){
'use strict';
const bytes=s=>new TextEncoder().encode(s);
const encode=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function key(password,salt){
 const seed=await crypto.subtle.importKey('raw',bytes(password),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},seed,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function open(row,password,owner){
 const k=await key(password,decode(row.salt));
 return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(row.iv),additionalData:bytes(owner)},k,decode(row.payload)));
}
window.bankPanel=function(v,db,valid,dirty){
 const panel=document.createElement('section');
 panel.className='card commerce';
 panel.innerHTML='<h3>خزنة التحويل البنكي</h3><p>خاصة بحسابك. لا تُنشر مع الأسعار. أرسل تعليمات الاستلام للعميل بنفسك عند الطلب. لا تحفظ رمز البطاقة أو رقمها أو كلمة سر البنك.</p><p>احتفظ بعبارة فتح الخزنة في مكان آمن. لا يمكن استعادتها. تُغلق بعد دقيقتين من الخمول أو عند إخفاء الصفحة.</p><label>عبارة مستقلة من ١٢ حرفًا على الأقل<input type="password" autocomplete="new-password" maxlength="256"></label><button class="btn" disabled>فتح الخزنة</button><div hidden></div><p role="status"></p>';
 v.append(panel);
 const pass=panel.querySelector('input'),unlock=panel.querySelector('button'),box=panel.querySelector('div'),status=panel.querySelector('[role]');
 const say=s=>status.textContent=s;
 let fields={},row,owner,timer,seq=0,busy=false;
 function lock(){seq++;clearTimeout(timer);pass.value='';pass.disabled=false;box.replaceChildren();fields={};box.hidden=true;unlock.hidden=false;dirty(false);say('الخزنة مقفولة')}
 function reset(){clearTimeout(timer);timer=setTimeout(lock,120000)}
 const observer=new MutationObserver(()=>{if(!panel.isConnected){observer.disconnect();document.removeEventListener('visibilitychange',hide);clearTimeout(timer);seq++;pass.value='';box.replaceChildren();fields={}}});
 observer.observe(document.body,{childList:true,subtree:true});
 function hide(){if(document.hidden&&panel.isConnected&&pass.value)lock()}
 document.addEventListener('visibilitychange',hide);
 panel.oninput=ev=>{ev.stopPropagation();dirty(true);reset()};
 async function read(){
  const {data,error}=await db.from('grinta_bank_vault').select('iv,salt,payload,revision').eq('owner',owner).maybeSingle();
  if(error)throw error;return data;
 }
 async function init(){
  unlock.disabled=true;
  if(!db||!window.isSecureContext||!crypto.subtle)return say('الحفظ يحتاج اتصالًا آمنًا وحساب إدارة');
  try{owner=(await db.auth.getUser()).data.user.id;row=await read();unlock.disabled=false;unlock.textContent=row?'فتح الخزنة':'إنشاء خزنة';say(row?'بيانات مشفّرة محفوظة':'لا توجد بيانات محفوظة لهذا الحساب')}
  catch(e){say('تعذّر التحقق من الخزنة. راجع ترقية قاعدة البيانات وصلاحياتك.')}
 }
 unlock.onclick=async()=>{
  if(pass.value.length<12)return say('اكتب عبارة من ١٢ حرفًا على الأقل');
  const id=++seq;unlock.disabled=pass.disabled=true;
  try{
   const obj=row?JSON.parse(await open(row,pass.value,owner)):{};
   if(id!==seq)return;
   box.hidden=false;unlock.hidden=true;reset();dirty(true);
   const grid=document.createElement('fieldset');box.append(grid);
   for(const [k,label] of Object.entries({name:'اسم المستفيد',bank:'البنك',iban:'IBAN',swift:'SWIFT / BIC',currency:'عملة الحساب'})){
    let l=document.createElement('label'),n=fields[k]=document.createElement('input');n.autocomplete='off';n.maxLength=120;n.dir='auto';n.value=obj[k]||'';l.append(label,n);grid.append(l);
   }
   if(!row){const l=document.createElement('label'),n=fields.confirm=document.createElement('input');n.type='password';n.autocomplete='new-password';l.append('أعد كتابة عبارة الخزنة',n);grid.append(l)}
   const save=document.createElement('button'),close=document.createElement('button');
   save.className='btn pri';save.textContent='حفظ البنك والتحقق';close.className='btn';close.textContent='قفل ومسح الحقول';close.onclick=lock;box.append(save,close);
   if(row){
    const backup=document.createElement('button');backup.className='btn sm';backup.textContent='تصدير نسخة خزنة مشفّرة';
    backup.onclick=()=>{
     const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'GRINTA-vault-1',owner,...row})],{type:'application/json'}));
     a.download='grinta-vault.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
    };box.append(backup)
   }
   say('راجع بيانات الاستلام لدى البنك قبل مشاركتها');
   save.onclick=async()=>{
    if(busy)return;
    if(fields.confirm&&fields.confirm.value!==pass.value)return say('العبارتان غير متطابقتين');
    let data={};for(let k of ['name','bank','iban','swift','currency'])data[k]=fields[k].value.trim();
    for(let k of ['iban','swift','currency'])data[k]=data[k].replace(/\s/g,'').toUpperCase();
    if(!valid(data.iban)||!data.bank||!data.name||!/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(data.swift)||!/^[A-Z]{3}$/.test(data.currency))return say('راجع اسم المستفيد والبنك وIBAN وSWIFT والعملة');
    const raw=JSON.stringify(data),salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
    busy=save.disabled=grid.disabled=true;say('جارٍ التشفير والتحقق…');
    try{
     const k=await key(pass.value,salt),payload=encode(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:bytes(owner)},k,bytes(raw)));
     if(id!==seq)return;
     const record={iv:encode(iv),salt:encode(salt),payload,revision:(row?.revision||0)+1},table=db.from('grinta_bank_vault');
     const result=await (row?table.update(record).eq('owner',owner).eq('revision',row.revision):table.insert({...record,owner})).select('revision').single();
     if(result.error)throw result.error;
     const check=await read();
     if(check.payload!==payload||await open(check,pass.value,owner)!==raw)throw Error();
     if(id!==seq)return;
     row=check;lock();unlock.textContent='فتح الخزنة';say('تم الحفظ وقراءة النسخة المشفّرة والتحقق من تطابقها');
    }catch(e){if(id===seq)say('لم يتأكد الحفظ. قد تكون النسخة تغيّرت. أعد تحميل الصفحة للتحقق قبل المحاولة.')}
    finally{busy=save.disabled=grid.disabled=false}
   };
  }catch(e){if(id===seq){pass.disabled=false;say('تعذّر الفتح. راجع عبارة الخزنة')}}
  finally{unlock.disabled=false}
 };
 init();
};
})();