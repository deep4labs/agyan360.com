// Use the existing Google Apps Script field names and receipt protocol.
const sendDirect = (() => {
 let pending=null, busy=false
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

 function serviceCategory(value){
  if(value==='Help me choose')return 'Not sure yet'
  if(value==='WhatsApp Assistants')return 'WhatsApp Booking Assistant'
  if(/voice|School Admission/i.test(value))return 'AI Voice Receptionist'
  if(/\bads?\b|video|content|faceless|^Basic|^Standard|^Premium/i.test(value))return 'AI Ads & Video Content'
  return 'Workflow Automation'
 }
 return async function send(){
  if(busy)return
  const el=form.elements
  const note=(en,hi)=>{statusEl.textContent=ask(en,hi)}
  if(!el.consent.checked||el.website.value)return
  if(!phone.value.trim()||!el.industry.value){
   const missing=phone.value.trim()?el.industry:phone
   missing.setCustomValidity(ask('Required for direct submission.','सीधे भेजने के लिए इसे भरें।'))
   missing.reportValidity()
   missing.setCustomValidity('')
   note('Enter your phone and industry, or use WhatsApp or email.','फोन और इंडस्ट्री भरें या WhatsApp या ईमेल इस्तेमाल करें।')
   return
  }
  const endpoint=window.AGYAN360_CONFIG?.googleSheetsEndpoint?.trim()
  if(!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint||'')||!window.crypto?.randomUUID){
   note('Direct submission is unavailable. Please use WhatsApp or email.','अभी सीधे भेजना संभव नहीं है। WhatsApp या ईमेल इस्तेमाल करें।')
   return
  }
  const industry=el.industry.value
  const fields={
   name:el.person.value.trim(),phone:phone.value.trim(),email:el.email.value.trim(),
   business:industry==='Healthcare / Clinic'?'Clinic / Doctor':industry==='School / Education'?'School':'Other business',
   industry,interest:serviceCategory(select.value),
   message:[{demo:'Demo',call:'Consultation',quote:'Quote'}[requestType]+' | '+select.value,
     ...intentDetails(),
     !date.disabled&&date.value?'Preferred time: '+date.value.replace('T',' ')+' IST':'',el.brief.value.trim()].filter(Boolean).join('\n'),
   consent:true,website:''
  }
  const fingerprint=JSON.stringify(fields)
  if(!pending||pending.fingerprint!==fingerprint)pending={fingerprint,id:crypto.randomUUID()}
  const id=pending.id,lang=document.documentElement.lang==='hi'?'hi':'en'
  const active=Array.from(form.elements).filter(x=>!x.disabled)
  busy=true
  active.forEach(x=>x.disabled=true)
  form.setAttribute('aria-busy','true')
  note('Sending your enquiry and checking receipt…','आपकी पूछताछ भेज रहे हैं और रसीद जांच रहे हैं…')
  try{
   try{await fetch(endpoint,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...fields,requestId:id}),signal:AbortSignal.timeout(20000)})}catch{}
   let verified=false
   for(let i=0;i<4&&!verified;i++){if(i)await pause(1000);verified=await receipt(endpoint,id)}
   if(!verified){
    note('Receipt could not be confirmed. Retry without changing the details, or contact us directly.','रसीद नहीं मिली। जानकारी बदले बिना फिर कोशिश करें या हमसे संपर्क करें।')
    return
   }
   form.reset()
   pending=null
   note('Enquiry received. We’ll confirm a time separately.','आपकी पूछताछ मिल गई है। समय अलग से तय होगा।')
   try{
    sessionStorage.setItem('agyan360-confirmed-enquiry',JSON.stringify({verified:true,id,at:Date.now(),lang}))
    location.assign(new URL('thank-you.html',location.href).href)
   }catch{}
  }catch{
   note('Unable to confirm receipt. Retry or contact us directly.','रसीद की पुष्टि नहीं हुई। दोबारा कोशिश करें या हमसे संपर्क करें।')
  }finally{
   busy=false
   active.forEach(x=>x.disabled=false)
   form.removeAttribute('aria-busy')
  }
 }
})()
