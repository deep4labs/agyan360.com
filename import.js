const catalogue=[...document.querySelectorAll('#catalog .catalog-grid article')]
const categories=['Voice & assistants','Business systems','Operations','Content & training','All services']
const grouping=[0,0,0,1,1,1,2,2,3,3,3,3]
const filters=document.createElement('div')
filters.className='filters'
const catalogGrid=$('#catalog .catalog-grid')
if(catalogGrid)catalogGrid.before(filters)
function filterCatalogue(i){
 catalogue.forEach(el=>{const action=el.querySelector('[data-solution]');const originalIndex=Number(action?.dataset.solution);el.hidden=i!==4&&grouping[originalIndex]!==i})
 const secondary=$('#moreServices');if(secondary)secondary.hidden=!catalogue.some(el=>el.classList.contains('text-service')&&!el.hidden)
 Array.from(filters.children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
}
categories.forEach((name,i)=>{
 const b=document.createElement('button')
 b.textContent=name
 b.onclick=()=>filterCatalogue(i)
 filters.append(b)
})
filterCatalogue(4)
const extra=document.createElement('optgroup')
extra.label='Service catalogue'
select.append(extra)
const catalogueOptions=['AI Voice Agents','WhatsApp Assistants','Personal AI Agents','CRM Automation','ERP & Integrations','Invoicing & Billing','Document & Data Workflows','Support & HR Workflows','Faceless Channels','AI Ads, Reels & Videos','Content Operations','Masterclasses & Training']
for(const title of catalogueOptions)extra.append(new Option(title,title))
catalogue.forEach(el=>{const title=el.querySelector('h3').textContent;el.querySelector('[data-solution]').onclick=event=>goToEnquiry(event,'demo',title)})
extra.append(new Option('Business Workflow Automation','Business Workflow Automation'))
if($('#workflow'))$('#workflow').onclick=event=>goToEnquiry(event,'call','Business Workflow Automation')
const billingEnquiry=$('[data-billing-enquiry]');if(billingEnquiry)billingEnquiry.onclick=event=>goToEnquiry(event,'demo','Invoicing & Billing')
for(const label of ['Restaurant QR Ordering','School Admission Assistant'])extra.append(new Option(label,label))
const taskInputs=['taskCount','taskMinutes','workDays','autoPercent'].map(id=>$('#'+id))
function refreshTime(){
 if(taskInputs.some(el=>!el))return
 const [count,mins,days,percent]=taskInputs.map(el=>el.valueAsNumber)
 const amount=count*mins*days*percent/100
 const valid=taskInputs.every(el=>el.value!==''&&el.validity.valid)&&Number.isFinite(amount)
 $('#autoValue').textContent=percent+'%'
 $('#hoursSaved').textContent=valid?(amount/60).toFixed(1)+(hindi?' घंटे':' hrs'):'—'
 $('#minutesSaved').textContent=valid?Math.round(amount).toLocaleString('en-IN')+(hindi?' मिनट प्रति माह':' minutes per month'):(hindi?'सही संख्या भरें। महीने में 1 से 31 दिन तक चुनें।':'Enter valid numbers and 1 to 31 working days.')
}
taskInputs.forEach(el=>{if(el)el.oninput=refreshTime})
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-demo]')
 if(!trigger||trigger.matches('a[href]'))return
 const videoIndex=Number(trigger.dataset.demo)
 const [id,title,,desc]=demos[videoIndex]
 const link='https://www.youtube.com/watch?v='+id
 $('#detail').innerHTML='<div class="videohead"><div class="label">Automation demo</div><h3 id="modal-title">'+title+'</h3><iframe title="'+title+'" src="https://www.youtube-nocookie.com/embed/'+id+'" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><p>'+desc+'</p><a class="textlink" href="'+link+'" target="_blank" rel="noopener">Watch on YouTube</a><a class="btn main demo-request" href="#contact">Request a demo</a></div>'
 const subject=['AI Voice Agents','Invoicing & Billing','Restaurant QR Ordering','School Admission Assistant'][videoIndex]
 $('#detail .demo-request').onclick=event=>{modal.close();goToEnquiry(event,'demo',subject)}
 renderLanguage($('#detail'))
 modal.showModal();modal.scrollTop=0
})
modal.onclose=()=>{if(!modal.open)$('#detail').replaceChildren()}
let hindi=false
const dictionary={"Practical AI systems for growing businesses":"बढ़ते बिज़नेस के लिए काम के AI सिस्टम","Demo Videos":"डेमो वीडियो","Services":"सेवाएँ","Who We Help":"किनके लिए","How It Works":"कैसे काम करता है","About":"हमारे बारे में","Book a Demo":"डेमो बुक करें","AI THAT WORKS BEHIND THE SCENES":"आपके बिज़नेस के लिए पर्दे के पीछे काम करने वाला AI","We build practical AI voice and automation systems that help businesses across industries respond faster, organise bookings and stay connected — even after working hours.":"हम विभिन्न उद्योगों के व्यवसायों के लिए ऐसे AI Voice और Automation सिस्टम बनाते हैं, जो तेज़ जवाब देने, बुकिंग व्यवस्थित करने और काम के घंटों के बाद भी जुड़े रहने में मदद करते हैं।","Book a free demo":"मुफ़्त डेमो बुक करें","Explore solutions":"समाधान देखें","SYSTEM ONLINE":"सिस्टम ऑनलाइन","YOUR AI RECEPTIONIST":"आपका AI रिसेप्शनिस्ट","Listening · Understanding · Booking":"सुनना · समझना · बुकिंग करना","INCOMING CALL":"आने वाली कॉल","Patient enquiry":"मरीज़ की पूछताछ","APPOINTMENT":"अपॉइंटमेंट","Details captured":"जानकारी दर्ज","ONE CONNECTED WORKFLOW":"एक जुड़ा हुआ वर्कफ़्लो","DESIGNED FOR PEOPLE-LED BUSINESSES":"लोगों से सीधे जुड़े बिज़नेस के लिए","LESS MANUAL FOLLOW-UP. MORE MEANINGFUL CONVERSATIONS.":"कम मैन्युअल फॉलो-अप। ज़्यादा सार्थक बातचीत।","Hindi · English · Hinglish":"हिंदी · English · Hinglish","Built for your workflow":"आपके वर्कफ़्लो के अनुसार","Human handoff when needed":"ज़रूरत पर इंसान तक पहुँचे","WHAT WE BUILD":"हम क्या बनाते हैं","Start with one everyday business problem. We’ll shape a practical solution around the way your team already works.":"अपने बिज़नेस की एक रोज़मर्रा की समस्या से शुरुआत करें। हम आपकी टीम के काम करने के तरीके के अनुसार व्यावहारिक समाधान तैयार करेंगे।","AI Voice Receptionist":"AI Voice Receptionist","Answers incoming calls, handles common questions, captures details and helps schedule appointments — around the clock.":"आने वाली कॉल उठाता है, सामान्य सवालों के जवाब देता है, जानकारी दर्ज करता है और अपॉइंटमेंट तय करने में मदद करता है — 24×7।","Explore voice solutions":"Voice समाधान जानें","WhatsApp Booking Assistant":"WhatsApp Booking Assistant","Responds to enquiries, shares approved information and collects booking details through a familiar channel.":"पूछताछ का जवाब देता है, स्वीकृत जानकारी साझा करता है और WhatsApp पर बुकिंग की जानकारी लेता है।","Make enquiries easier":"पूछताछ आसान करें","AI Ads & Video Content":"AI Ads और Video Content","Scroll-stopping ad creatives, reels, short videos and business promos designed around your message.":"आपके संदेश के अनुसार आकर्षक Ad Creatives, Reels, Short Videos और Business Promo तैयार करते हैं।","Create better content":"बेहतर कंटेंट बनाएँ","Business Workflow Automation":"Business Workflow Automation","Connect forms, spreadsheets, calendars and notifications so repetitive admin tasks move with less manual effort.":"Forms, Spreadsheets, Calendars और Notifications को जोड़कर बार-बार होने वाले प्रशासनिक काम आसान बनाते हैं।","Simplify your workflow":"वर्कफ़्लो आसान करें","WHO WE HELP":"हम किनकी मदद करते हैं","Different industries have different repetitive tasks. We map the workflow first, then choose the right automation.":"हर टीम की चुनौतियाँ अलग हैं। लक्ष्य एक है: सही जवाब, बेहतर फॉलो-अप और हर पूछताछ को महत्व देना।","For Clinics & Doctors":"क्लिनिक और डॉक्टरों के लिए","Let patients reach you without depending on a free moment at the front desk.":"मरीज़ों की कॉल का जवाब देने के लिए रिसेप्शन पर खाली समय का इंतज़ार न करना पड़े।","Handle calls during rush hours and after closing":"व्यस्त समय और क्लिनिक बंद होने के बाद भी कॉल संभालें","Capture patient details and appointment requests":"मरीज़ की जानकारी और अपॉइंटमेंट रिक्वेस्ट दर्ज करें","Escalate medical or urgent questions to staff":"मेडिकल या ज़रूरी सवाल स्टाफ तक पहुँचाएँ","See a clinic demo":"क्लिनिक डेमो देखें","For Schools":"स्कूलों के लिए","Give parents clear answers and make sure admission enquiries don’t get lost in the rush.":"अभिभावकों को स्पष्ट जानकारी दें और एडमिशन की पूछताछ को व्यस्तता में खोने न दें।","Answer common admission and timing questions":"एडमिशन और समय से जुड़े सामान्य सवालों के जवाब","Collect parent details in an organised sheet":"अभिभावकों की जानकारी व्यवस्थित Sheet में दर्ज करें","Support campus visit requests and follow-ups":"कैंपस विज़िट और फॉलो-अप में मदद करें","See a school demo":"स्कूल डेमो देखें","Expanding next":"आगे जिनके लिए","Real estate · Retail · Restaurants · Professional services · Logistics · Manufacturing · Creators":"कोचिंग सेंटर · सैलून · स्थानीय सर्विस बिज़नेस","HOW IT WORKS":"यह कैसे काम करता है","A simple, connected process. Your team stays in control while routine conversations and follow-ups become easier to manage.":"एक सरल और जुड़ी हुई प्रक्रिया। रोज़मर्रा की बातचीत और फॉलो-अप आसान होते हैं, जबकि नियंत्रण आपकी टीम के पास रहता है।","Discuss your workflow":"अपना वर्कफ़्लो समझाएँ","A call or message arrives":"कॉल या मैसेज आता है","A customer, patient or parent reaches your business by phone or WhatsApp.":"ग्राहक, मरीज़ या अभिभावक फोन या WhatsApp से आपसे संपर्क करते हैं।","CONNECT":"कनेक्ट","The assistant responds":"Assistant जवाब देता है","It follows your approved information, asks relevant questions and understands the request.":"यह आपकी स्वीकृत जानकारी के आधार पर जवाब देता है, ज़रूरी सवाल पूछता है और अनुरोध समझता है।","RESPOND":"जवाब","Details are organised":"जानकारी व्यवस्थित होती है","Enquiry details can be sent to a Google Sheet or your chosen system for your team.":"पूछताछ की जानकारी आपकी टीम के लिए Google Sheet या चुने हुए सिस्टम में भेजी जा सकती है।","CAPTURE":"दर्ज","Booking or follow-up moves forward":"बुकिंग या फॉलो-अप आगे बढ़ता है","Where configured, appointment requests, calendar entries and staff notifications are triggered.":"सेटअप के अनुसार अपॉइंटमेंट रिक्वेस्ट, Calendar Entry और स्टाफ नोटिफिकेशन शुरू होते हैं।","FOLLOW THROUGH":"आगे बढ़ें","ABOUT अGyan360":"अGyan360 के बारे में","अGyan360 brings together AI automation, voice agents and digital content to solve everyday business challenges. We focus on tools that serve a clear purpose — helping teams respond, organise and communicate better.":"अGyan360, AI Automation, Voice Agents और Digital Content को एक साथ लाकर बिज़नेस की रोज़मर्रा की चुनौतियों का समाधान करता है। हमारा ध्यान ऐसे टूल्स पर है जिनका स्पष्ट उद्देश्य हो — टीम को बेहतर जवाब देने, जानकारी व्यवस्थित करने और संवाद करने में मदद मिले।","Problem-first thinking":"पहले समस्या को समझना","Practical implementation":"व्यावहारिक समाधान","Human support stays central":"इंसानी सहयोग सबसे अहम","LET’S MAKE WORK FLOW BETTER":"काम को थोड़ा और आसान बनाएँ","Get your free demo":"मुफ़्त डेमो लें","SEE THE AUTOMATION IN ACTION":"ऑटोमेशन को काम करते हुए देखें","Explore how अGyan360 solutions can help clinics, businesses, restaurants and schools handle repetitive work.":"देखें कि अGyan360 के समाधान क्लिनिक, बिज़नेस, रेस्टोरेंट और स्कूल के रोज़मर्रा के दोहराए जाने वाले काम कैसे आसान कर सकते हैं।","Doctor & Clinic Assistant":"डॉक्टर और क्लिनिक असिस्टेंट","AI-powered call handling and appointment enquiry support.":"AI आधारित कॉल रिस्पॉन्स और अपॉइंटमेंट पूछताछ सहायता।","AI Invoice Generation":"AI इनवॉइस जनरेशन","Create and manage business invoices with a simpler workflow.":"आसान वर्कफ़्लो के साथ बिज़नेस इनवॉइस तैयार करें और मैनेज करें।","Restaurant QR Ordering":"रेस्टोरेंट QR ऑर्डरिंग","Let customers scan, browse the menu and place orders digitally.":"ग्राहक QR स्कैन करके मेन्यू देखें और डिजिटल तरीके से ऑर्डर दें।","School Admission Assistant":"स्कूल एडमिशन असिस्टेंट","Organise admission enquiries and help teams follow up faster.":"एडमिशन पूछताछ व्यवस्थित करें और टीम को तेज़ी से फॉलो-अप करने में मदद दें।","START A CONVERSATION":"बातचीत शुरू करें","Tell us what is slowing your team down. We’ll discuss whether voice AI, automation or content support makes sense for your business.":"बताइए कि आपके काम में कहाँ रुकावट आ रही है। हम समझेंगे कि Voice AI, Automation या Content Support में से क्या आपके बिज़नेस के लिए सही रहेगा।","EMAIL":"ईमेल","CALL / WHATSAPP":"कॉल / WHATSAPP","DEMO REQUEST":"डेमो रिक्वेस्ट","Required fields":"ज़रूरी जानकारी","Your name":"आपका नाम","Phone number":"फोन नंबर","I am a":"मैं हूँ","Select":"चुनें","Clinic / Doctor":"क्लिनिक / डॉक्टर","School":"स्कूल","Other business":"अन्य बिज़नेस","What would you like help with?":"आपको किस काम में मदद चाहिए?","Choose a solution":"समाधान चुनें","Workflow Automation":"Workflow Automation","Not sure yet":"अभी तय नहीं","A little about your requirement (optional)":"अपनी ज़रूरत के बारे में बताएँ (वैकल्पिक)","Request a free demo":"मुफ़्त डेमो के लिए भेजें","Your enquiry will be recorded if the lead system is available, or prepared in WhatsApp. A demo time is confirmed separately.":"Lead system उपलब्ध होने पर enquiry दर्ज होगी, अन्यथा WhatsApp में तैयार होगी। डेमो का समय अलग से तय किया जाएगा।","AI automation, voice agents and digital content — built around real business needs.":"AI Automation, Voice Agents और Digital Content — वास्तविक बिज़नेस ज़रूरतों के अनुसार।","EXPLORE":"जानें","Industries":"इंडस्ट्री","GET STARTED":"शुरुआत करें","Book a demo":"डेमो बुक करें","How it works":"कैसे काम करता है","BACK TO TOP":"ऊपर जाएँ","All rights reserved.":"सर्वाधिकार सुरक्षित।","Inbound calls, FAQs, lead qualification, appointment requests and call summaries.":"कॉल पर आम सवालों के जवाब, ग्राहक की जरूरत समझना, अपॉइंटमेंट की रिक्वेस्ट और बातचीत का सार।","Enquiries, bookings, reminders, follow-ups and customer support.":"पूछताछ, बुकिंग, रिमाइंडर, फॉलो-अप और ग्राहक सहायता।","Research, reminders, task assistance and organised daily workflows.":"रिसर्च, रिमाइंडर और रोज के काम मैनेज करने में मदद।","Lead capture, assignment, pipeline updates and follow-up sequences.":"लीड दर्ज करें, सही टीम को सौंपें और फॉलो-अप का रिकॉर्ड रखें।","Connect business tools, synchronise records and reduce duplicate entry.":"बिजनेस टूल जोड़ें ताकि एक ही जानकारी बार-बार भरनी न पड़े।","Invoice workflows, payment reminders, collections and status tracking.":"इनवॉइस बनाएं, पेमेंट की याद दिलाएं और बकाया रकम का रिकॉर्ड रखें।","Form processing, document extraction, data entry and approvals.":"फॉर्म से जानकारी निकालने, डेटा एंट्री और अप्रूवल के काम आसान बनाएं।","Internal requests, employee FAQs, ticket routing and routine support.":"कर्मचारियों के सवालों, अनुरोधों और सपोर्ट टिकट को सही टीम तक पहुंचाएं।","AI-assisted YouTube and Instagram planning and production workflows.":"YouTube और Instagram के लिए बिना कैमरे पर आए कंटेंट की प्लानिंग और प्रोडक्शन।","Ad creatives, short videos, promos and campaign variations.":"ऐड, शॉर्ट वीडियो, प्रोमो और कैंपेन के अलग-अलग वर्जन।","Calendars, captions, repurposing and publishing support.":"कंटेंट कैलेंडर, कैप्शन और एक ही कंटेंट को अलग-अलग प्लेटफॉर्म पर पब्लिश करने में मदद।","Practical AI learning sessions, including Claude Champion Masterclass.":"काम के उदाहरणों के साथ AI सीखें। इसमें Claude Champion Masterclass भी शामिल है।"}
Object.assign(dictionary,{
 'Home':'होम','Industries':'इंडस्ट्री','Portfolio':'पोर्टफोलियो','Pricing':'कीमत','About':'हमारे बारे में','Let’s Talk':'बात करें',
 'AI Creative & Automation Studio':'AI क्रिएटिव और ऑटोमेशन स्टूडियो','Creative AI for':'आपके ब्रांड के लिए','bold brands.':'क्रिएटिव AI।',
 'AI ads and videos for Indian businesses. Voice and WhatsApp assistants to answer questions, organise bookings and follow up after hours.':'भारतीय बिजनेस के लिए AI ऐड और वीडियो। वॉइस और WhatsApp असिस्टेंट जो काम के बाद भी सवालों के जवाब, बुकिंग और फॉलो-अप में मदद करें।',
 'Book a Free Consultation':'फ्री सलाह लें','View Our Work':'हमारा काम देखें','AI business solutions':'बिजनेस के लिए AI','Explore our':'देखें हमारी','services.':'सेवाएं।','work.':'पेशकश।',
 'Start with one task. Choose a service to discuss a demo with us.':'एक काम से शुरुआत करें। डेमो के लिए अपनी जरूरत की सेवा चुनें।',
 'Voice & assistants':'वॉइस और असिस्टेंट','Business systems':'बिजनेस सिस्टम','Operations':'रोज के काम','Content & training':'कंटेंट और ट्रेनिंग','All services':'सभी सेवाएं','Request a demo':'डेमो की रिक्वेस्ट करें',
 'We confirm tools, integrations, timelines and third-party charges with you before implementation.':'काम शुरू करने से पहले हम आपके साथ टूल, इंटीग्रेशन, समय और बाहरी सेवाओं का खर्च तय करते हैं।',
 'Who we help':'हम किसके साथ काम करते हैं','Every enquiry':'हर पूछताछ','matters.':'जरूरी है।','Watch the demo':'डेमो देखें','More industries we serve':'अन्य इंडस्ट्री','How an enquiry reaches your team':'ग्राहक की बात आपकी टीम तक कैसे पहुंचती है',
 'Creative concepts':'क्रिएटिव सैंपल','Automation demos':'ऑटोमेशन डेमो','Automation demo':'ऑटोमेशन डेमो','Watch on YouTube':'YouTube पर देखें',
 'About अGyan360':'अGyan360 के बारे में','From first look':'पहले ऐड से','to':'लेकर','first call.':'पहली कॉल तक।',
 'अGyan360 is a proprietorship based in NCR, India. We build AI agents, automate business workflows and create digital content. We write in English, Hindi and Hinglish, so the message in your ad can carry through to the first customer conversation.':'अGyan360 भारत के NCR में स्थित एक प्रोपराइटरशिप है। हम AI एजेंट बनाते हैं, रोज के काम ऑटोमेट करते हैं और हिंदी, अंग्रेजी व हिंग्लिश में डिजिटल कंटेंट तैयार करते हैं।',
 'You approve the script, see the creative and test the replies before launch. When a question needs a person, we design a handoff to your team.':'लॉन्च से पहले आप स्क्रिप्ट और डिजाइन देखकर जवाब टेस्ट कर सकते हैं। जरूरत पड़ने पर ग्राहक की बात आपकी टीम तक पहुंचाने का इंतजाम भी करते हैं।','More about अGyan360':'अGyan360 के बारे में और जानें',
 'How we work':'हम कैसे काम करते हैं','Discovery call':'पहली बातचीत','Plan & quote':'प्लान और खर्च','Create & test':'काम और टेस्टिंग','Delivery':'डिलीवरी',
 'Tell us what you sell, who buys it and where enquiries get stuck.':'अपना काम, अपने ग्राहक और उनकी पूछताछ में आने वाली दिक्कत बताएं।','Review a creative direction, delivery dates and an itemised quote.':'डिजाइन, डिलीवरी की तारीख और हर काम का खर्च देखें।','Review drafts or try a working prototype. Share feedback before sign-off.':'सैंपल देखें या प्रोटोटाइप आजमाएं और मंजूरी से पहले सुझाव दें।','Receive final files, setup notes and a walkthrough with your team.':'फाइनल फाइलें और सेटअप की जानकारी पाएं। टीम को इस्तेमाल का तरीका समझाएं।',
 'Time calculator':'समय का हिसाब','How much time':'आपका कितना समय','could you':'','save?':'बच सकता है?',
 'Estimate how much routine work you could automate each month. Actual savings depend on exceptions, checks and setup.':'अंदाजा लगाएं कि ऑटोमेशन से हर महीने कितना समय बच सकता है। असली बचत सेटअप, जांच और अलग मामलों पर निर्भर करेगी।',
 'Tasks per day':'एक दिन में कितनी बार','Minutes per task':'हर बार कितने मिनट','Working days per month':'महीने में काम के दिन','Share automated':'कितना काम ऑटोमेट होगा','Discuss your workflow':'अपने काम पर बात करें',
 'Project pricing':'प्रोजेक्ट की कीमत','Choose your':'अपना','package.':'पैकेज चुनें।','Estimated one-time fees in INR. We’ll confirm the scope and price with you before work starts.':'ये एक बार की अनुमानित फीस हैं। काम शुरू करने से पहले हम आपके साथ काम और कीमत तय करेंगे।',
 'For a founder testing one offer.':'एक ऑफर आजमाने के लिए।','For a team launching a campaign.':'नया कैंपेन शुरू करने के लिए।','For a launch with enquiry support.':'लॉन्च और ग्राहक सहायता के लिए।',
 'Get a Basic quote':'Basic की कीमत पूछें','Get a Standard quote':'Standard की कीमत पूछें','Get a Premium quote':'Premium की कीमत पूछें','How we estimate project fees':'फीस का हिसाब कैसे लगा है',
 'Get in touch':'संपर्क करें','Let’s talk about':'बात करें','your project.':'अपने प्रोजेक्ट पर।','Request a free demo, consultation or quote. Share your brief on WhatsApp and we’ll confirm the next step with you.':'फ्री डेमो, सलाह या कीमत जानने के लिए WhatsApp पर अपनी जरूरत भेजें। समय अलग से तय होगा।',
 'Free consultation':'फ्री सलाह','Get a free quote':'कीमत जानें','Phone (optional)':'फोन (वैकल्पिक)','Email (optional)':'ईमेल (वैकल्पिक)','Industry':'इंडस्ट्री','Choose your industry':'अपनी इंडस्ट्री चुनें','Service or package':'सेवा या पैकेज','Help me choose':'चुनने में मदद चाहिए','Project brief':'अपने काम के बारे में बताएं','Preferred call time (IST) · optional':'कॉल का समय (IST) · वैकल्पिक','Continue to WhatsApp':'WhatsApp पर जाएं','Chat on Telegram':'Telegram पर चैट करें','I agree that अGyan360 may contact me about this enquiry.':'इस पूछताछ के लिए अGyan360 मुझसे संपर्क कर सकता है।','Privacy Policy':'प्राइवेसी पॉलिसी','Discuss this service':'इस सेवा पर बात करें','Back to top':'ऊपर जाएं','How it works':'यह कैसे काम करता है',
 'Review and send the message in WhatsApp. Your slot is confirmed only after we reply.':'WhatsApp में मैसेज पढ़कर भेजें। हमारे जवाब के बाद ही समय पक्का होगा।','Review and send the message in WhatsApp.':'WhatsApp में मैसेज पढ़कर भेजें।',
 'Send your message in WhatsApp to complete the request.':'रिक्वेस्ट पूरी करने के लिए WhatsApp में मैसेज भेजें।','Reopen WhatsApp':'WhatsApp फिर खोलें'
})
const originals=new WeakMap()
function renderLanguage(el){
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
 let n
 while(n=walker.nextNode()){
   if(!originals.has(n))originals.set(n,n.nodeValue)
   const original=originals.get(n),key=original.trim()
   if(!key||!Object.hasOwn(dictionary,key))continue
   const value=hindi?original.replace(key,dictionary[key]):original
   if(n.nodeValue!==value)n.nodeValue=value
 }
}
function setLanguage(value){
 hindi=value
 document.documentElement.lang=hindi?'hi':'en-IN'
 renderLanguage(document.body)
 $('#language').lang=hindi?'en':'hi'
 $('#language').textContent=hindi?'English':'हिंदी'
 refreshTime()
 renderIntent()
 updateHint()
}
$('#language').onclick=()=>{
 setLanguage(!hindi)
 try{localStorage.setItem('agyan360-language',hindi?'hi':'en')}catch{}
}
for(const el of [$('#gallery'),$('#detail'),$('#status')].filter(Boolean))new MutationObserver(()=>{if(hindi)renderLanguage(el)}).observe(el,{childList:true})
refreshTime()
if(location.hash==='#demo-videos')$('#portfolio')?.scrollIntoView()

