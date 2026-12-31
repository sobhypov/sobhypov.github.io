/* Estimates never go to the cash ledger. Google access is short-lived and scoped to the signed-in session and tab. */
(function(){
'use strict';
const clientId='985287380994-qgoka85o7hj49sdr4l6eeo4ggcv6vq61.apps.googleusercontent.com';
function parseAmazon(text){
 if(typeof text!=='string'||text.length>2000000)throw Error('size');
 const lines=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/);
 function fields(line,sep){
  let row=[],value='',quote=false;
  for(let i=0;i<line.length;i++){
   let c=line[i];
   if(c==='"'){if(quote&&line[i+1]==='"'){value+='"';i++}else quote=!quote}
   else if(c===sep&&!quote){row.push(value.trim());value=''}else value+=c;
  }
  if(quote)throw Error('format');row.push(value.trim());return row;
 }
 const offset=lines.findIndex(x=>/tracking[ _-]?id/i.test(x)&&/commission|earnings|fees/i.test(x));
 if(offset<0)throw Error('format');
 const sep=lines[offset].includes('\t')?'\t':lines[offset].includes(';')?';':',';
 const headers=fields(lines[offset],sep).map(x=>x.toLowerCase().replace(/[ _-]/g,''));
 const id=headers.indexOf('trackingid'),cur=headers.indexOf('currency');
 const amount=headers.findIndex(x=>/^(total)?(commission(s)?|commissionincome|earnings|advertisingfees|fees)(\(egp\)|egp)?$/.test(x));
 if(id<0||amount<0)throw Error('format');
 let count=0,total=0;
 for(let line of lines.slice(offset+1)){
  if(!line.trim())continue;
  const r=fields(line,sep);
  if(r[id]!=='grintapro-21')continue;
  let v=r[amount]||'';
  if(r.length!==headers.length||cur>=0&&r[cur].toUpperCase()!=='EGP'||/USD|EUR|GBP|[$€£]/i.test(v))throw Error('currency');
  if(cur<0&&!/EGP/i.test(headers[amount]+v+lines.slice(0,offset).join(' ')))throw Error('currency');
  v=v.replace(/EGP/ig,'').trim();
  if(!/^-?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,4})?$/.test(v))throw Error('amount');
  total+=Math.round(Number(v.replace(/,/g,''))*10000);count++;
  if(!Number.isSafeInteger(total))throw Error('amount');
 }
 return count?total/10000:null;
}
if(typeof module==='object'){module.exports=parseAmazon;return}
// Keep the tab credential encrypted. The non-exportable wrapping key stays in IndexedDB.
let connection=null,dbPromise;
function store(key,value){
 if(!dbPromise)dbPromise=new Promise((ok,no)=>{
  const r=indexedDB.open('grinta-report-connections-v1',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('connections');
  r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);
 });
 return dbPromise.then(db=>new Promise((ok,no)=>{
  const tx=db.transaction('connections',value===undefined?'readonly':'readwrite'),table=tx.objectStore('connections');
  const req=value===undefined?table.get(key):value===null?table.delete(key):table.put(value,key);
  tx.oncomplete=()=>ok(req.result);tx.onabort=()=>no(tx.error);
 }));
}
const tabKey='grinta.report.tab.v1';
async function remember(c){
 try{
  const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const iv=crypto.getRandomValues(new Uint8Array(12)),id=crypto.randomUUID(),aad=new TextEncoder().encode(c.session);
  const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},key,new TextEncoder().encode(c.token));
  if(connection!==c)return;
  await store('key:'+id,key);
  if(connection!==c){await store('key:'+id,null);return}
  sessionStorage.setItem(tabKey,JSON.stringify({id,until:c.until,iv:Array.from(iv),data:Array.from(new Uint8Array(data))}));
 }catch(e){}
}
window.grForgetGoogle=function(){
 connection=null;
 try{const prev=JSON.parse(sessionStorage.getItem(tabKey));sessionStorage.removeItem(tabKey);if(prev)store('key:'+prev.id,null).catch(()=>{})}catch(e){}
};
async function resume(session){
 if(connection&&connection.session===session&&connection.until>Date.now())return connection;
 try{
  const prev=JSON.parse(sessionStorage.getItem(tabKey));if(!prev)return;
  if(prev.until<=Date.now()){grForgetGoogle();return}
  const key=await store('key:'+prev.id);
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(prev.iv),additionalData:new TextEncoder().encode(session)},key,new Uint8Array(prev.data));
  return {session,token:new TextDecoder().decode(data),until:prev.until};
 }catch(e){return null}
}
window.GrintaFeed=function(root,month,db){
 const box=document.createElement('article');box.className='card feed';
 box.innerHTML='<h3>تقارير المنصات</h3><p>تقديرات منفصلة عن الدفعات المحصّلة. مفيش إضافة تلقائية لدفتر الحركات.</p><div class="revgrid"><section><small>فحص Google المباشر · جلسة مؤقتة</small><h4>AdSense · الموقع</h4><output id="gsite">الجلسة المحلية غير متصلة</output><h4>AdMob · أندرويد</h4><output id="gapp">الجلسة المحلية غير متصلة</output><p id="gs" role="status"></p><button class="btn sm" id="connectG">ربط جوجل للقراءة</button> <button class="btn sm" id="refreshG" hidden>تحديث</button> <button class="btn sm" id="stopG" hidden>إنهاء الجلسة</button></section><section><small>أمازون مصر · آخر ملف محلي</small><h4>عمولة GRINTA</h4><output id="am">لم يتم اختيار تقرير</output><p>من تقرير Commissions اختر Tracking ID وCSV بالجنيه. اختر الملف غير المضغوط هنا. الملف يظل على جهازك. لمتابعة أحدث ملف في مجلد مخصص، استخدم اسمًا فيه Tracking-ID أو grintapro-21. المتابعة تلقائية للملفات الموجودة فقط ولا تنزّل التقارير من أمازون.</p><button class="btn sm" id="pickA">اختيار تقرير أمازون</button> <button class="btn sm" id="folderA" hidden>متابعة مجلد التقارير</button> <button class="btn sm" id="clearA" hidden>إلغاء المتابعة</button><p id="as" role="status"></p></section></div></article>';
 root.querySelector('#revsums').after(box);
 const q=id=>box.querySelector('#'+id);
 const currency=(n,c)=>n===null?'لا توجد بيانات للفترة':new Intl.NumberFormat('ar-EG',{style:'currency',currency:c,maximumFractionDigits:4}).format(n);
 let session='',owner='',cachedFolder=null;
 let folder=null;let token='',until=0,seq=0,handle=null,revision=0,stamp=0,selected=null;
 function disconnect(){
  grForgetGoogle();seq++;token='';until=0;q('gsite').textContent=q('gapp').textContent='الجلسة المحلية غير متصلة';
  q('refreshG').hidden=q('stopG').hidden=true;q('connectG').hidden=false;
 }
 const scopes='https://www.googleapis.com/auth/adsense.readonly https://www.googleapis.com/auth/admob.report';
 const clock=()=>new Date().toLocaleTimeString('ar-EG');
 async function sync(){
  if(!token||Date.now()>=until){disconnect();q('gs').textContent='انتهت صلاحية القراءة. أعد الاتصال.';return}
  const period=month.value,id=++seq;q('gs').textContent='جارٍ تحديث '+period;
  let completed=0;await Promise.all([['adsense','gsite'],['admob','gapp']].map(async ([src,el])=>{
   q(el).textContent='…';
   try{const n=await GrintaEstimates.estimate(src,period,token);if(seq===id){completed++;q(el).textContent='متصل · '+currency(n,'USD')}}
   catch(e){if(seq===id)q(el).textContent=({'month':'اختار شهرًا سابقًا أو الحالي','report-401':'أعد ربط الحساب','report-403':'راجع صلاحية التقارير وتفعيل الخدمة','report-429':'تم بلوغ حد الطلبات، حاول لاحقًا'})[e.message]||'تعذّر التحقق من التقرير'}
  }));
  if(id===seq)q('gs').textContent='آخر فحص '+clock()+' · نجح '+completed+' من ٢ · تحديث كل ١٥ دقيقة حتى '+new Date(until).toLocaleTimeString('ar-EG');
 }
 function connect(){
  if(!window.google?.accounts?.oauth2)return;
  const request=++seq;
  const auth=google.accounts.oauth2.initTokenClient({client_id:clientId,scope:scopes,include_granted_scopes:false,callback:r=>{
   if(!box.isConnected||seq!==request)return;
   if(!r.access_token||r.error){q('gs').textContent='لم يتم التفويض';return}
   token=r.access_token;until=Date.now()+1000*(Number(r.expires_in)-60);
   if(session){grForgetGoogle();connection={session,token,until};remember(connection)}
   q('refreshG').hidden=q('stopG').hidden=false;q('connectG').hidden=true;sync()
  },error_callback:()=>{q('gs').textContent='لم تكتمل نافذة التفويض'}});
  auth.requestAccessToken({prompt:'select_account'});
 }
 if(!clientId){q('gs').textContent='بانتظار إعداد تفويض جوجل';q('connectG').hidden=true}
 q('connectG').onclick=()=>{
  if(window.google?.accounts?.oauth2){connect();return}
  q('connectG').disabled=true;
  const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;
  script.onload=()=>{q('connectG').disabled=false;q('gs').textContent='اضغط مرة أخرى لاختيار حسابك'};
  script.onerror=()=>{q('connectG').disabled=false;q('gs').textContent='تعذّر فتح خدمة جوجل'};document.head.append(script)
 };
 q('stopG').onclick=()=>{disconnect();q('gs').textContent='انتهت جلسة القراءة المحلية'};
 q('refreshG').onclick=sync;month.addEventListener('change',()=>{if(token)sync()});
 async function read(file){
  const id=++revision;
  try{
   if(folder){
    const dir=folder;
    for await(const entry of dir.values()){
     if(id!==revision||!box.isConnected)return;
     if(entry.kind!=='file'||!/(tracking[ _-]?id|grintapro-21).*\.csv$/i.test(entry.name))continue;
     const candidate=await entry.getFile();
     if(!file||candidate.lastModified>file.lastModified)file=candidate;
    }
    if(id!==revision)return;
    if(!file){stamp=0;selected=null;q('am').textContent='بانتظار تقرير CSV';q('as').textContent='نراجع المجلد كل 30 ثانية أثناء فتح الصفحة';return}
   }else if(!file)file=await handle.getFile();
   if(id!==revision||stamp===file.lastModified&&selected===file.name)return;
   if(file.size>2000000||!/\.csv$/i.test(file.name))throw Error('format');
   const amount=parseAmazon(await file.text());if(id!==revision)return;
   q('am').textContent=amount===null?'لا توجد بيانات للفترة':currency(amount,'EGP');
   selected=file.name;stamp=file.lastModified;
   q('as').textContent='تمت قراءة التقرير · '+selected+' · '+new Date(stamp).toLocaleDateString('ar-EG')+(folder?' · أحدث ملف في المجلد':handle?' · نراقب تحديث نفس الملف أثناء فتح الصفحة':' · قراءة واحدة');
  }catch(e){if(id!==revision)return;stamp=0;selected=null;
   q('am').textContent='تعذّرت قراءة التقرير';q('as').textContent=e.message==='currency'?'تأكد إن العملة EGP مذكورة في التقرير':'اختار تقرير Tracking ID بصيغة CSV سليمة'}
 }
 function clear(){folder=null;handle=null;revision++;stamp=0;selected=null;q('as').textContent='';q('am').textContent='لم يتم اختيار تقرير';q('clearA').hidden=true}
 function forgetFolder(){cachedFolder=null;if(owner)store('folder:'+owner,null).catch(()=>{});q('folderA').textContent='متابعة مجلد التقارير'}
 q('clearA').onclick=()=>{forgetFolder();clear()};
 if(window.showDirectoryPicker){
  q('folderA').hidden=false;
  q('folderA').onclick=async()=>{
   try{
    let dir=cachedFolder;
    if(dir&&await dir.requestPermission({mode:'read'})!=='granted'){forgetFolder();q('as').textContent='اختار مجلد التقارير مرة أخرى';return}
    if(!dir)dir=await window.showDirectoryPicker({mode:'read',id:'grintaReports'});
    if(!box.isConnected)return;
    clear();folder=dir;cachedFolder=null;q('folderA').textContent='تغيير مجلد التقارير';
    if(owner)store('folder:'+owner,dir).catch(()=>{});q('clearA').hidden=false;await read();
   }catch(e){if(e.name!=='AbortError')q('as').textContent='اختار مجلد تقارير مخصص أو استخدم ملف CSV منفرد'}
  }
 }
 q('pickA').onclick=async()=>{
  if(window.showOpenFilePicker){
   try{const [h]=await window.showOpenFilePicker({multiple:false,types:[{description:'Amazon CSV',accept:{'text/csv':['.csv']}}]});forgetFolder();clear();handle=h;q('clearA').hidden=false;await read();return}
   catch(e){if(e.name==='AbortError')return}
  }
  const input=document.createElement('input');input.type='file';input.accept='.csv';input.onchange=()=>{if(input.files[0]){clear();q('clearA').hidden=false;read(input.files[0])}};input.click()
 };
 if(db&&db.auth&&db.auth.getSession){
  q('connectG').disabled=true;
  (async()=>{
    const auth=(await db.auth.getSession()).data.session;
    if(!auth||!box.isConnected)return;
    owner=auth.user.id;
    window.GrintaCloudReports?.(box,db,month,owner,clientId,scopes,currency).catch(()=>{});
    const payload=JSON.parse(atob(auth.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));
    if(payload.session_id)session=owner+'/'+payload.session_id;
    const c=session&&await resume(session);
    if(!box.isConnected)return;
    if(c&&!token&&seq===0){
      connection=c;token=c.token;until=c.until;
      q('refreshG').hidden=q('stopG').hidden=false;q('connectG').hidden=true;sync()
    }else if(!token)q('gs').textContent='اربط Google للقراءة. التنقل داخل اللوحة يحافظ على التفويض حتى انتهاء صلاحيته.';
    if(!window.showDirectoryPicker||revision)return;
    const dir=await store('folder:'+owner);
    if(!dir||revision||!box.isConnected)return;
    const allowed=await dir.queryPermission({mode:'read'});
    if(revision||!box.isConnected)return;
    q('clearA').hidden=false;
    if(allowed==='granted'){folder=dir;q('folderA').textContent='تغيير مجلد التقارير';read()}
    else{cachedFolder=dir;q('folderA').textContent='إعادة السماح بقراءة المجلد';q('as').textContent='المجلد محفوظ ويحتاج إذن المتصفح للقراءة'}
  })().catch(()=>{}).finally(()=>{q('connectG').disabled=false});
 }
 let last=Date.now();
 const timer=setInterval(()=>{
  if(!box.isConnected){clearInterval(timer);seq++;token='';clear();return}
  if(document.hidden)return;
  if(handle||folder)read();
  if(token&&(Date.now()>=until||Date.now()-last>=900000)){last=Date.now();sync()}
 },30000)
};
})();
