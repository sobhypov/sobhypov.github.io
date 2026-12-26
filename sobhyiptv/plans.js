/* Shared, read-only subscription cards for the dashboard and QR page. */
window.GrintaPlans = (function(){
  var assetBase=new URL('.',document.currentScript&&document.currentScript.src||document.baseURI).href;
  var types=[['week','أسبوع'],['month','شهر'],['year','سنة'],['lifetime','مدى الحياة']];
  function available(plans){
    return (Array.isArray(plans)?plans:[]).filter(function(p){
      return p&&p.enabled&&p.price!=null&&String(p.price).trim()!==''&&types.some(function(t){return t[0]===p.type;});
    });
  }
  function label(p){return types.find(function(t){return t[0]===p.type;})[1];}
  function waNumber(number){
    var digits=String(number||'').replace(/[^0-9]/g,'');
    return /^01[0-9]{9}$/.test(digits)?'2'+digits:digits;
  }
  function render(root, plans, onSelect){
    root.replaceChildren();
    (Array.isArray(plans)?plans:[]).forEach(function(p){
      if(!p||!p.enabled||p.price==null||String(p.price).trim()==='')return;
      var type=types.find(function(t){return t[0]===p.type;});if(!type)return;
      var card=document.createElement('article');card.className='plan-card';
      var title=document.createElement('h3');title.textContent=type[1];
      var price=document.createElement('strong');price.textContent=String(p.price)+' '+(p.currency||'ج.م');
      var detail=document.createElement('p');detail.textContent=p.details||'';
      card.append(title,price,detail);
      if(onSelect){
        var button=document.createElement('button');button.type='button';button.className='plan-select';
        button.textContent='اختار الباقة';button.onclick=function(){onSelect(p);};card.append(button);
      }
      root.append(card);
    });
  }
  function contact(root,sp){
    root.replaceChildren();sp=sp||{};
    function line(label,number,wa){
      if(!number)return;
      var digits=wa?waNumber(number):String(number).replace(/[^0-9]/g,'');if(!digits)return;
      var row=document.createElement('div');row.className='contact-line';
      var a=document.createElement('a');a.href=wa?'https://wa.me/'+digits:'tel:'+digits;
      if(wa){a.target='_blank';a.rel='noopener';
        var icon=document.createElement('span');icon.className='wa-mark';icon.setAttribute('aria-hidden','true');
        icon.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2a9.7 9.7 0 0 0-8.4 14.6L2 22l5.6-1.5A9.8 9.8 0 1 0 12 2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3.3.9.9-3.2-.2-.3a8 8 0 1 1 7 3.9zm4.4-5.8c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-1.4-.7-2.4-1.3-3.3-3-.2-.3.2-.5.6-1 .1-.2.1-.3 0-.5L9.3 8c-.2-.4-.4-.4-.6-.4-.5 0-1.4.7-1.4 2 0 1.2.9 2.5 1.1 2.7 1.4 2 3 3.5 5.1 4.3 1.3.5 2.4.5 3.3-.1.5-.4.8-1.2.8-1.7 0-.2-.2-.3-.4-.4z"/></svg>';
        a.append(icon);
      }
      a.append(document.createTextNode(' '+label+' '+number));row.append(a);root.append(row);
    }
    if(sp.name){var name=document.createElement('p');name.textContent=sp.name;root.append(name);}
    line('اتصال',sp.phone,false);line('واتساب',sp.whatsapp,true);
    if(sp.text){var p=document.createElement('p');p.textContent=sp.text;root.append(p);}
  }
  function payment(root,sp,options){
    root.replaceChildren();sp=sp||{};
    if(!sp.instapay)return;
    var plans=available(sp.plans), number=waNumber(sp.whatsapp);
    if(options&&options.request&&(!plans.length||!/^\d{8,15}$/.test(number))){
      var warn=document.createElement('p');warn.textContent='تواصل مع الدعم قبل التحويل لتأكيد السعر ووسيلة إرسال الإيصال.';root.append(warn);return;
    }
    var row=document.createElement('div');row.className='payment-method';
    var brand=document.createElement('img');brand.className='instapay-logo';brand.alt='InstaPay';brand.src=assetBase+'instapay-logo.png';
    var address=document.createElement('span');address.className='payment-address';address.textContent=sp.instapay;address.dir='ltr';
    row.append(brand,address);root.append(row);
    var note=document.createElement('p');note.textContent='حوّل قيمة الباقة على عنوان InstaPay الموضح، وبعدها ابعت صورة التحويل للدعم على واتساب.';root.append(note);
    if(!options||!options.request)return;
    var copy=document.createElement('button');copy.type='button';copy.className='plan-select';copy.textContent='نسخ عنوان التحويل';
    copy.onclick=async function(){
      try{await navigator.clipboard.writeText(sp.instapay);copy.textContent='تم النسخ';}
      catch(e){window.getSelection().selectAllChildren(address);copy.textContent='انسخ العنوان المحدد';}
    };
    row.append(copy);
    var select=document.createElement('select');
    var caption=document.createElement('label');caption.textContent='اختار الباقة قبل التحويل';
    select.className='payment-plan';
    plans.forEach(function(p){var opt=document.createElement('option');opt.value=p.type;
      opt.textContent=label(p)+' · '+p.price+' '+(p.currency||'ج.م');select.append(opt);});
    if(plans.length){caption.append(select);root.append(caption);}
    var ref=document.createElement('p');ref.dir='auto';root.append(ref);
    note.textContent='راجع اسم المستلم والمبلغ في InstaPay. بعد التحويل افتح واتساب وأرفق الإيصال بنفسك بعد إخفاء الرصيد. التفعيل بعد مراجعة وصول المبلغ.';
    var refs={};
    if(!number){var missing=document.createElement('p');missing.textContent='تواصل مع الدعم لتأكيد التحويل.';root.append(missing);return;}
    var link=document.createElement('a');link.className='payment-whatsapp';link.target='_blank';link.rel='noopener';
    link.textContent='فتح واتساب لإرفاق الإيصال';
    function update(){
      var p=plans.find(function(x){return x.type===select.value;});
      var key='grinta-order:'+JSON.stringify([p.type,p.price,p.currency,sp.instapay]);
      var id=refs[key];
      try{id=id||sessionStorage.getItem(key);}catch(e){}
      if(!id){
        id='GR-'+Array.from(crypto.getRandomValues(new Uint8Array(5)),function(b){return ('0'+b.toString(16)).slice(-2);}).join('').toUpperCase();
        refs[key]=id;try{sessionStorage.setItem(key,id);}catch(e){}
      }
      ref.textContent='مرجع الطلب للمراجعة • '+id;
      var message='مرحبًا، حولت المبلغ على InstaPay وعايز تأكيد الاشتراك.';
      message+='\nمرجع الطلب '+id;
      if(p)message+='\nالباقة '+label(p)+'\nالمبلغ '+p.price+' '+(p.currency||'ج.م');
      message+='\nهرفق صورة التحويل مع الرسالة.';
      link.href='https://wa.me/'+number+'?text='+encodeURIComponent(message);
    }
    select.onchange=update;update();root.append(link);
    return function(p){if(plans.some(function(x){return x.type===p.type;})){select.value=p.type;update();root.scrollIntoView({behavior:'smooth',block:'center'});}};
  }
  return {types:types,render:render,contact:contact,payment:payment};
})();
