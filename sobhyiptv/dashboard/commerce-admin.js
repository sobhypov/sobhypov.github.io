(function(){
'use strict';
function e(t,text){var n=document.createElement(t);if(text!=null)n.textContent=text;return n}
window.GrintaCommerceAdmin=function(v,sp,save,db,dirty){
 var old=sp.commerce||{},sec=e('section');sec.className='card commerce';sec.dir='rtl';
 sec.append(e('h3','التسعير الدولي وطرق الدفع'),e('p','حدّد سعر كل باقة. العميل يشوف عملة واحدة حسب بلد الاتصال.'));

 var group;function section(title,desc){group=e('fieldset');group.append(e('legend',title),e('small',desc));sec.append(group)}
 section('أسعار الباقات','لو تركت سعر الدولار فارغًا، يظهر خارج مصر «تواصل لمعرفة السعر».');
 function field(label,value,type){var l=e('label',label),n=e('input');n.type=type||'text';if(type==='checkbox')n.checked=!!value;else n.value=value||'';l.append(n);group.append(l);return n}
 var usd={},egp={},base=sp.plans||[];
 group.classList.add('price-table');
 ['الباقة','مصر · EGP','خارج مصر · USD'].forEach(function(title){group.append(e('b',title))});
 GrintaPlans.types.forEach(function(pair){
 var k=pair[0],p=base.find(function(x){return x.type===k})||{};
 var title=e('strong',pair[1]);if(!p.enabled)title.append(e('small',' غير مفعلة'));group.append(title);
 function price(label,value){var n=e('input');n.type='number';n.dir='ltr';n.setAttribute('aria-label',label+' · '+pair[1]);n.min='0.01';n.step='0.01';n.placeholder='—';n.inputMode='decimal';n.value=value==null?'':value;group.append(n);return n}
 egp[k]=price('سعر الجنيه',p.price);usd[k]=price('سعر الدولار',(old.usd||{})[k]);
 });

 section('إعلانات Google','AdSense للويب بعد القبول وإعداد الموافقة، وAdMob لتطبيق أندرويد المعتمد. السلايد شو له اختيار مستقل في إعدادات العروض.');
 var ad=old.ads||{},ads=field('تفعيل AdSense على الويب بعد الموافقة',ad.enabled,'checkbox'),publisher=field('Publisher ID · ca-pub-…',ad.publisher||'ca-pub-8107419609769991'),slot=field('Ad slot ID',ad.slot);
 var mobile=field('تفعيل AdMob على أندرويد',ad.android!==false,'checkbox');
 var audience=e('select'),label=e('label','مين يشوف إعلانات Google؟');
 [['free','Free فقط'],['paid','Pro فقط'],['all','Free وPro']].forEach(function(x){var o=e('option',x[1]);o.value=x[0];audience.append(o)});
 audience.value=ad.audience||'free';label.append(audience);group.append(label);
 sec.append(e('h3','حملات سوق جرينتا'),e('p','يتم إبراز حملة متاحة كل ١٥ ثانية تلقائيًا من بين ٨ عروض. تعديل حملة لا يوقف باقي الحملات. التوقيت حسب جهازك. اترك التاريخ فارغًا لعرض مستمر. أمازون مصر للويب فقط. اختر الويب وأضف رابطًا مباشرًا بمعرّف grintapro-21.'));
 var links=JSON.parse(JSON.stringify(old.links||[])),linkBox=e('div');sec.append(linkBox);
 var devices={all:'كل المنصات',android:'أندرويد',ios:'iOS',web:'الويب',free:'سامسونج Free',pro:'سامسونج Pro',lg:'LG'};
 function changed(){sec.dispatchEvent(new Event('input',{bubbles:true}))}
 sec.append(e('p','احفظ الحملات لتفعيل تتبع QR للعروض القديمة. يُحسب فتح الرابط من الموبايل مرة في الجلسة لكل عرض، بدون احتساب نقرة إعلانية.'));
 function trackedLinks(){
   links.forEach(function(x){
     if(!x.qrId&&!x.measureId&&x.platform==='web')x.measureId=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
     if(!x.qrId && ['all','free','pro','lg'].includes(x.platform||'all'))
       x.qrId=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
   });
   return JSON.parse(JSON.stringify(links));
 }
 function row(x){
   var r=e('fieldset');r.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:12px;margin-block:12px';
   if(x.qrId&&db){
     var count=e('legend','جارٍ تحميل فتحات QR…');r.append(count);
     db.from('market_qr_counts').select('opens').eq('campaign',x.qrId).maybeSingle().then(function(result){
       count.textContent=result.error?'تعذر تحميل إحصاء QR':'مرات فتح QR من التلفزيون · '+(result.data?result.data.opens:0);
     });
   }
   function input(label,key,type){
     var l=e('label',label),n=e(type==='select'?'select':'input');l.append(n);r.append(l);
     if(type==='select')Object.keys(devices).forEach(function(k){var o=e('option',devices[k]);o.value=k;n.append(o)});
     else n.type=type;
     if(type==='checkbox')n.checked=x[key]!==false;
     else if(type==='datetime-local'){
       var d=new Date(x[key]);if(x[key]&&isFinite(d))n.value=new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
     }else n.value=x[key]||(type==='select'?'all':'');
     n.oninput=function(){
       if(key==='url'&&x.url!==n.value.trim()){delete x.qrId;delete x.measureId;}
       if(type==='datetime-local'){if(n.value)x[key]=new Date(n.value).toISOString();else delete x[key]}
       else x[key]=type==='checkbox'?n.checked:n.value.trim();
     };
     return n;
   }
   input('اسم الحملة','title','text').maxLength=90;
   var url=input('رابط العمولة','url','url');url.dir='ltr';url.placeholder='https://';
   input('المنصة','platform','select');input('البداية','startsAt','datetime-local');input('النهاية','endsAt','datetime-local');input('عرض الحملة','enabled','checkbox');
   var del=e('button','إزالة');del.type='button';del.onclick=function(){if(!confirm('إزالة الحملة؟'))return;links=links.filter(function(y){return y!==x});r.remove();changed()};
   r.append(del);linkBox.append(r);
 }
 links.forEach(row);var add=e('button','إضافة حملة أفلييت');add.type='button';add.onclick=function(){if(links.length>=8){status.textContent='وصلت للحد الأقصى وهو ٨ حملات';return}var x={enabled:true,platform:'all'};links.push(x);row(x);changed()};sec.append(add);
 var catalogue=[
  {
    "title": "أمازون مصر · مقوّي واي فاي",
    "url": "https://www.amazon.eg/s?k=wifi+range+extender+dual+band&tag=grintapro-21",
    "platform": "web",
    "enabled": true
  },
  {
    "title": "أمازون مصر · وصلة شبكة سلكية",
    "url": "https://www.amazon.eg/s?k=cat6+ethernet+cable&tag=grintapro-21",
    "platform": "web",
    "enabled": true
  },
  {
    "title": "أمازون مصر · جهاز بث للتلفزيون",
    "url": "https://www.amazon.eg/s?k=android+tv+streaming+device&tag=grintapro-21",
    "platform": "web",
    "enabled": true
  },
  {
    "title": "أمازون مصر · كابل HDMI",
    "url": "https://www.amazon.eg/s?k=HDMI+cable+4K&tag=grintapro-21",
    "platform": "web",
    "enabled": true
  },
  {
    "title": "أمازون مصر · سماعات للمشاهدة",
    "url": "https://www.amazon.eg/s?k=bluetooth+headphones+low+latency&tag=grintapro-21",
    "platform": "web",
    "enabled": true
  },
  {
    "title": "أمازون مصر · ريموت بديل",
    "url": "https://www.amazon.eg/s?k=smart+TV+remote+control&tag=grintapro-21",
    "platform": "web",
    "enabled": true
  }
];
 var importEG=e('button','إضافة اختيارات أمازون مصر للويب فقط');importEG.type='button';
 importEG.onclick=function(){
   var missing=catalogue.filter(function(x){return !links.some(function(y){return y.url===x.url})});
   if(!missing.length){status.textContent='كل الاختيارات مسجّلة بالفعل';return}
   if(links.length+missing.length>8){status.textContent='لا توجد مساحة كافية لكل الاختيارات ضمن حد ٨ حملات';return}
   missing.forEach(function(x){var offer=Object.assign({},x);links.push(offer);row(offer)});
   changed();
 };
 var saveLinks=e('button','حفظ الحملات فقط');saveLinks.type='button';saveLinks.className='btn';
 sec.append(importEG,saveLinks);
 var btn=e('button','حفظ إعدادات التجارة');btn.type='button';btn.className='btn pri';var status=e('p');status.setAttribute('role','status');sec.oninput=function(){sec.dataset.commerceDirty='1';status.textContent='تغييرات غير محفوظة'};sec.append(btn,status);
 function validCampaigns(){
  if(links.some(function(x){
    try{var u=new URL(x.url);return /(^|\.)(amazon\.[a-z.]+|amzn\.[a-z.]+|a\.co)$/i.test(u.hostname.replace(/\.$/,'')) &&
      !(x.platform==='web'&&/^(www\.)?amazon\.eg$/.test(u.hostname)&&u.searchParams.get('tag')==='grintapro-21');}catch(e){return false;}
  })){status.textContent='استخدم رابط أمازون مصر المباشر بمعرّف الشريك وحدّد منصة الويب فقط';return false}
  if(links.some(function(x){try{var u=new URL(x.url);return u.protocol!=='https:'||u.username||u.password||!x.title.trim()||x.platform&&!Object.prototype.hasOwnProperty.call(devices,x.platform)||x.startsAt&&!isFinite(Date.parse(x.startsAt))||x.endsAt&&!isFinite(Date.parse(x.endsAt))||x.startsAt&&x.endsAt&&Date.parse(x.startsAt)>=Date.parse(x.endsAt)}catch(e){return true}})){status.textContent='راجع أسماء الحملات وروابط HTTPS وتأكد أن النهاية بعد البداية';return false}
  return true;
 }
 var otherDirty=false;
 sec.addEventListener('input',function(ev){if(ev.target!==sec&&!linkBox.contains(ev.target))otherDirty=true});
 saveLinks.onclick=async function(){
   if(!validCampaigns())return;
   var nextCommerce=Object.assign({},old,{links:trackedLinks()});
   sec.inert=true;saveLinks.disabled=true;
   try{
     await save({commerce:nextCommerce},{commerce:JSON.stringify(old)});
     old=nextCommerce;
     if(!otherDirty)delete sec.dataset.commerceDirty;
     status.textContent='تم حفظ الحملات فقط وتأكيدها من الخادم'+(otherDirty?' · توجد تغييرات أخرى غير محفوظة':'');
   }catch(err){status.textContent=err.message||'تعذر حفظ الحملات'}
   finally{sec.inert=false;saveLinks.disabled=false}
 };
 btn.onclick=async function(){
  if(old.bank&&Object.keys(old.bank).some(function(k){return k==='enabled'?old.bank[k]===true:!!old.bank[k]})){
    status.textContent='الحفظ متوقف لحماية بيانات التحويل القديمة. انقلها إلى الخزنة الخاصة وراجع إعدادات التحويل قبل تعديل الأسعار.';return;
  }
  var next=base.map(function(x){return Object.assign({},x)});
  for(var key in egp){
    var input=egp[key],plan=next.find(function(x){return x.type===key});
    if(!input.validity.valid||(plan&&plan.enabled&&!input.value)){status.textContent='راجع سعر الجنيه لكل باقة مفعلة';input.focus();return}
    if(!plan&&input.value){plan={type:key,enabled:false,details:''};next.push(plan)}
    if(plan){plan.price=input.value;plan.currency='ج.م'}
  }
  var prices={};for(var k in usd){var n=Number(usd[k].value);if(usd[k].value!==''&&(!Number.isFinite(n)||n<=0||!usd[k].validity.valid)){status.textContent='راجع أسعار الدولار';return}if(n>0)prices[k]=n}
  if(old.ads?.enabled&&!ads.checked&&!confirm('إيقاف إعلانات الويب؟'))return;
  if(ads.checked&&(publisher.value.trim()!=='ca-pub-8107419609769991'||!/^\d+$/.test(slot.value.trim()))){status.textContent='راجع معرف AdSense والوحدة';return}
  if(!validCampaigns())return;
  var commerce={usd:prices,localCurrency:false,bank:{enabled:false},ads:{android:mobile.checked,audience:audience.value,enabled:ads.checked,publisher:publisher.value.trim(),slot:slot.value.trim()},links:trackedLinks()};
  sec.inert=true;btn.disabled=true;try{await save({commerce:commerce,plans:next},{commerce:JSON.stringify(old),plans:JSON.stringify(sp.plans===undefined&&base.length===0?{}:base)});delete sec.dataset.commerceDirty;old=commerce;base=next;sp.plans=next;status.textContent='تم الحفظ وتأكيده من الخادم'}catch(err){status.textContent=err.message||'تعذر الحفظ'}finally{sec.inert=false;btn.disabled=false}
 };
 v.append(sec);
};
})();
