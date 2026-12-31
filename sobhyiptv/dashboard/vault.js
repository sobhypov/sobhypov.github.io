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
 function validIban(x){
   if(!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(x)||x.startsWith('EG')&&!/^EG[0-9]{27}$/.test(x))return false;
   var digits=(x.slice(4)+x.slice(0,4)).replace(/[A-Z]/g,function(c){return String(c.charCodeAt(0)-55)});
   var r=0;for(var i=0;i<digits.length;i++)r=(r*10+Number(digits[i]))%97;return r===1
 }

window.bankPanel=function(v,db,dirty){
 const valid=validIban;
 const panel=document.createElement('section');
 panel.className='card commerce vault';
 panel.innerHTML='<h3>خزنة التحويل البنكي</h3><p>خاصة بحسابك. لاستلام أرباح Google وأمازون، أضف حساب الاستلام داخل كل منصة من روابط مركز الأرباح. حفظ البيانات هنا لا يغيّر وجهة الدفع. لا تُنشر مع الأسعار. أرسل تعليمات الاستلام للعميل بنفسك عند الطلب. لا تحفظ رمز البطاقة أو رقمها أو كلمة سر البنك.</p><p>احتفظ بعبارة فتح الخزنة في مكان آمن. لا يمكن استعادتها. تُغلق بعد دقيقتين من الخمول أو عند إخفاء الصفحة.</p><label>عبارة مستقلة من ١٢ حرفًا على الأقل<input type="password" autocomplete="new-password" maxlength="256"></label><button class="btn" disabled>فتح الخزنة</button><div hidden></div><p role="status"></p>';
 v.append(panel);
 const pass=panel.querySelector('input'),unlock=panel.querySelector('button'),box=panel.querySelector('div'),status=panel.querySelector('[role]');
 const say=s=>status.textContent=s;
 let fields={},row,owner,timer,seq=0,busy=false;
 function lock(){seq++;clearTimeout(timer);pass.value='';pass.disabled=false;box.replaceChildren();fields={};box.hidden=true;unlock.hidden=false;dirty(false);say(row?'الخزنة مقفولة · نسخة محفوظة رقم '+row.revision:'الخزنة مقفولة')}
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
  unlock.disabled=true;pass.disabled=true;
  if(!db||!window.isSecureContext||!crypto.subtle)return say('الحفظ يحتاج اتصالًا آمنًا وحساب إدارة');
  try{owner=(await db.auth.getUser()).data.user.id;row=await read();pass.disabled=unlock.disabled=false;unlock.textContent=row?'فتح الخزنة':'إنشاء خزنة';say(row?'بيانات مشفّرة محفوظة':'لا توجد بيانات محفوظة لهذا الحساب')}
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
    let l=document.createElement('label'),n=fields[k]=document.createElement('input');n.autocomplete='off';n.maxLength=120;n.dir='auto';n.value=obj[k]||'';
    if(k==='iban'){n.type='password';n.dir='ltr';n.autocomplete='off';n.spellcheck=false;
     const reveal=document.createElement('button');reveal.type='button';reveal.className='btn sm';reveal.textContent='عرض مؤقت';
     reveal.onclick=()=>{n.type='text';setTimeout(()=>n.type='password',10000)};l.append(reveal)}l.append(label,n);grid.append(l);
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
    if(!confirm('حفظ بيانات الاستقبال للحساب المنتهي بـ '+data.iban.slice(-4)+' بعملة '+data.currency+'؟'))return;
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
     if(id!==seq){if(panel.isConnected)await init();return;}
     row=check;lock();unlock.textContent='فتح الخزنة';say('تم الحفظ وقراءة النسخة المشفّرة والتحقق من تطابقها');
    }catch(e){if(id===seq)say('لم يتأكد الحفظ. قد تكون النسخة تغيّرت. أعد تحميل الصفحة للتحقق قبل المحاولة.')}
    finally{busy=save.disabled=grid.disabled=false}
   };
  }catch(e){if(id===seq){pass.disabled=false;say('تعذّر الفتح. راجع عبارة الخزنة')}}
  finally{unlock.disabled=false}
 };
 if(!db){say('معاينة فقط · الخزنة تحتاج حساب المالك');return}
 pass.disabled=true;panel.hidden=true;
 grVerify(db,v,true,()=>{panel.hidden=false;init()});
};
})();
// Never put enrollment secrets or verification codes in storage or logs.
window.grVerify=async function(db,host,enroll,done){
 const api=db.auth.mfa;
 const check=async p=>{const r=await p;if(r.error)throw Error();return r.data};
 const el=(type,text)=>{const e=document.createElement(type);e.textContent=text||'';return e};
 const card=el('section');card.className='card verify';host.prepend(card);
 const info=el('p','جارٍ فحص حماية الحساب…');card.append(info);
 let busy=false;
 async function begin(){
  try{
   const state=await check(api.getAuthenticatorAssuranceLevel());
   if(state.currentLevel==='aal2'||(!enroll&&state.nextLevel==='aal1')){card.remove();return done()}
   const factors=await check(api.listFactors());
   let factor=factors.totp.find(x=>x.status==='verified');
   const action=el('button','ربط تطبيق المصادقة');action.className='btn pri';
   const code=el('input');code.inputMode='numeric';code.maxLength=6;code.autocomplete='one-time-code';code.dir='ltr';code.placeholder='000000';code.setAttribute('aria-label','رمز التحقق');
   const status=el('p');status.role='status';
   const verify=el('button','تحقق ومتابعة');verify.className='btn pri';
   const exit=el('button','تسجيل الخروج');exit.className='btn';exit.onclick=async()=>{await db.auth.signOut({scope:'local'});location.reload()};
   function prompt(){
    info.textContent='اكتب الرمز المكوّن من ٦ أرقام من تطبيق المصادقة.';
    card.append(code,verify,status);code.focus();
   }
   if(factor)prompt();
   else if(enroll){
    info.textContent='لحماية بيانات التحويل، اربط حسابك بتطبيق مصادقة. هتحتاجه عند الدخول بعد كده. احتفظ بنسخة استرداد آمنة داخل تطبيق المصادقة.';
    card.append(action,status);
    action.onclick=async()=>{
     action.disabled=true;
     try{
      const r=await check(api.enroll({factorType:'totp',friendlyName:'GRINTA '+Date.now()}));
      factor={id:r.id};const image=el('img');image.alt='امسح الرمز بتطبيق المصادقة على هاتفك ولا تشاركه';image.width=208;
      const uri=new URL(r.totp.uri);
      if(uri.protocol!=='otpauth:'||uri.hostname!=='totp'||!uri.searchParams.get('secret'))throw Error();
      const qr=qrcode(0,'M');qr.addData(uri.href);qr.make();
      image.src=qr.createDataURL(8,32);
      image.style.cssText='display:block;width:min(100%,320px);height:auto;image-rendering:pixelated;background:white;margin:12px auto';
      image.draggable=false;
      image.alt='افتح Google Authenticator أو Microsoft Authenticator واختر إضافة حساب ثم مسح رمز QR. كاميرا الهاتف العادية قد تعرض نصًا. لا تشارك الرمز.';
      action.replaceWith(el('p',image.alt),image);prompt();
     }catch{status.textContent='تعذّر بدء الربط. حاول مرة أخرى.';action.disabled=false}
    };
   }else throw Error();
   if(!enroll)card.append(exit);
   verify.onclick=async()=>{
    if(busy||!factor)return;
    const value=code.value.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632);
    if(!/^\d{6}$/.test(value)){status.textContent='أدخل ستة أرقام';return}
    busy=verify.disabled=true;code.value='';
    try{
     await check(api.challengeAndVerify({factorId:factor.id,code:value}));
     if((await check(api.getAuthenticatorAssuranceLevel())).currentLevel!=='aal2')throw Error();
     if(!card.isConnected)return;card.replaceChildren();card.remove();done()
    }catch{status.textContent='لم يكتمل التحقق. استخدم رمزًا جديدًا.'}
    finally{busy=verify.disabled=false}
   };
  }catch{info.textContent='تعذّر التحقق من حماية الحساب. أعد تحميل الصفحة.'}
 }
 await begin();
};