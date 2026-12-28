(function(){
function parse(link){
 var u=new URL(link);if(u.protocol!=='https:'||u.username||u.password||link.length>1600)throw Error('استخدم رابط HTTPS عام بدون بيانات دخول');
 var host=u.hostname.replace(/^(www\.|m\.)/,''),id='',path=u.pathname.split('/').filter(Boolean),src='';
 if(['youtu.be','youtube.com','youtube-nocookie.com'].includes(host)){
 id=host==='youtu.be'?path[0]:u.searchParams.get('v')||(['shorts','embed','live'].includes(path[0])?path[1]:'');
 if(/^[\w-]{11}$/.test(id||'')){u=new URL('https://www.youtube.com/watch?v='+id);src='https://www.youtube.com/oembed?format=json&url='}}
 if(host==='vimeo.com'&&/^\d+$/.test(path[0]))src='https://vimeo.com/api/oembed.json?url=';
 if(host==='tiktok.com'&&path[1]==='video')src='https://www.tiktok.com/oembed?url=';
 return {url:u.href,endpoint:src&&src+encodeURIComponent(u.href),thumb:src&&id?'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg':'',direct:/\.(mp4|webm)$/i.test(u.pathname)};
}
window.offerTools=function(root,draft,dirty,draw){
 root.querySelectorAll('[data-offer-slide]').forEach(function(card,i){
 var slide=draft[i],tools=document.createElement('div');tools.className='campaign';
 tools.innerHTML='<label>رابط الموقع أو الفيديو<input type="url" dir="ltr" placeholder="https://" maxlength="1600"></label><button type="button" class="btn sm">جلب المعاينة</button><small role="status"></small><label>مدة النشر بالأيام<input type="number" min="1" max="3650" step="1" placeholder="بدون انتهاء"></label><small></small>';
 card.firstElementChild.after(tools);
 var [url,days]=tools.querySelectorAll('input'),[msg,until]=tools.querySelectorAll('small'),btn=tools.querySelector('button');
 url.value=slide.link||'';days.value=slide.days||'';
 function update(){until.textContent=slide.endsAt?'ينتهي '+new Date(slide.endsAt).toLocaleString('ar-EG'):'يستمر حتى توقفه. المدة تبدأ عند الحفظ.'}
 update();days.oninput=function(){slide.days=Number(days.value)||0;slide.endsAt=null;update();dirty()};
 url.oninput=function(){
 if(slide.video===slide.link)slide.video='';
 if(slide.autoImage&&slide.image===slide.autoImage)slide.image='';
 slide.link=url.value.trim();msg.textContent='';dirty()};
 btn.onclick=async function(){
 try{let p=parse(url.value.trim());slide.link=p.url;url.value=p.url;dirty();
 if(p.direct){slide.video=p.url;slide.videoPath='';draw();return}
 if(!p.endpoint){if(!slide.text)slide.text=new URL(p.url).hostname;draw();return}
 btn.disabled=true;msg.textContent='جارٍ جلب العنوان والصورة…';
 let ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),6500),data={};
 try{let res=await fetch(p.endpoint,{signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(res.ok)data=await res.json()}catch(e){}finally{clearTimeout(timeout)}
 if(!card.isConnected||slide.link!==p.url)return;
 if(data.title&&!slide.text)slide.text=String(data.title).slice(0,140);
 if(!slide.image){let img=data.thumbnail_url||p.thumb;if(/^https:\/\//i.test(img))slide.image=slide.autoImage=img}
 if(!data.title){msg.textContent='المنصة لم تسمح بجلب العنوان. اكتب النص وأرفق صورة لو حابب.';return}
 draw();
 }catch(e){msg.textContent='راجع رابط الموقع أو الفيديو'}finally{btn.disabled=false}};
 });
};
window.checkCampaigns=function(root,draft){
 for(let el of root.querySelectorAll('.campaign input'))if(!el.checkValidity()){el.reportValidity();return false}
 try{for(let s of draft){if(s.link){let parsed=parse(s.link);s.link=parsed.url;if(parsed.direct)s.video=s.link;if(!s.text&&!s.video)s.text=new URL(s.link).hostname}
 if(s.days&&!s.endsAt)s.endsAt=new Date(Date.now()+86400000*s.days).toISOString()}}
 catch(e){return false}return true;
};
})();
