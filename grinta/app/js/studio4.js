(function(){
'use strict';
var labels={search:'بحث',live:'مباشر',matches:'الرياضة',library:'المكتبة',vod:'أفلام',series:'مسلسلات',radio:'الراديو',devotional:'إسلاميات',market:'سوق جرينتا',favorites:'المفضلة'};
var paths={search:'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0',live:'M2 5h20v13H2zM8 22h8M10 9l5 3-5 3z',matches:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v6M7 21h10',library:'M3 4v16M8 4v16M13 4l6 16',vod:'M2 5h20v15H2zM2 10h20M7 5l3 5M15 5l3 5',series:'M3 8h18v13H3zM5 4h14M10 12l4 2-4 3z',radio:'M2 8h20v13H2zM2 8l17-6M13 13h6M13 17h4M10 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0',devotional:'M12 7Q7 3 2 5v14q5-2 10 2 5-4 10-2V5Q17 3 12 7v14',market:'M4 8h16l2 13H2zM8 10V6a4 4 0 1 1 8 0v4',favorites:'M12 21L3 12C-2 5 7 0 12 7c5-7 14-2 9 5z'};
var selectors={search:'#open-search',live:'[data-mode=live]',matches:'#open-daily',library:'#gr-library',vod:'[data-mode=vod]',series:'[data-mode=series]',radio:'#open-radio',devotional:'#open-dev',market:'#gr-shop',favorites:'[data-mode=fav]'};
var style=document.createElement('style');
style.textContent='.g4bar{display:flex;direction:rtl;flex-wrap:wrap;margin:12px 0;padding:3px 0;gap:8px}.g4bar button{font:inherit;font-weight:700;font-size:14px;display:flex;flex:1 1 25%;min-width:0;align-items:center;justify-content:center;flex-direction:column;gap:6px;padding:12px 2px;min-height:62px;color:#f6f8ff;background:linear-gradient(145deg,#22344b,#121b2a);border:1px solid #ffffff24;border-radius:15px;cursor:pointer;transition:transform .16s,border-color .16s}.g4bar svg{width:23px;height:23px;color:var(--g4accent,#ff8898)}.g4bar button:is(:focus-visible,:active),.g4bar button.focused,.g4bar button.focus{border-color:white;background:#303e55;transform:translateY(-3px);outline:2px solid white}.g4bar.compact button{flex-direction:row;padding:6px;min-height:48px}.g4bar.still button{transition:none;transform:none}@media(min-width:760px){.g4bar button{flex:1 1 12%;font-size:17px}.home-inner .g4bar button{font-size:22px;min-height:88px}}@media(prefers-reduced-motion:reduce){.g4bar button{transition:none!important;transform:none!important}}';
document.head.appendChild(style);
function child(){return !!((window.Kids&&Kids.active&&Kids.active())||(window.FamilyProfiles&&FamilyProfiles.childMode&&FamilyProfiles.childMode()))}
function refresh(){
 var host=document.querySelector('.home2 .home-inner')||document.querySelector('#cinema-home:not([hidden])');
 if(!host||!window.Cloud||!Cloud.support||!Cloud.allowed)return;
 var tv=host.classList.contains('home-inner'),old=host.querySelector('.g4bar'),tier=document.documentElement.classList.contains('grinta-free-mode')?'free':'pro';
 var conf=(Cloud.support().studio4||{})[tier]||{},opts=conf[tv?'tv':'touch']||{};
 var keys=Array.isArray(opts.keys)?opts.keys:['search','live','library','radio','devotional','favorites'];
 function valid(k){
 if(!Object.prototype.hasOwnProperty.call(labels,k)||child())return false;
 if(k!=='search'&&!Cloud.allowed(k==='favorites'?'live':k))return false;
 if(tv)return !!(window.Screens&&Screens[k]&&window.Nav&&window.App);
 var b=document.querySelector('#cinema-nav '+selectors[k]+',#more-sheet '+selectors[k]);return !!(b&&!b.disabled&&!b.hidden&&b.style.display!=='none');
 }
 keys=keys.filter(function(k,i,a){return a.indexOf(k)===i&&valid(k)}).slice(0,6);
 var sig=JSON.stringify([keys,opts.compact,opts.still,opts.accent,opts.off]);
 if(old&&old.dataset.sig===sig)return;
 if(old)old.remove();
 if(!keys.length||opts.off)return;
 var bar=document.createElement('div');bar.className='g4bar'+(opts.compact?' compact':'')+(opts.still?' still':'');bar.dataset.sig=sig;
 bar.setAttribute('role','navigation');bar.setAttribute('aria-label','وصول سريع');
 bar.style.setProperty('--g4accent',({mint:'#62ebc6',sky:'#8acbff',rose:'#ff8898'})[opts.accent]||'#ff8898');
 keys.forEach(function(k){
 var b=document.createElement('button');b.type='button';b.dataset.quick=k;
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
 b.appendChild(document.createTextNode(!tv&&k==='matches'?'اليوم':labels[k]));
 function open(){if(!valid(k))return;if(tv)App.go(k);else document.querySelector('#cinema-nav '+selectors[k]+',#more-sheet '+selectors[k]).click()}
 if(tv)Nav.make(b,open);else b.onclick=open;bar.appendChild(b)
 });
 var anchor=host.querySelector('.cinema-hero,.hero');
 host.insertBefore(bar,anchor&&anchor.parentNode===host?anchor.nextSibling:host.firstChild)
}
var timer;
new MutationObserver(function(ms){if(timer)return;for(var i=0;i<ms.length;i++){var m=ms[i];if(m.target.id==='cinema-home'||m.target.classList&&m.target.classList.contains('home-inner')||m.addedNodes.length&&m.target.id==='content'){timer=setTimeout(function(){timer=null;refresh()},50);break}}}).observe(document.body,{childList:true,subtree:true});
setInterval(function(){if(!document.hidden)refresh()},2500);
refresh()
})();
