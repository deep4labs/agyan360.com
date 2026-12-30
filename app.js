const $ = selector => document.querySelector(selector)
const icon = key => '<svg aria-hidden="true"><use href="#'+key+'"/></svg>'
const services = [
 ['ads','AI Advertising','AI ad creation','Launch a product with a clear reason to try it. We turn your product photos and offer into ad concepts for Instagram or Facebook.','Creative direction • Ad copy • Feed and story sizes','Citrus in motion','An orange soda launch','“Open a little sunshine.” A splash of colour shows the flavour before the viewer reads the line. A second frame pairs the pack shot with a simple invitation to try it chilled.'],
 ['film','Faceless Videos','Faceless video production','Explain a product or tell a story without arranging a shoot. We plan the scenes, write the narration and edit for Reels or Shorts.','Storyboard • Voiceover • Subtitles • Vertical edit','Jaipur in 30 seconds','Travel reel storyboard','Open on the windows of Hawa Mahal. Cut to a close-up of block printing, then a steaming kulhad of chai. Close on the evening skyline with “Save this walk for your next trip.”'],
 ['pen','Content Marketing','Content creation & marketing','Give your audience a reason to come back. We turn customer questions into a content calendar, branded posts and short scripts.','Content plan • Carousels • Captions • Calls to action','First light run','Sneaker campaign','Start with a question. “What gets you out the door at 6 AM?” Follow with a carousel of neighbourhood running routes and invite readers to share their own.'],
 ['voice','Voice & Automation','AI automation & voice receptionist','Give visitors a place to ask routine questions in Hindi or English. We map approved answers, capture enquiries with consent and route exceptions to a person.','FAQ setup • Browser voice prototype • Lead handoff • Test scripts','The first enquiry','School receptionist concept','A parent asks about Class 5 admission. The assistant explains the next step from the school’s approved FAQs, asks permission to record the enquiry and offers a counsellor callback.']
]
const demos = [["Sg5fmJ_CFdw", "Doctor & Clinic Assistant", "डॉक्टर और क्लिनिक असिस्टेंट", "AI-powered call handling and appointment enquiry support.", "AI आधारित कॉल रिस्पॉन्स और अपॉइंटमेंट पूछताछ सहायता।"], ["HUd52MZUnUk", "AI Invoice Generation", "AI इनवॉइस जनरेशन", "Create and manage business invoices with a simpler workflow.", "आसान वर्कफ़्लो के साथ बिज़नेस इनवॉइस तैयार करें और मैनेज करें।"], ["OEFj7PTYZuY", "Restaurant QR Ordering", "रेस्टोरेंट QR ऑर्डरिंग", "Let customers scan, browse the menu and place orders digitally.", "ग्राहक QR स्कैन करके मेन्यू देखें और डिजिटल तरीके से ऑर्डर दें।"], ["eNs0mWO1qos", "School Admission Assistant", "स्कूल एडमिशन असिस्टेंट", "Organise admission enquiries and help teams follow up faster.", "एडमिशन पूछताछ व्यवस्थित करें और टीम को तेज़ी से फॉलो-अप करने में मदद दें।"]]
const plans=[
 ['Basic','10,000','For a founder testing one offer.',['2 static ad concepts in 2 sizes','3 social posts with captions','1 language and 1 revision round']],
 ['Standard','25,000','For a team launching a campaign.',['4 static ads and 6 social posts','2 faceless videos, up to 30s each','2-week content calendar','1 language and 2 revision rounds']],
 ['Premium','50,000','For a launch with enquiry support.',['Everything in Standard','2 additional 30s videos','Browser voice assistant pilot with up to 15 FAQs','One lead routing workflow and a team walkthrough']]
]
const modal=$('dialog'), form=$('#enquiry'),select=$('#service')
services.forEach(([key,name,title],i)=>{
 $('.strip')?.insertAdjacentHTML('beforeend','<button data-index="'+i+'" aria-haspopup="dialog">'+icon(key)+name+'</button>')
 select.add(new Option(title,title))
})
function openItem(i,work){
 const [key,name,title,desc,scope,sample,sub,idea]=services[i]
 $('#detail').innerHTML='<img src="project-'+i+'.webp" alt=""><div><div class="label">'+(work?'Creative concept':name)+'</div><h3 id="modal-title">'+(work?sample:title)+'</h3><p>'+(work?idea:desc)+'</p><p class="scope">'+scope+'</p><a class="btn main" href="#contact">Discuss this service</a></div>'
 $('#detail a').onclick=event=>{modal.close();goToEnquiry(event,'call',title)}
 modal.showModal()
 modal.scrollTop=0
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal && !e.target.closest('#detail')){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
document.addEventListener('click',e=>{const item=e.target.closest('[data-index]');if(item)openItem(+item.dataset.index,!!item.closest('#gallery'))})
function toggle(a,b,v){$(a).setAttribute('aria-pressed',!v);$(b).setAttribute('aria-pressed',v)}
function showDemos(v){
 if(!$('#gallery'))return
 toggle('#creative','#demos',v)
 $('#gallery').innerHTML=v?demos.map(([id,title,hi,type],i)=>'<a href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener" data-demo="'+i+'" class="tile demo"><div class="pic video-preview" data-video-id="'+id+'"><img src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" loading="lazy" alt="'+title+' video preview">'+icon('play')+'<span class="video-fallback">Watch demo on YouTube</span></div><b>'+title+'</b><span>'+type+'</span></a>').join(''):services.map((s,i)=>'<button class="tile" data-index="'+i+'" aria-haspopup="dialog"><div class="pic"><img src="project-'+i+'.webp" alt=""></div><b>'+s[5]+'</b><span>'+s[6]+'</span></button>').join('')
}
showDemos(new URLSearchParams(location.search).get('view')!=='creative')
if($('#creative'))$('#creative').onclick=()=>showDemos(false)
if($('#demos'))$('#demos').onclick=()=>showDemos(true)
plans.forEach(([name,amount,who,items],i)=>{
 const option=name+' · ₹'+amount
 select.add(new Option(option,option))
 const card=document.createElement('article')
 card.innerHTML='<h3>'+name+'</h3><strong>₹'+amount+'</strong><p>'+who+'</p><ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul><a href="#contact" class="btn '+(i===1?'main':'outline')+'">Get a '+name+' quote</a>'
 card.querySelector('a').onclick=event=>goToEnquiry(event,'quote',option)
 $('.plans')?.append(card)
})
let requestType='call'
const statusEl=$('#status'),draft=$('#draft'),date=form.elements.date
const ask=(en,hi)=>document.documentElement.lang==='hi'?hi:en
const intentCopy={
 call:{title:['Request a free consultation','मुफ़्त सलाह के लिए अनुरोध'],desc:['Tell us what you would like to discuss and choose a convenient time.','अपनी ज़रूरत बताएं और सुविधाजनक समय चुनें।'],service:['Service or package (optional)','सेवा या पैकेज (वैकल्पिक)'],when:['Preferred call time (IST) · optional','कॉल का पसंदीदा समय (IST) · वैकल्पिक'],brief:['What would you like to discuss?','आप किस बारे में बात करना चाहते हैं?'],placeholder:['Your question or business challenge','अपना सवाल या बिज़नेस की समस्या लिखें'],cta:['Request free call','फ्री कॉल का अनुरोध करें']},
 demo:{title:['Book a product demo','प्रोडक्ट डेमो का अनुरोध'],desc:['Choose the solution you want to see and how you prefer to view the demo.','जिस समाधान का डेमो चाहिए और डेमो का तरीका चुनें।'],service:['Which solution would you like to see?','कौन-सा समाधान देखना चाहते हैं?'],when:['Preferred demo time (IST) · optional','डेमो का पसंदीदा समय (IST) · वैकल्पिक'],brief:['What should we demonstrate?','डेमो में आप क्या देखना चाहते हैं?'],placeholder:['Example: appointment booking, invoice generation or workflow automation','उदाहरण: अपॉइंटमेंट, इनवॉइस या वर्कफ़्लो'],cta:['Request demo','डेमो का अनुरोध करें']},
 quote:{title:['Request a project quote','प्रोजेक्ट का कोटेशन मांगें'],desc:['Describe the scope, approximate budget and delivery timeline. We’ll confirm pricing separately.','काम, अनुमानित बजट और समयसीमा बताएं। कीमत अलग से तय होगी।'],service:['Service or project type','सेवा या प्रोजेक्ट का प्रकार'],when:['Preferred call time (IST) · optional','कॉल का पसंदीदा समय (IST) · वैकल्पिक'],brief:['Describe your project requirements','अपने प्रोजेक्ट की ज़रूरतें बताएं'],placeholder:['Deliverables, integrations, expected outcome and special requirements','डिलीवरी, इंटीग्रेशन और अपेक्षित परिणाम'],cta:['Request quote','कोटेशन का अनुरोध करें']}
}
function renderIntent(){
 const copy=intentCopy[requestType];form.dataset.intent=requestType;
 for(const [id,field] of [['intentTitle','title'],['intentDesc','desc'],['serviceLabel','service'],['whenLabel','when'],['briefLabel','brief'],['directSubmit','cta']]){const el=$('#'+id);if(el)el.textContent=ask(...copy[field])}
 form.elements.brief.placeholder=ask(...copy.placeholder)
 for(const [id,active] of [['demoOptions',requestType==='demo'],['quoteOptions',requestType==='quote']]){const block=$('#'+id);if(block){block.hidden=!active;block.querySelectorAll('select').forEach(el=>el.disabled=!active)}}
}
function intentDetails(){
 return [['demoFormat','Demo format','डेमो का तरीका'],['budget','Budget','बजट'],['timeline','Timeline','समयसीमा']].flatMap(([name,en,hi])=>{const field=form.elements[name];return field&&!field.disabled&&field.value?[ask(en,hi)+': '+field.value]:[]})
}
function updateHint(){
 draft.hidden=true
 draft.value=''
 statusEl.textContent=ask('For WhatsApp or email, press Send in the app.','WhatsApp या ईमेल से भेजने के लिए ऐप में Send दबाएं।')+(requestType==='quote'?'':ask(' We’ll confirm the time separately.',' समय हमारी तरफ से जवाब आने पर तय होगा।'))
}
function choose(type,choice){
 if(form.getAttribute?.('aria-busy')==='true')return
 requestType=type
 for(const id of ['call','demo','quote'])$('#'+id).setAttribute('aria-pressed',String(type===id))
 $('#when').hidden=date.disabled=type==='quote'
 if(choice!==undefined)select.value=choice
 renderIntent()
 updateHint()
}
for(const type of ['call','demo','quote'])$('#'+type).onclick=()=>choose(type)
renderIntent()
function goToEnquiry(event,type,choice){
 if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
 event.preventDefault()
 choose(type,choice)
 menu(false)
 if(location.hash!=='#contact')location.hash='contact'
 form.scrollIntoView({block:'start',behavior:'instant'})
 form.focus({preventScroll:true})
}
document.querySelectorAll('.intro .main').forEach(a=>a.onclick=event=>goToEnquiry(event,'call','Help me choose'))
function minDate(){date.min=new Date(Date.now()+331*60000).toISOString().slice(0,16)}
minDate();date.onfocus=minDate
const phone=form.elements.phone
function validatePhone(){
 const t=phone.value.trim()
 const ok=!t||(/^\+?[0-9 ()-]+$/.test(t)&&/^\d{7,15}$/.test(t.replace(/\D/g,'')))
 phone.setCustomValidity(ok?'':ask('Enter a phone number with 7 to 15 digits or leave it blank.','7 से 15 अंकों का फोन नंबर डालें या खाली छोड़ दें।'))
}
phone.oninput=validatePhone
form.addEventListener('input',updateHint)
form.onsubmit=async e=>{
 e.preventDefault()
 minDate()
 validatePhone()
 if(!form.reportValidity())return
 const channel=e.submitter?.value||'whatsapp'
 if(channel==='direct'){updateHint();return sendDirect()}
 const intent={quote:ask('a quote','कोटेशन'),call:ask('a free consultation','फ्री सलाह'),demo:ask('a demo','डेमो')}[requestType]
 const client=form.elements.person.value.trim()
 const msg=[ask('Hello अGyan360, I’m '+client+'. I’d like '+intent+'.','नमस्ते अGyan360, मेरा नाम '+client+' है। मुझे '+intent+' चाहिए।'),
 ask('Interest: ','सेवा: ')+select.selectedOptions[0].textContent,
 ...['phone','email','industry'].map(key=>form.elements[key].value.trim()?key+': '+form.elements[key].value.trim():''),
 ...intentDetails(),
 !date.disabled&&date.value?ask('Preferred time: ','पसंदीदा समय: ')+date.value.replace('T',' ')+' IST':'',form.elements.brief.value.trim()].filter(Boolean).join('\n')
 updateHint()
 if(channel==='copy'){
  try{
   await navigator.clipboard.writeText(msg)
   statusEl.textContent=ask('Enquiry copied. Paste it into your message and send it.','मैसेज कॉपी हो गया है। इसे पेस्ट करके भेजें।')
  }catch{
   draft.value=msg;draft.hidden=false;draft.focus();draft.select()
   statusEl.textContent=ask('Select and copy the message above.','ऊपर का मैसेज चुनकर कॉपी करें।')
  }
  return
 }
 const email=channel==='email'
 const url=email?'mailto:agyan24x7@gmail.com?subject='+encodeURIComponent('अGyan360 | '+intent)+'&body='+encodeURIComponent(msg):'https://wa.me/919307481211?text='+encodeURIComponent(msg)
 const link=document.createElement('a')
 link.href=url
 link.rel='noopener noreferrer'
 if(!email)link.target='_blank'
 link.textContent=email?ask('Reopen email','ईमेल फिर खोलें'):ask('Reopen WhatsApp','WhatsApp फिर खोलें')
 statusEl.replaceChildren(ask('Press Send in the app. If it doesn’t open, use Copy enquiry. ','ऐप में Send दबाएं। ऐप न खुले तो मैसेज कॉपी करें। '),link)
 link.click()
}

function menu(on){$('nav').classList.toggle('show',on);$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('show'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu,nav'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('show')){menu(false);$('#menu').focus()}})