Object.assign(dictionary,{
 'An AI voice receptionist for 24/7 call handling, FAQs, lead qualification, appointment requests and call summaries.':'AI रिसेप्शनिस्ट दिन-रात कॉल संभालता है, आम सवालों के जवाब देता है और अपॉइंटमेंट की रिक्वेस्ट व बातचीत का सार दर्ज करता है।',
 'A WhatsApp booking assistant for enquiries, approved answers, bookings, reminders and follow-ups.':'WhatsApp पर आपकी दी हुई जानकारी से सवालों के जवाब, बुकिंग, रिमाइंडर और फॉलो-अप।',
 'Connect forms, spreadsheets, calendars and notifications with your ERP to keep records in sync and reduce duplicate entry.':'फॉर्म, शीट, कैलेंडर और नोटिफिकेशन को ERP से जोड़ें ताकि एक ही जानकारी बार-बार न भरनी पड़े।',
 '2 static ad concepts in 2 sizes':'2 साइज में 2 ऐड डिजाइन','3 social posts with captions':'कैप्शन के साथ 3 सोशल पोस्ट','1 language and 1 revision round':'1 भाषा और 1 बार बदलाव','4 static ads and 6 social posts':'4 ऐड डिजाइन और 6 सोशल पोस्ट','2 faceless videos, up to 30s each':'30 सेकंड तक के 2 फेसलेस वीडियो','2-week content calendar':'2 हफ्ते का कंटेंट कैलेंडर','1 language and 2 revision rounds':'1 भाषा और 2 बार बदलाव','Everything in Standard':'Standard की सभी सेवाएं','2 additional 30s videos':'30 सेकंड के 2 और वीडियो','Browser voice assistant pilot with up to 15 FAQs':'ब्राउजर में 15 सवालों तक का वॉइस असिस्टेंट पायलट','One lead routing workflow and a team walkthrough':'लीड सही टीम तक भेजने का एक सेटअप और इस्तेमाल की ट्रेनिंग',
 'These are planning estimates, not verified market rates. We’ve allowed ₹1,000 per hour for creative and technical work, including overhead, plus a production allowance. Basic covers 8 hours + ₹2,000. Standard covers 20 hours + ₹5,000. Premium covers 40 hours + ₹10,000.':'ये अनुमान हैं। बाजार के रेट से इनकी पुष्टि नहीं की गई है। काम और सामान्य खर्च के लिए ₹1,000 प्रति घंटे के साथ प्रोडक्शन खर्च जोड़ा है। Basic में 8 घंटे + ₹2,000, Standard में 20 घंटे + ₹5,000 और Premium में 40 घंटे + ₹10,000 शामिल हैं।',
 'Ad spend, ongoing hosting, phone usage, third-party subscriptions and applicable taxes are separate. Additional languages, revisions or integrations are quoted in advance.':'ऐड चलाने, होस्टिंग, फोन, सब्सक्रिप्शन और टैक्स का खर्च अलग है। अतिरिक्त भाषा, बदलाव या इंटीग्रेशन की कीमत पहले बताई जाएगी।'
})

