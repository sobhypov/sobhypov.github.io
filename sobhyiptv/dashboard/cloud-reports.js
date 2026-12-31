/* Owner-only cloud reports. Never persist client configuration in the browser. */
window.GrintaCloudReports=async function(box,db,month,owner,clientId,scopes,currency){
 if(!db.functions?.invoke||!db.from)return;
 const run=async(action,params={})=>{
  const {data,error}=await db.functions.invoke('grinta-reports',{body:{action,...params}});
  if(error||!data)throw Error('cloud');
  return data;
 };
 let status;
 try{status=await run('status')}catch{return}
 if(!box.isConnected)return;
 const panel=document.createElement('section');
 panel.dir='rtl';
 panel.innerHTML='<h4>المزامنة السحابية · كل ساعة</h4><p role="status"></p><div data-results></div><button type="button" class="btn sm" data-setup>استيراد إعداد Google من JSON</button> <button type="button" class="btn sm" data-link>تفويض التحديث التلقائي للقراءة</button> <button type="button" class="btn sm" data-sync>تحديث الآن</button> <button type="button" class="btn sm" data-stop>إيقاف المزامنة السحابية</button>';
 box.querySelector('.revgrid').before(panel);
 const local=box.querySelector('#connectG')?.closest('section');
 let details;
 if(local){
  details=document.createElement('details');
  const summary=document.createElement('summary');
  summary.textContent='فحص مباشر اختياري لشهر آخر';
  summary.style.cursor='pointer';
  details.append(summary,...Array.from(local.childNodes));local.append(details);
 }
 const q=k=>panel.querySelector('[data-'+k+']'),note=panel.querySelector('p');
 let seq=0,busy=false;
 function buttons(){
  q('setup').hidden=status.configured;
  q('link').hidden=!status.configured;
  q('sync').hidden=q('stop').hidden=!status.connected;
  for(const b of panel.querySelectorAll('button'))b.disabled=busy;
 }
 async function display(){
  const id=++seq,period=month.value;
  if(details&&!status.connected)details.open=true;
  if(details&&status.connected&&details.dataset.linked!=='yes'){details.open=false;details.dataset.linked='yes'}
  if(details&&!status.connected)delete details.dataset.linked;
  buttons();q('results').replaceChildren();
  if(!status.connected){
   note.textContent=status.configured?'بانتظار موافقتك مرة واحدة من حساب جوجل.':'استورد ملف عميل GRINTA Revenue مرة واحدة. يُحفظ سر العميل في خزنة الخادم فقط.';
   return;
  }
  const {data,error}=await db.from('grinta_report_month').select('source,amount_usd,checked_at').eq('owner',owner).eq('period',period);
  if(id!==seq||!panel.isConnected)return;
  if(error){note.textContent='تعذّر استرجاع آخر تقرير محفوظ';return}
  const current=[new Date(),new Date(Date.UTC(new Date().getUTCFullYear(),new Date().getUTCMonth()-1,1))].some(d=>d.toISOString().slice(0,7)===period);
  note.textContent=!current?'أرشيف التقديرات لهذا الشهر':data.length<2||data.some(r=>Date.now()-Date.parse(r.checked_at)>5400000)?'التحديث متأخر أو غير مكتمل. جرّب تحديث الآن ثم أعد التفويض لو استمرت المشكلة.':'متصل · آخر تقرير محفوظ · التحديث مستمر حتى مع إغلاق اللوحة';
  for(const [key,name] of [['adsense','AdSense'],['admob','AdMob']]){
   const row=data.find(r=>r.source===key),line=document.createElement('p');
   line.textContent=name+' · '+(row?currency(row.amount_usd,'USD')+' · '+new Date(row.checked_at).toLocaleString('ar-EG'):'لا يوجد تقرير محفوظ');
   q('results').append(line);
  }
 }
 async function action(type,params){
  if(busy)return;
  busy=true;buttons();note.textContent='جارٍ التحقق…';
  try{
   await run(type,params);status=await run('status');await display();
  }catch{note.textContent='تعذّر إتمام الطلب. راجع إعداد العميل وصلاحيات قراءة الحساب.'}
  finally{busy=false;buttons()}
 }
 q('setup').onclick=()=>{
  const f=document.createElement('input');f.type='file';f.accept='.json';
  f.onchange=async()=>{
   try{
    const file=f.files[0];if(!file||file.size>16000)throw Error();
    const {web}=JSON.parse(await file.text());
    if(web.client_id!==clientId||!web.client_secret)throw Error();
    await action('setup',{clientSecret:web.client_secret});
   }catch{note.textContent='اختار ملف JSON الخاص بعميل الويب GRINTA Revenue.'}
  };f.click()
 };
 q('link').onclick=()=>{
  if(!window.google?.accounts?.oauth2){
   const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';
   script.onload=()=>note.textContent='اضغط التفويض مرة ثانية لاختيار حسابك';
   script.onerror=()=>note.textContent='تعذّر تحميل جوجل';document.head.append(script);return;
  }
  google.accounts.oauth2.initCodeClient({client_id:clientId,scope:scopes,include_granted_scopes:false,ux_mode:'popup',select_account:true,
    callback:r=>{if(r.code&&panel.isConnected)action('link',{code:r.code});else note.textContent='لم يكتمل التفويض'},
    error_callback:()=>note.textContent='تم إغلاق نافذة التفويض'}).requestCode();
 };
 q('stop').onclick=()=>{if(confirm('إيقاف التحديث وحذف تفويض الخادم؟ ستبقى التقديرات السابقة محفوظة.'))action('stop')};
 q('sync').onclick=()=>action('sync');
 month.addEventListener('change',display);
 const timer=setInterval(async()=>{
  if(!panel.isConnected){clearInterval(timer);month.removeEventListener('change',display);return}
  if(!document.hidden&&!busy&&status.connected)try{status=await run('status');await display()}catch{note.textContent='تعذّر فحص اتصال الخادم'}
 },300000);
 await display();
};
