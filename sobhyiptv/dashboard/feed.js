/* Estimates never go to the cash ledger. Credentials last only for the current view. */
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
window.GrintaFeed=function(root,month){
 const box=document.createElement('article');box.className='card feed';
 box.innerHTML='<h3>تقارير المنصات</h3><p>تقديرات منفصلة عن الدفعات المحصّلة. مفيش إضافة تلقائية لدفتر الحركات.</p><div class="revgrid"><section><small>Google · الشهر المختار</small><h4>AdSense · الموقع</h4><output id="gsite">غير متصل</output><h4>AdMob · أندرويد</h4><output id="gapp">غير متصل</output><p id="gs" role="status"></p><button class="btn sm" id="connectG">ربط جوجل للقراءة</button> <button class="btn sm" id="refreshG" hidden>تحديث</button> <button class="btn sm" id="stopG" hidden>إنهاء الجلسة</button></section><section><small>أمازون مصر · فترة الملف فقط</small><h4>عمولة GRINTA</h4><output id="am">لم يتم اختيار تقرير</output><p>من تقرير Commissions اختر Tracking ID وCSV بالجنيه. اختر الملف غير المضغوط هنا. الملف يظل على جهازك. لمتابعة أحدث ملف في مجلد مخصص، استخدم اسمًا فيه Tracking-ID أو grintapro-21. يتم عرض أحدث تقرير فقط دون جمع النسخ المكررة.</p><button class="btn sm" id="pickA">اختيار تقرير أمازون</button> <button class="btn sm" id="folderA" hidden>متابعة مجلد التقارير</button> <button class="btn sm" id="clearA" hidden>إلغاء المتابعة</button><p id="as" role="status"></p></section></div></article>';
 root.querySelector('#revsums').after(box);
 const q=id=>box.querySelector('#'+id);
 const currency=(n,c)=>n===null?'لا توجد بيانات للفترة':new Intl.NumberFormat('ar-EG',{style:'currency',currency:c,maximumFractionDigits:4}).format(n);
 let folder=null;let token='',until=0,seq=0,handle=null,revision=0,stamp=0,selected=null;
 function disconnect(){
  seq++;token='';until=0;q('gsite').textContent=q('gapp').textContent='غير متصل';
  q('refreshG').hidden=q('stopG').hidden=true;q('connectG').hidden=false;
 }
 const scopes='https://www.googleapis.com/auth/adsense.readonly https://www.googleapis.com/auth/admob.report';
 const clock=()=>new Date().toLocaleTimeString('ar-EG');
 async function sync(){
  if(!token||Date.now()>=until){disconnect();q('gs').textContent='انتهت صلاحية القراءة. أعد الاتصال.';return}
  const period=month.value,id=++seq;q('gs').textContent='جارٍ تحديث '+period;
  await Promise.all([['adsense','gsite'],['admob','gapp']].map(async ([src,el])=>{
   q(el).textContent='…';
   try{const n=await GrintaEstimates.estimate(src,period,token);if(seq===id)q(el).textContent=currency(n,'USD')}
   catch(e){if(seq===id)q(el).textContent=({'month':'اختار شهرًا سابقًا أو الحالي','report-401':'أعد ربط الحساب','report-403':'راجع صلاحية التقارير وتفعيل الخدمة','report-429':'تم بلوغ حد الطلبات، حاول لاحقًا'})[e.message]||'تعذّر التحقق من التقرير'}
  }));
  if(id===seq)q('gs').textContent='آخر فحص '+clock()+' · يتكرر كل 15 دقيقة أثناء الجلسة';
 }
 function connect(){
  if(!window.google?.accounts?.oauth2)return;
  const request=++seq;
  const auth=google.accounts.oauth2.initTokenClient({client_id:clientId,scope:scopes,include_granted_scopes:false,callback:r=>{
   if(!box.isConnected||seq!==request)return;
   if(!r.access_token||r.error){q('gs').textContent='لم يتم التفويض';return}
   token=r.access_token;until=Date.now()+1000*(Number(r.expires_in)-60);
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
   q('am').textContent=currency(amount,'EGP');
   selected=file.name;stamp=file.lastModified;
   q('as').textContent=selected+' · '+new Date(stamp).toLocaleDateString('ar-EG')+(folder?' · أحدث ملف في المجلد':handle?' · نراقب تحديث نفس الملف أثناء فتح الصفحة':' · قراءة واحدة');
  }catch(e){if(id!==revision)return;stamp=0;selected=null;
   q('am').textContent='تعذّرت قراءة التقرير';q('as').textContent=e.message==='currency'?'تأكد إن العملة EGP مذكورة في التقرير':'اختار تقرير Tracking ID بصيغة CSV سليمة'}
 }
 function clear(){folder=null;handle=null;revision++;stamp=0;selected=null;q('as').textContent='';q('am').textContent='لم يتم اختيار تقرير';q('clearA').hidden=true}
 q('clearA').onclick=clear;
 if(window.showDirectoryPicker){
  q('folderA').hidden=false;
  q('folderA').onclick=async()=>{
   try{
    const dir=await window.showDirectoryPicker({mode:'read',id:'grintaReports'});
    if(!box.isConnected)return;
    clear();folder=dir;q('clearA').hidden=false;await read();
   }catch(e){if(e.name!=='AbortError')q('as').textContent='اختار مجلد تقارير مخصص أو استخدم ملف CSV منفرد'}
  }
 }
 q('pickA').onclick=async()=>{
  if(window.showOpenFilePicker){
   try{const [h]=await window.showOpenFilePicker({multiple:false,types:[{description:'Amazon CSV',accept:{'text/csv':['.csv']}}]});clear();handle=h;q('clearA').hidden=false;await read();return}
   catch(e){if(e.name==='AbortError')return}
  }
  const input=document.createElement('input');input.type='file';input.accept='.csv';input.onchange=()=>{if(input.files[0]){clear();q('clearA').hidden=false;read(input.files[0])}};input.click()
 };
 let last=Date.now();
 const timer=setInterval(()=>{
  if(!box.isConnected){clearInterval(timer);disconnect();clear();return}
  if(document.hidden)return;
  if(handle||folder)read();
  if(token&&(Date.now()>=until||Date.now()-last>=900000)){last=Date.now();sync()}
 },30000)
};
})();