Object.assign(dictionary,{
 'Request a Free Call':'फ्री कॉल की रिक्वेस्ट करें','Free call':'फ्री कॉल','Quote':'कोटेशन','Demo':'डेमो','Copy enquiry':'मैसेज कॉपी करें','Open email':'ईमेल खोलें',
 'Request a free demo, consultation or quote. Use the form, WhatsApp or email and we’ll confirm the next step with you.':'फ्री डेमो, सलाह या कोटेशन के लिए फॉर्म, WhatsApp या ईमेल से अपनी जरूरत भेजें। हम आपसे संपर्क करेंगे।'
})
Object.assign(dictionary,{
 'Contact Us.':'संपर्क करें।','Who we help':'हम किनकी मदद करते हैं','Project pricing.':'प्रोजेक्ट की कीमत।','Explore industries':'उद्योग देखें','Explore packages':'पैकेज देखें','Billing':'बिलिंग','Home':'होम','Portfolio':'पोर्टफोलियो','Invoicing & Billing':'इनवॉइस और बिलिंग','All services':'सभी सेवाएँ','Invoice demo':'इनवॉइस डेमो','Project pricing':'प्रोजेक्ट की कीमत','Watch demo on YouTube':'YouTube पर डेमो देखें',
 'Phone':'फोन','Send enquiry':'पूछताछ भेजें',
 'For direct enquiries, enter your phone and industry. We save your details in Google Sheets to follow up.':'फॉर्म से सीधे भेजने के लिए फोन और इंडस्ट्री भरें। आपसे संपर्क करने के लिए हम जानकारी Google Sheets में सेव करते हैं।'
})
Object.assign(dictionary,{"Smart Receptionist — missed call recovery":"स्मार्ट रिसेप्शनिस्ट — मिस्ड कॉल रिकवरी","School Admission Assistant":"स्कूल एडमिशन असिस्टेंट","Restaurant QR Ordering":"रेस्टोरेंट QR ऑर्डरिंग","AI Invoice Generation":"इनवॉइस जनरेशन","Property Comparison — data workflow":"प्रॉपर्टी तुलना — डेटा वर्कफ़्लो","Property explainer short":"प्रॉपर्टी एक्सप्लेनर शॉर्ट","Property Marketing Assets":"प्रॉपर्टी मार्केटिंग एसेट्स","Smart Clinic / Doctor Receptionist":"स्मार्ट क्लिनिक / डॉक्टर रिसेप्शनिस्ट"})
Object.assign(dictionary,{"Email":"ईमेल","Call us":"कॉल करें","Telegram":"टेलीग्राम","Chat now":"चैट करें","Demo format (optional)":"डेमो का तरीका (वैकल्पिक)","Choose a format":"तरीका चुनें","Online walkthrough":"ऑनलाइन डेमो","Recorded demo":"रिकॉर्डेड डेमो","Estimated budget (optional)":"अनुमानित बजट (वैकल्पिक)","Target timeline (optional)":"समयसीमा (वैकल्पिक)","Select a range":"बजट चुनें","Choose timing":"समय चुनें","Under ₹10,000":"₹10,000 से कम","Above ₹50,000":"₹50,000 से अधिक","Not decided":"अभी तय नहीं","Within 7 days":"7 दिन के अंदर","Within 2–4 weeks":"2–4 सप्ताह में","Within 1–3 months":"1–3 महीने में","Flexible":"लचीला"})
Object.assign(dictionary,{"Service catalogue":"सेवा सूची","See solutions in action.":"समाधान काम करते हुए देखें।","Watch available demos, then choose a solution for your business.":"डेमो देखें और अपने बिज़नेस के लिए समाधान चुनें।","More ways we can help":"मदद के और तरीके","Focused services for the rest of your workflow.":"आपके बाकी कामों के लिए उपयोगी सेवाएँ।"})
try{if(localStorage.getItem('agyan360-language')==='hi')setLanguage(true)}catch{}
if(location.hash==='#contact'&&new URLSearchParams(location.search).get('request')==='demo')choose('demo')
// Only this known public product deep link may initialise the pilot form.
if(location.pathname.endsWith('/contact.html')&&location.hash==='#enquiry'){
 const pilot=new URLSearchParams(location.search)
 if([...pilot].length===2&&pilot.get('intent')==='demo'&&pilot.get('product')==='easybilling'){
  const label='EasyBilling AI 2.0'
  extra.append(new Option(label,label))
  choose('demo',label)
 }
}
