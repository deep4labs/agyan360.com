(() => {
 const config=window.AGYAN360_CONFIG||{}, body=document.body; let lang='en';
 const langToggle=document.getElementById('langToggle'), langLabel=document.getElementById('langLabel'), menu=document.getElementById('menuToggle'), nav=document.getElementById('mainNav');
 function setLang(v){lang=v;body.classList.toggle('lang-hi',v==='hi');document.documentElement.lang=v==='hi'?'hi':'en';document.querySelectorAll('[data-en][data-hi]').forEach(e=>e.innerHTML=e.getAttribute(v==='hi'?'data-hi':'data-en'));document.querySelectorAll('option[data-en][data-hi]').forEach(e=>e.textContent=e.getAttribute(v==='hi'?'data-hi':'data-en'));if(langLabel)langLabel.textContent=v==='hi'?'English':'हिंदी';try{localStorage.setItem('agyan360-language',v)}catch(e){}}
 if(langToggle)langToggle.addEventListener('click',()=>setLang(lang==='en'?'hi':'en'));try{if(localStorage.getItem('agyan360-language')==='hi')setLang('hi')}catch(e){}
 if(menu&&nav){menu.addEventListener('click',()=>{let o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(o))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const email=document.getElementById('emailDisplay'),phone=document.getElementById('phoneDisplay');if(email)email.textContent=config.contactEmail||'agyan24x7@gmail.com';if(phone)phone.textContent=config.phone||'+91 9307481211';
 const form=document.getElementById('demoForm'),note=document.getElementById('formNote');
 let pending=null,busy=false;
 const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 function receipt(endpoint,id){
  return new Promise(resolve=>{
   const cb='agyanReceipt_'+Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join('');
   const tag=document.createElement('script'); let timer,done=false;
   const finish=ok=>{if(done)return;done=true;clearTimeout(timer);delete window[cb];tag.remove();resolve(ok);};
   window[cb]=data=>finish(data&&data.ok===true&&data.requestId===id);
   tag.onerror=()=>finish(false);timer=setTimeout(()=>finish(false),8000);
   const u=new URL(endpoint);u.searchParams.set('id',id);u.searchParams.set('callback',cb);u.searchParams.set('_',String(Date.now()));tag.src=u.href;document.head.appendChild(tag);
  });
 }
 if(form&&note)form.addEventListener('submit',async ev=>{
  ev.preventDefault();if(busy)return;
  const d=Object.fromEntries(new FormData(form).entries()),status=(en,hi)=>{note.dataset.en=en;note.dataset.hi=hi;note.textContent=lang==='hi'?hi:en;};
  if(d.consent!=='yes'){status('Please accept the contact consent.','कृपया संपर्क की सहमति दें।');return;}
  if(!/^\+?[0-9 ()-]{7,18}$/.test(String(d.phone||'').trim())){status('Please enter a valid phone number.','कृपया सही फोन नंबर डालें।');return;}
  const fields={name:d.name||'',phone:d.phone||'',email:d.email||'',business:d.business||'',industry:d.industry||'',interest:d.interest||'',message:d.message||'',website:d.website||'',consent:true};
  const endpoint=(config.googleSheetsEndpoint||'').trim();
  if(!endpoint){
   const msg=['New enquiry for अGyan360',`Name: ${fields.name}`,`Phone: ${fields.phone}`,`Email: ${fields.email}`,`Business: ${fields.business}`,`Industry: ${fields.industry}`,`Interested in: ${fields.interest}`,`Requirement: ${fields.message}`].join('\n');
   window.open(`https://wa.me/${(config.whatsappNumber||'919307481211').replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`,'_blank','noopener');
   status('Your enquiry is ready in WhatsApp. Press Send to submit it. No booking is confirmed.','आपकी enquiry WhatsApp में तैयार है। भेजने के लिए Send दबाएँ। अभी कोई बुकिंग तय नहीं हुई है।');return;
  }
  if(!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint)){status('The enquiry service is not configured. Please contact us directly.','Enquiry सेवा अभी उपलब्ध नहीं है। कृपया सीधे संपर्क करें।');return;}
  const fingerprint=JSON.stringify(fields);if(!pending||pending.fingerprint!==fingerprint)pending={fingerprint,id:crypto.randomUUID()};
  const id=pending.id,button=form.querySelector('button[type="submit"]');busy=true;if(button)button.disabled=true;
  status('Submitting and confirming your enquiry…','आपकी enquiry दर्ज और सत्यापित कर रहे हैं…');
  try{
   try{await fetch(endpoint,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...fields,requestId:id}),signal:AbortSignal.timeout(20000)});}catch(e){/* network acknowledgement alone never counts as success */}
   let verified=false;
   for(let i=0;i<4&&!verified;i++){if(i)await pause(1000);verified=await receipt(endpoint,id);}
   if(!verified){status('We could not verify receipt. Please retry or contact us directly. A retry with the same details will not create another enquiry.','हम enquiry की पुष्टि नहीं कर सके। फिर कोशिश करें या सीधे संपर्क करें। वही जानकारी दोबारा भेजने पर enquiry दोहराई नहीं जाएगी।');return;}
   try{sessionStorage.setItem('agyan360-confirmed-enquiry',JSON.stringify({verified:true,id,at:Date.now(),lang}));}catch(e){status('Your enquiry was received. Your browser blocked the confirmation page. No appointment is booked yet.','आपकी enquiry दर्ज हो गई। ब्राउज़र ने confirmation पेज रोक दिया। समय अभी बुक नहीं है।');return;}
   form.reset();pending=null;location.assign(new URL('thank-you.html',location.href).href);
  }finally{busy=false;if(button)button.disabled=false;}
 });
 const ids=['taskCount','taskMinutes','workDays','autoPercent'];const x=Object.fromEntries(ids.map(i=>[i,document.getElementById(i)]));if(ids.every(i=>x[i])){const update=()=>{let n=Math.max(0,+x.taskCount.value||0),m=Math.max(0,+x.taskMinutes.value||0),d=Math.max(1,+x.workDays.value||1),p=Math.max(0,Math.min(100,+x.autoPercent.value||0)),mins=n*m*d*p/100;document.getElementById('autoValue').textContent=p+'%';document.getElementById('hoursSaved').textContent=(mins/60).toFixed(1)+' hrs';document.getElementById('minutesSaved').textContent=Math.round(mins).toLocaleString()+' minutes / month'};ids.forEach(i=>x[i].addEventListener('input',update));update()}
 const reveals=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');ob.unobserve(e.target)}}),{threshold:.12});reveals.forEach(e=>ob.observe(e))}else reveals.forEach(e=>e.classList.add('is-visible'));
})();