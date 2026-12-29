(function(){
'use strict';
const sources={affiliate:'عمولات التسويق',sponsor:'رعاية مباشرة',subscription:'اشتراكات',adsense:'AdSense',admob:'AdMob'};
const states={paid:'محصّل',pending:'معلّق',void:'ملغى'};
const money=(n,c)=>new Intl.NumberFormat('ar-EG',{style:'currency',currency:c}).format(n/100);
window.GrintaRevenue=async function(v,db,s,dirty){
 v.innerHTML=`<section class="rev"><div class="revtop"><div><small>GRINTA · 3.1.2</small><h2>الأرباح والإعلانات</h2></div><button class="btn" id="revnew">＋ تسجيل إيراد</button></div>
 <p class="mut">سجل يدوي من تقاريرك. المبالغ المحصّلة قبل المصروفات، ولا تُحتسب الأكواد المفعلة كمدفوعات.</p>
 <nav class="revbar" aria-label="تقارير خارجية"><strong>تقارير المنصات · بدون مزامنة تلقائية</strong><a class="btn sm" target="_blank" rel="noopener noreferrer" href="https://affiliate-program.amazon.eg/home">Amazon Egypt ↗</a><a class="btn sm" target="_blank" rel="noopener noreferrer" href="https://www.google.com/adsense/">AdSense ↗</a><a class="btn sm" target="_blank" rel="noopener noreferrer" href="https://admob.google.com/">AdMob ↗</a></nav><div class="revbar"><label>الشهر <input type="month" id="revmonth"></label><label>المصدر <select id="revsource"><option value="">كل المصادر</option></select></label><button class="btn sm" id="revcsv">تصدير CSV</button></div>
 <div class="revgrid" id="revsums"></div><div id="revbreakdown" class="revgrid"></div><p role="status" id="revstatus"></p>
 <form hidden class="card" id="revform"><h3>إيراد جديد</h3><div class="revbar"><label>المصدر<select name="source"></select></label><label>مرجع العملية<input name="reference" required maxlength="80" placeholder="مرجع فريد دون بيانات عميل"></label><label>المبلغ<input name="amount" required type="number" min="0.01" max="9999999999.99" step="0.01"></label><label>العملة<select name="currency"><option>EGP</option><option>USD</option></select></label><label>التاريخ<input required type="date" name="booked"></label><label>الحالة<select name="state"><option value="pending">معلّق</option><option value="paid">محصّل</option></select></label></div><button class="btn" type="submit">حفظ الإيراد</button> <button class="btn sm" type="button" id="revclose">إلغاء</button></form>
 <div class="revgrid"><article class="card"><h3>حملات الصفحة الرئيسية</h3><p id="revcamp"></p><button class="btn sm" id="revads">إدارة العروض</button></article><article class="card"><h3>الروابط والعمولات</h3><p>استخدم روابط الشريك المعتمدة مع إفصاح واضح. عمولات أمازون تُسجّل من تقرير الشريك فقط.</p><button class="btn sm" id="revpay">الأسعار والتحويل</button></article></div>
 <article class="card"><h3>تقارير المنصات</h3>
<p>افتح التقرير الرسمي، ثم سجّل المبلغ المؤكّد بمرجع فريد. الأرقام هنا من السجل اليدوي ولا تتزامن تلقائيًا مع المنصات.</p>
<nav class="revlinks" aria-label="تقارير المنصات">
<a target="_blank" rel="noopener noreferrer" href="https://affiliate-program.amazon.eg/home/reports">أمازون مصر <bdi>grintapro-21 ↗</bdi></a>
<a target="_blank" rel="noopener noreferrer" href="https://adsense.google.com/adsense/">AdSense ↗</a>
<a target="_blank" rel="noopener noreferrer" href="https://admob.google.com/">AdMob ↗</a>
<a target="_blank" rel="noopener noreferrer" href="https://grinta-pro-player.web.app/guide.html">دليل المشاهدة ↗</a></nav></article>
<div class="card"><h3>حركة الإيرادات</h3><div id="revrows"></div></div></section>`;
 const root=v.querySelector('.rev'),q=id=>root.querySelector('#rev'+id),month=q('month'),filter=q('source'),form=q('form'),status=q('status');
 const now=new Date(),today=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
 month.value=today.slice(0,7);form.elements.booked.defaultValue=today;
 for(let k in sources)for(let sel of [filter,form.elements.source])sel.add(new Option(sources[k],k));
 const ads=s.freeAds||{},active=(ads.slides||[]).filter(x=>!x.endsAt||Date.parse(x.endsAt)>Date.now());
 q('camp').textContent=ads.enabled===false?'العروض متوقفة':active.length+' شرائح غير منتهية · الظهور حسب الاستهداف';
 for(let [id,key] of [['ads','offers'],['pay','commerce']])q(id).onclick=()=>document.querySelector('[data-t="'+key+'"]').click();
 let rows=[],seq=0,busy=false;
 function show(open){form.hidden=!open;dirty(open);if(open)form.elements.reference.focus();else form.reset()}
 q('new').onclick=()=>show(true);q('close').onclick=()=>{if(!busy)show(false)};
 function draw(){
  q('sums').replaceChildren();q('rows').replaceChildren();
  for(let c of ['EGP','USD']){
   let a=document.createElement('article');a.className='card';
   let total=t=>money(rows.filter(x=>x.currency===c&&x.state===t).reduce((n,x)=>n+Math.round(Number(x.amount)*100),0),c);
   for(let [tag,label] of [['small',c==='EGP'?'المحصّل بالجنيه':'المحصّل بالدولار'],['strong',total('paid')],['span','قيد التحصيل · '+total('pending')]]){let el=document.createElement(tag);el.textContent=label;a.append(el)}
   q('sums').append(a)
  }
  const breakdown=q('breakdown');breakdown.replaceChildren();
  for(const key of Object.keys(sources)){
    const parts=[];
    for(const c of ['EGP','USD']){
      const cents=rows.filter(r=>r.source===key&&r.currency===c&&r.state==='paid').reduce((a,r)=>a+Math.round(Number(r.amount)*100),0);
      if(cents)parts.push(money(cents,c));
    }
    if(parts.length){const a=document.createElement('article');a.className='card';a.textContent=sources[key]+' · محصّل '+parts.join(' / ');breakdown.append(a)}
  }
  if(!rows.length)q('rows').textContent='مفيش عمليات مسجلة للفترة دي.';
  for(let r of rows){
   let line=document.createElement('div');line.className='revline';
   for(let t of [r.booked,sources[r.source],r.reference,money(Math.round(r.amount*100),r.currency),states[r.state]]){let n=document.createElement('span');n.textContent=t;line.append(n)}
   if(r.state!=='void')for(let next of (r.state==='paid'?['void']:['paid','void'])){
    let btn=document.createElement('button');btn.className='btn sm';btn.textContent=next==='paid'?'تأكيد التحصيل':'إلغاء القيد';
    btn.onclick=()=>{if(!busy&&confirm(btn.textContent+' — '+r.reference+'؟'))save(()=>db.from('grinta_revenue').update({state:next}).eq('id',r.id).eq('state',r.state).select('id').single(),false)};line.append(btn)
   }q('rows').append(line)
  }
 }
 async function refresh(msg=''){
  let token=++seq;rows=[];q('breakdown').replaceChildren();q('sums').replaceChildren();q('rows').replaceChildren();q('csv').disabled=true;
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
  }catch(e){status.textContent=e?.code==='23505'?'المرجع مسجّل بالفعل لنفس المصدر.':'تعذر تأكيد الحفظ. راجع السجل قبل المحاولة مجددًا.'}
  finally{busy=false;form.querySelector('[type=submit]').disabled=false}
 }
 form.onsubmit=ev=>{ev.preventDefault();let r=Object.fromEntries(new FormData(form));r.reference=r.reference.trim();if(!r.reference){status.textContent='اكتب مرجع العملية';return}save(()=>db.from('grinta_revenue').insert(r).select('id').single(),true)};
 month.onchange=filter.onchange=()=>refresh();
 q('csv').onclick=()=>{let cell=x=>'"'+String(x).replace(/^[\s\uFEFF]*[=+@-]/,"'$&").replace(/"/g,'""')+'"';
 let csv=[['التاريخ','المصدر','المرجع','العملة','المبلغ','الحالة'],...rows.map(r=>[r.booked,sources[r.source],r.reference,r.currency,r.amount,states[r.state]])].map(r=>r.map(cell).join(',')).join('\r\n');
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));a.download='GRINTA-'+month.value+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
 await refresh()
};
})();
