(function(){
'use strict';
const sources={expense:'مصروفات',affiliate:'عمولات التسويق',sponsor:'رعاية مباشرة',subscription:'اشتراكات',adsense:'AdSense',admob:'AdMob'};
const states={paid:'محصّل',pending:'معلّق',void:'ملغى'};
const money=(n,c)=>new Intl.NumberFormat('ar-EG',{style:'currency',currency:c}).format(n/100);
window.GrintaRevenue=async function(v,db,s,dirty,devices){
 v.innerHTML=`<section class="rev"><div class="revtop"><div><small>GRINTA</small><h2>الأرباح والمصروفات</h2></div><button class="btn" id="revnew">＋ تسجيل حركة</button></div>
 <p class="mut">سجل يدوي من تقاريرك. المبالغ المحصّلة قبل المصروفات، ولا تُحتسب الأكواد المفعلة كمدفوعات.</p>
 <div class="revbar"><label>الشهر <input type="month" id="revmonth"></label><label>المصدر <select id="revsource"><option value="">كل المصادر</option></select></label><button class="btn sm" id="revcsv">تصدير CSV</button></div>
 <div class="revgrid" id="revsums"></div><p role="status" id="revstatus"></p>
 <form hidden class="card" id="revform"><h3>حركة جديدة</h3><div class="revbar"><label>المصدر<select name="source"></select></label><label>مرجع العملية<input name="reference" required maxlength="80" placeholder="مرجع فريد دون بيانات عميل"></label><label>المبلغ<input name="amount" required type="number" min="0.01" max="9999999999.99" step="0.01"></label><label>العملة<select name="currency"><option>EGP</option><option>USD</option></select></label><label>التاريخ<input required type="date" name="booked"></label><label>كود إحالة أو كوبون<input name="promo" maxlength="32"></label><label hidden>جهاز التأكيد<select name="recipient"></select></label><label hidden>اسم الباقة<input name="plan_name" maxlength="60"></label><label>الحالة<select name="state"><option value="pending">معلّق</option></select></label></div><button class="btn" type="submit">حفظ الحركة</button> <button class="btn sm" type="button" id="revclose">إلغاء</button></form>
 <div class="revgrid"><article class="card"><h3>حملات الصفحة الرئيسية</h3><p id="revcamp"></p><button class="btn sm" id="revads">إدارة العروض</button></article><article class="card"><h3>الروابط والعمولات</h3><p>استخدم روابط الشريك المعتمدة مع إفصاح واضح. عمولات أمازون تُسجّل من تقرير الشريك فقط.</p><button class="btn sm" id="revpay">الأسعار والتحويل</button></article></div>
 <article class="card"><h3>تقارير المنصات</h3>
<p>افتح التقرير الرسمي، ثم سجّل المبلغ المؤكّد بمرجع فريد. الأرقام هنا من السجل اليدوي ولا تتزامن تلقائيًا مع المنصات.</p>
<nav class="revlinks" aria-label="تقارير المنصات">
<a target="_blank" rel="noopener noreferrer" href="https://affiliate-program.amazon.eg/home/reports">أمازون مصر <bdi>grintapro-21 ↗</bdi></a>
<a target="_blank" rel="noopener noreferrer" href="https://adsense.google.com/adsense/">AdSense ↗</a>
<a target="_blank" rel="noopener noreferrer" href="https://admob.google.com/">AdMob ↗</a>
<a target="_blank" rel="noopener noreferrer" href="https://grinta-pro-player.web.app/guide.html">دليل المشاهدة ↗</a></nav></article>
<div class="card"><h3>دفتر الحركات</h3><div id="revrows"></div></div></section>`;
 const root=v.querySelector('.rev'),q=id=>root.querySelector('#rev'+id),month=q('month'),filter=q('source'),form=q('form'),status=q('status');
 const now=new Date(),today=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
 month.value=today.slice(0,7);form.elements.booked.defaultValue=today;
 for(let k in sources)for(let sel of [filter,form.elements.source])sel.add(new Option(sources[k],k));
 const f=form.elements;
 f.recipient.add(new Option('اختر الجهاز بالرقم',''));for(let d of devices)f.recipient.add(new Option(d.label,d.id));
 function toggle(){for(let n of [f.recipient,f.plan_name]){n.required=f.source.value==='subscription';n.parentElement.hidden=n.disabled=!n.required}}
 f.source.onchange=toggle;toggle();
 const ads=s.freeAds||{},active=(ads.slides||[]).filter(x=>!x.endsAt||Date.parse(x.endsAt)>Date.now());
 q('camp').textContent=ads.enabled===false?'العروض متوقفة':active.length+' شرائح غير منتهية · الظهور حسب الاستهداف';
 for(let [id,key] of [['ads','offers'],['pay','commerce']])q(id).onclick=()=>document.querySelector('[data-t="'+key+'"]').click();
 let rows=[],seq=0,busy=false;
 function show(open){form.hidden=!open;dirty(open);if(open){toggle();form.elements.reference.focus()}else form.reset()}
 q('new').onclick=()=>show(true);q('close').onclick=()=>{if(!busy)show(false)};
 function draw(){
  q('sums').replaceChildren();q('rows').replaceChildren();
  for(let c of ['EGP','USD']){
   let a=document.createElement('article');a.className='card';
   let sum=(state,expense)=>rows.filter(x=>x.currency===c&&x.state===state&&(x.source==='expense')===expense).reduce((n,x)=>n+Math.round(Number(x.amount)*100),0);
   let income=sum('paid',false),cost=sum('paid',true);
   for(let [tag,label] of [['small','الصافي · '+c],['strong',money(income-cost,c)],['span','إيرادات · '+money(income,c)],['span','مصروفات · '+money(cost,c)],['span','مستحق · '+money(sum('pending',false),c)],['span','مصروف معلّق · '+money(sum('pending',true),c)]]){let el=document.createElement(tag);el.textContent=label;a.append(el)}
   q('sums').append(a)
  }
  if(!rows.length)q('rows').textContent='مفيش عمليات مسجلة للفترة دي.';
  for(let r of rows){
   let line=document.createElement('div');line.className='revline';
   for(let t of [r.booked,sources[r.source],r.reference,money(Math.round(r.amount*100),r.currency),(r.source==='expense'&&r.state==='paid'?'مدفوع':states[r.state])+(r.promo?' · '+r.promo:'')+(r.plan_name?' · '+r.plan_name+' · '+(devices.find(d=>d.id===r.recipient)?.label||'جهاز غير متاح')+(r.receipt_id?' · إشعار #'+r.receipt_id:'')+(r.issued_license?' · صدر الكود':''):'')]){let n=document.createElement('span');n.textContent=t;line.append(n)}
   if(r.state!=='void')for(let next of (r.state==='paid'?['void']:['paid','void'])){
    let btn=document.createElement('button');btn.className='btn sm';btn.textContent=next==='paid'?(r.source==='expense'?'تأكيد الصرف':'تأكيد التحصيل'):'إلغاء القيد';
    btn.onclick=()=>{if(!busy&&confirm(btn.textContent+' · '+r.reference+' · '+r.amount+' '+r.currency+(r.plan_name?' · '+r.plan_name+' · '+(devices.find(d=>d.id===r.recipient)?.label||'غير متاح')+'\nعند تأكيد المبلغ أو إلغاء التحصيل يُرسل إشعار للجهاز فقط. راجع كشف البنك أولًا.':'')+'؟'))save(()=>db.from('grinta_revenue').update({state:next}).eq('id',r.id).eq('state',r.state).select('id').single(),false)};line.append(btn)
   }q('rows').append(line)
  }
 }
 async function refresh(msg=''){
  let token=++seq;rows=[];q('sums').replaceChildren();q('rows').replaceChildren();q('csv').disabled=true;
  if(!db||!month.value){status.textContent=db?'اختار الشهر':'المعاينة بدون اتصال بسجل الإيرادات';return}
  let start=month.value+'-01',end=new Date(start+'T00:00:00Z');end.setUTCMonth(end.getUTCMonth()+1);status.textContent='تحميل السجل…';
  try{let all=[];for(let offset=0;;offset+=500){
   let query=db.from('grinta_revenue').select('*').gte('booked',start).lt('booked',end.toISOString().slice(0,10)).order('booked',{ascending:false}).order('id');
   if(filter.value)query=query.eq('source',filter.value);
   let {data,error}=await query.range(offset,offset+499);if(token!==seq||!root.isConnected)return;if(error)throw error;
   all.push(...data);if(data.length<500)break;
  } rows=all;draw();q('csv').disabled=!rows.length;status.textContent=msg}
  catch(e){if(token===seq)status.textContent=msg+' تعذر تحميل السجل. راجع الاتصال والصلاحيات.'}
 }
 async function save(run,close){
  if(!db||busy)return;busy=true;form.querySelector('[type=submit]').disabled=true;
  try{let {data,error}=await run();if(error||!data?.id)throw error||Error();
   if(close){month.value=form.elements.booked.value.slice(0,7);filter.value='';show(false)}
   await refresh('تم تأكيد الحفظ من الخادم.')
  }catch(e){status.textContent=e?.code==='23505'?'المرجع مسجّل بالفعل لنفس المصدر.':e?.code==='P0001'?'راجع صلاحية الكود وارتباط الجهاز بالاشتراك.':'تعذر تأكيد الحفظ. راجع السجل قبل المحاولة مجددًا.'}
  finally{busy=false;form.querySelector('[type=submit]').disabled=false}
 }
 form.onsubmit=ev=>{ev.preventDefault();let r=Object.fromEntries(new FormData(form));r.promo=r.promo.trim().toUpperCase()||null;r.reference=r.reference.trim();if(r.source==='subscription')r.reference=r.reference.toUpperCase();if(!r.reference){status.textContent='اكتب مرجع العملية';return}save(()=>db.from('grinta_revenue').insert(r).select('id').single(),true)};
 month.onchange=filter.onchange=()=>refresh();
 q('csv').onclick=()=>{let cell=x=>'"'+String(x).replace(/^[\s\uFEFF]*[=+@-]/,"'$&").replace(/"/g,'""')+'"';
 let csv=[['التاريخ','المصدر','المرجع','العملة','المبلغ','الحالة'],...rows.map(r=>[r.booked,sources[r.source],r.reference,r.currency,r.amount,states[r.state]])].map(r=>r.map(cell).join(',')).join('\r\n');
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));a.download='GRINTA-'+month.value+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
 await refresh()
};
})();
