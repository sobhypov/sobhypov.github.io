(function(){
'use strict';
function e(t,text){var n=document.createElement(t);if(text!=null)n.textContent=text;return n}
window.GrintaCommerceAdmin=function(v,sp,save){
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
 section('التحويل البنكي','البيانات المفعّلة متاحة للجمهور. استخدم حساب النشاط فقط. إلغاء التفعيل ثم الحفظ يزيل بيانات البنك. لا تدخل كلمة سر أو بيانات بطاقة.');
 var b=old.bank||{},enabled=field('إظهار التحويل البنكي',b.enabled,'checkbox'),name=field('اسم المستفيد',b.name),bank=field('اسم البنك',b.bank),iban=field('IBAN',b.iban),swift=field('SWIFT / BIC',b.swift),currency=field('عملة الحساب، مثل USD',b.currency);

 section('إعلانات الويب','يتطلب حسابًا مقبولًا وإعداد موافقة الزائر.');
 var ad=old.ads||{},ads=field('تفعيل AdSense على الويب بعد الموافقة',ad.enabled,'checkbox'),publisher=field('Publisher ID · ca-pub-…',ad.publisher),slot=field('Ad slot ID',ad.slot);
 sec.append(e('p','روابط العمولة تُعرض بإفصاح واضح عند إضافتها.'));
 var links=JSON.parse(JSON.stringify(old.links||[])),linkBox=e('div');sec.append(linkBox);
 function row(x){var r=e('div');r.className='item';var title=e('input'),url=e('input');title.placeholder='اسم الرابط';url.placeholder='https://';title.value=x.title||'';url.value=x.url||'';title.oninput=function(){x.title=title.value};url.oninput=function(){x.url=url.value};var del=e('button','إزالة');del.type='button';del.onclick=function(){links=links.filter(function(y){return y!==x});r.remove()};r.append(title,url,del);linkBox.append(r)}
 links.forEach(row);var add=e('button','إضافة رابط عمولة');add.type='button';add.onclick=function(){if(links.length>=8)return;var x={};links.push(x);row(x)};sec.append(add);

 [iban,swift,currency].forEach(function(x){x.dir='ltr';x.autocomplete='off'});
 function validIban(x){
   if(!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(x)||x.startsWith('EG')&&!/^EG[0-9]{27}$/.test(x))return false;
   var digits=(x.slice(4)+x.slice(0,4)).replace(/[A-Z]/g,function(c){return String(c.charCodeAt(0)-55)});
   var r=0;for(var i=0;i<digits.length;i++)r=(r*10+Number(digits[i]))%97;return r===1
 }
 var btn=e('button','حفظ إعدادات التجارة');btn.type='button';btn.className='btn pri';var status=e('p');status.setAttribute('role','status');sec.oninput=function(){status.textContent='تغييرات غير محفوظة'};sec.append(btn,status);
 btn.onclick=async function(){
  var next=base.map(function(x){return Object.assign({},x)});
  for(var key in egp){
    var input=egp[key],plan=next.find(function(x){return x.type===key});
    if(!input.validity.valid||(plan&&plan.enabled&&!input.value)){status.textContent='راجع سعر الجنيه لكل باقة مفعلة';input.focus();return}
    if(!plan&&input.value){plan={type:key,enabled:false,details:''};next.push(plan)}
    if(plan){plan.price=input.value;plan.currency='ج.م'}
  }
  var prices={};for(var k in usd){var n=Number(usd[k].value);if(usd[k].value!==''&&(!Number.isFinite(n)||n<=0||!usd[k].validity.valid)){status.textContent='راجع أسعار الدولار';return}if(n>0)prices[k]=n}
  var cleanIban=iban.value.replace(/\s/g,'').toUpperCase(),bic=swift.value.trim().toUpperCase();
  if(enabled.checked&&(!validIban(cleanIban)||!/^[a-z]{3}$/i.test(currency.value.trim())||!/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(bic)||!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(cleanIban)||!name.value.trim()||!bank.value.trim()||!currency.value.trim()||!/^[A-Z0-9]{8}([A-Z0-9]{3})?$/.test(bic))){status.textContent='راجع بيانات البنك وIBAN وSWIFT';return}
  if(ads.checked&&(!/^ca-pub-\d{16}$/.test(publisher.value.trim())||!/^\d+$/.test(slot.value.trim()))){status.textContent='راجع معرف AdSense والوحدة';return}
  if(links.some(function(x){try{return new URL(x.url).protocol!=='https:'||!x.title.trim()}catch(e){return true}})){status.textContent='راجع روابط العمولة';return}
  var commerce={usd:prices,localCurrency:false,bank:enabled.checked?{enabled:true,name:name.value.trim(),bank:bank.value.trim(),iban:cleanIban,swift:bic,currency:currency.value.trim().toUpperCase()}:{enabled:false},ads:{enabled:ads.checked,publisher:publisher.value.trim(),slot:slot.value.trim()},links:links};
  sec.inert=true;btn.disabled=true;try{await save({commerce:commerce,plans:next},{commerce:JSON.stringify(old),plans:JSON.stringify(sp.plans===undefined&&base.length===0?{}:base)});old=commerce;base=next;sp.plans=next;status.textContent='تم الحفظ وتأكيده من الخادم'}catch(err){status.textContent=err.message||'تعذر الحفظ'}finally{sec.inert=false;btn.disabled=false}
 };
 v.append(sec);
};
})();
