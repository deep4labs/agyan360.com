// Separate static pages and accessible dropdowns. No new backend calls.
(() => {
 const nav=document.querySelector('#navigation'); if(!nav)return;
 const pointer=matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1041px)');
 const items=[...nav.querySelectorAll('.nav-item')];
 const state=(item,open)=>{const btn=item.querySelector('.nav-toggle'),panel=item.querySelector('.nav-dropdown');if(!btn||!panel)return;btn.setAttribute('aria-expanded',String(open));panel.hidden=!open;};
 const closeOthers=item=>items.forEach(other=>{if(other!==item)state(other,false)});
 items.forEach(item=>{const btn=item.querySelector('.nav-toggle');if(!btn)return;btn.addEventListener('click',()=>{const opened=btn.getAttribute('aria-expanded')==='true';closeOthers(item);state(item,!opened)});item.addEventListener('mouseenter',()=>{if(pointer.matches){closeOthers(item);state(item,true)}});item.addEventListener('mouseleave',()=>{if(pointer.matches&&!item.contains(document.activeElement))state(item,false)});item.addEventListener('focusin',()=>{if(pointer.matches){closeOthers(item);state(item,true)}});item.addEventListener('focusout',event=>{if(!item.contains(event.relatedTarget))state(item,false)});item.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();btn.focus();state(item,false)}});});
 document.addEventListener('click',event=>{if(!event.target.closest('.nav-item'))closeOthers(null)});
 document.querySelector('#menu')?.addEventListener('click',()=>{if(!nav.classList.contains('show'))closeOthers(null)});
 const thumbnails=()=>document.querySelectorAll('.video-preview img:not([data-init])').forEach(img=>{img.dataset.init='1';const pic=img.closest('.video-preview');const fail=()=>{if(!img.dataset.retried){img.dataset.retried='1';img.src='https://i.ytimg.com/vi/'+pic.dataset.videoId+'/mqdefault.jpg'}else pic.classList.add('thumbnail-failed')};const inspect=()=>{if(img.naturalWidth<240)fail()};img.addEventListener('error',fail);img.addEventListener('load',inspect);if(img.complete)inspect()});
 thumbnails();new MutationObserver(thumbnails).observe(document.querySelector('main'),{childList:true,subtree:true});
 // Compatibility for bookmarked one-page section URLs; preserve the enquiry query and hash.
 const legacy={services:'services.html',catalog:'services.html',industries:'industries.html',how:'industries.html',calculator:'services.html',pricing:'pricing.html',billing:'billing.html',about:'about.html',portfolio:'portfolio.html','demo-videos':'portfolio.html'};
 function routeLegacy(){const here=document.body.dataset.page;const anchor=location.hash.slice(1);const target=here==='index.html'?legacy[anchor]:here==='services.html'&&['industries','how'].includes(anchor)?'industries.html':here==='billing.html'&&anchor==='pricing'?'pricing.html':null;if(target){const next=new URL(target,location.href);next.search=location.search;next.hash=anchor==='demo-videos'?'portfolio':anchor;location.replace(next.href)}}
 routeLegacy();addEventListener('hashchange',routeLegacy);
})();
