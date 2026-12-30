'use strict';
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.xml':'application/xml'};
const server=http.createServer((req,res)=>{const pathname=new URL(req.url,'http://localhost').pathname;if(!pathname.startsWith('/agyan360.com/')){res.writeHead(404);return res.end()}const rel=pathname.slice('/agyan360.com/'.length)||'index.html';const filename=path.resolve(root,rel);if(!filename.startsWith(root+path.sep)||!fs.existsSync(filename)||!fs.statSync(filename).isFile()){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':mime[path.extname(filename)]||'application/octet-stream'});fs.createReadStream(filename).pipe(res)});
const videoIds=['Sg5fmJ_CFdw','HUd52MZUnUk','OEFj7PTYZuY','eNs0mWO1qos'];
const additionalVideoIds=["WMUfi80_OTg","DNJ2aISxTj0","N8M1_7oeUo8","5o9dYY9yh7w"];
const allVideoIds=[...videoIds,...additionalVideoIds];
let checks=0;
function check(cond,msg){assert.ok(cond,msg);checks++;console.log('PASS',msg)}
async function run(){
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port+'/agyan360.com/';
 const browser=await chromium.launch({headless:true});
 try{
 const desktop=await browser.newContext({viewport:{width:1440,height:900}});
 const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
 const errors=[],posts=[],thumbRequests=[],videoOpens=[];
 const realThumbs=new Map();let screenshotMode=false;
 const shots=path.join(root,'qa-screenshots');fs.mkdirSync(shots,{recursive:true});
 for(const id of allVideoIds){try{const r=await fetch('https://i.ytimg.com/vi/'+id+'/hqdefault.jpg',{signal:AbortSignal.timeout(10000)});const data=Buffer.from(await r.arrayBuffer());if(r.ok&&r.headers.get('content-type')?.includes('image/jpeg')&&data.length>3000)realThumbs.set(id,data)}catch{} }
 console.log('Actual JPEGs for screenshots:',realThumbs.size,'of',allVideoIds.length);
 let mode='match';
 for(const ctx of [desktop,mobile]){
  await ctx.route('**/*',async route=>{const request=route.request(),u=new URL(request.url());if(u.origin===new URL(base).origin)return route.continue();
   if(u.hostname==='i.ytimg.com'){const id=u.pathname.split('/')[2];thumbRequests.push(u.pathname);if(!allVideoIds.includes(id))return route.abort();
    if(screenshotMode&&realThumbs.has(id))return route.fulfill({status:200,contentType:'image/jpeg',body:realThumbs.get(id)});
    if(screenshotMode)return route.abort();
    if(id===videoIds[0])return route.abort();
    return route.fulfill({status:200,contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"><rect width="480" height="360" fill="#25332E"/></svg>'})}
   if(u.hostname==='www.youtube.com'&&u.pathname==='/watch'){videoOpens.push(u.searchParams.get('v'));return route.fulfill({status:200,contentType:'text/html',body:'<title>Mock YouTube tab</title><p>Navigation intercepted by QA.</p>'})}
   if(u.hostname==='script.google.com'){if(request.method()==='POST'){posts.push(JSON.parse(request.postData()));return route.fulfill({status:200,body:'synthetic mock only'})}
    const callback=u.searchParams.get('callback'),id=u.searchParams.get('id');if(mode==='timeout')return route.fulfill({status:200,contentType:'text/javascript',body:'/* no callback: simulate receipt timeout */'});
    return route.fulfill({status:200,contentType:'text/javascript',body:callback+'('+JSON.stringify({ok:true,requestId:mode==='match'?id:'synthetic-mismatch'})+');'})}
   return route.abort();
  });
  ctx.on('page',page=>page.on('pageerror',error=>errors.push(error.message)));
 }
 const page=await desktop.newPage();page.setDefaultTimeout(8000);
 await page.goto(base);
 check(await page.locator('#navigation').isVisible(),'desktop navigation visible');
 check(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor==='rgb(255, 255, 255)'&&getComputedStyle(document.body).color==='rgb(29, 29, 31)'&&getComputedStyle(document.documentElement).colorScheme==='light'),'light white canvas and charcoal text');
 check(await page.locator('#home').evaluate(el=>getComputedStyle(el).backgroundColor==='rgb(245, 245, 247)'),'light gray hero');
 check(await page.locator('.art img').evaluate(async el=>{await el.decode();return el.getAttribute('src')==='hero-natural.webp'&&el.naturalWidth===1536&&el.naturalHeight===1024&&getComputedStyle(el).filter==='none'}),'original hero natural edit loads without CSS filter');
 check(await page.locator('#home .main').first().evaluate(el=>getComputedStyle(el).backgroundColor==='rgb(0, 102, 204)'&&getComputedStyle(el).color==='rgb(255, 255, 255)'),'blue action button on light page');
 check(await page.locator('#menu').isHidden(),'no desktop hamburger');
 check(await page.locator('#home,#services,#catalog,#industries,#portfolio,#about,#calculator,#pricing,#contact').count()===9,'original homepage sections restored');
 check(await page.locator('#catalog .catalog-grid article').count()===12&&await page.locator('#catalog .catalog-grid article:visible').count()>=3,'existing twelve services retained and main catalogue visible');
 check(await page.locator('.contact-methods .contact-method').count()===4,'four compact contact action cards');
 check(await page.locator('.contact-email').getAttribute('href')==='mailto:agyan24x7@gmail.com'&&await page.locator('.contact-phone').getAttribute('href')==='tel:+919307481211'&&await page.locator('.contact-whatsapp').getAttribute('href')==='https://wa.me/919307481211'&&await page.locator('.contact-telegram').getAttribute('href')==='https://t.me/agyan360_bot?start=website','existing contact links unchanged');
 check(await page.locator('#intentTitle').textContent()==='Request a free consultation'&&await page.locator('#when').isVisible()&&await page.locator('#quoteOptions').isHidden()&&await page.locator('#demoOptions').isHidden(),'Free Call displays consultation fields');
 await page.locator('#demo').click();check(await page.locator('#intentTitle').textContent()==='Book a product demo'&&await page.locator('#demoOptions').isVisible()&&await page.locator('#quoteOptions').isHidden()&&await page.locator('#directSubmit').textContent()==='Request demo','Demo displays distinct format and action');
 await page.locator('#quote').click();check(await page.locator('#intentTitle').textContent()==='Request a project quote'&&await page.locator('#quoteOptions').isVisible()&&await page.locator('#when').isHidden()&&await page.locator('#demoOptions').isHidden()&&await page.locator('#directSubmit').textContent()==='Request quote','Quote displays budget/timeline; hides call date');
 check(await page.locator('#directSubmit').evaluate(e=>Number(getComputedStyle(e).fontWeight)>=700),'primary contact button bold');
 await page.locator('#call').click();check(await page.locator('#quoteOptions select').first().isDisabled()&&await page.locator('#demoOptions select').isDisabled(),'hidden fields disabled and not submitted');

 const services=page.locator('nav .nav-item').filter({has:page.locator('a.nav-link[href="services.html"]')});
 const billing=page.locator('nav .nav-item').filter({has:page.locator('a.nav-link[href="billing.html"]')});
 await services.hover();check(await services.locator('.nav-dropdown').isVisible(),'desktop hover opens Services');
 check(await services.locator('.nav-dropdown a').count()===13,'complete service dropdown lists twelve services and explore all');
 await billing.hover();check(await billing.locator('.nav-dropdown').isVisible()&&!(await services.locator('.nav-dropdown').isVisible()),'moving hover changes dropdown');
 await page.mouse.move(5,5);await services.locator('.nav-link').focus();check(await services.locator('.nav-dropdown').isVisible(),'keyboard focus opens menu');
 await page.keyboard.press('Tab');check(await services.locator('.nav-toggle').evaluate(e=>document.activeElement===e),'keyboard reaches dropdown toggle');
 await page.keyboard.press('Escape');check(!(await services.locator('.nav-dropdown').isVisible()),'Escape closes focused dropdown');
 await services.hover();const [detail]=await Promise.all([desktop.waitForEvent('page'),services.locator('a[href="services.html#service-voice-agents"]').click()]);await detail.waitForURL('**/services.html#service-voice-agents');check(await detail.locator('#service-voice-agents').isVisible()&&page.url()===base,'service detail opens a separate tab and preserves home');await detail.close();
 const [billTab]=await Promise.all([desktop.waitForEvent('page'),page.locator('nav a.nav-link[href="billing.html"]').click()]);await billTab.waitForURL('**/billing.html');check(await billTab.locator('#billing').isVisible()&&page.url()===base,'click opens distinct Billing in new tab');await billTab.close();await page.goto(base+'billing.html');
 await page.locator('[data-billing-enquiry]').click();check(await page.locator('#service').inputValue()==='Invoicing & Billing','Billing demo preselects correct enquiry');
 await page.locator('#language').click();check(await page.locator('html').getAttribute('lang')==='hi','Hindi language toggle');
 await page.reload();check(await page.locator('html').getAttribute('lang')==='hi','language preference survives reload');
 await page.locator('#language').click();
 const pages=['index.html','services.html','industries.html','billing.html','portfolio.html','pricing.html','about.html','contact.html'];
 for(const name of pages){const response=await page.goto(base+name);check(response.ok()&&await page.locator('h1').count()===1,name+' loads with a distinct single H1');check(await page.locator('#enquiry').isVisible(),name+' has enquiry form');check((await page.locator('link[rel="canonical"]').getAttribute('href'))==='https://deep4labs.github.io/agyan360.com/'+(name==='index.html'?'':name),name+' canonical URL')}
 for(const hash of ['services','industries','pricing','portfolio']){await page.goto(base+'index.html#'+hash);check(page.url().endsWith('index.html#'+hash)&&await page.locator('#'+hash).isVisible(),'original home #'+hash+' anchor preserved')}
 for(const path of ['index.html','industries.html']){
  await page.goto(base+path);const clinic=page.locator('#industries .casegrid article').filter({hasText:'For Clinics & Doctors'}), school=page.locator('#industries .casegrid article').filter({hasText:'For Schools'});
  for(const [card,id] of [[clinic,videoIds[0]],[school,videoIds[3]]]){const link=card.locator('a.industry-tile');check(await link.count()===1&&await link.getAttribute('href')==='https://www.youtube.com/watch?v='+id&&await link.getAttribute('target')==='_blank'&&(await link.getAttribute('rel')).includes('noopener'),path+' industry matching YouTube card '+id);check(await link.locator('.video-preview img').count()===1,path+' real thumbnail present '+id)}
 }
 for(const path of ['index.html','services.html']){
  await page.goto(base+path);const matches=[["service-voice-agents","WMUfi80_OTg"],["service-crm-automation","eNs0mWO1qos"],["service-erp-integrations","OEFj7PTYZuY"],["service-invoicing-billing","HUd52MZUnUk"],["service-document-workflows","DNJ2aISxTj0"],["service-faceless-channels","N8M1_7oeUo8"],["service-ads-reels-videos","5o9dYY9yh7w"]];
  const order=await page.locator('#catalog .catalog-grid article').evaluateAll(els=>els.map(el=>!!el.querySelector('.service-tile')));check(order.length===12&&order.slice(0,7).every(Boolean)&&order.slice(7).every(x=>!x),path+' video-backed services first and five others below');
  check(await page.locator('#catalog .catalog-grid article:visible').count()===12,path+' default shows all service cards');check(await page.locator('#moreServices').isVisible()&&await page.locator('.catalog-grid .text-service').count()===5,path+' compact secondary list has five services');if(path==='services.html')check(await page.getByRole('heading',{name:'Explore our services.',exact:true}).count()===1,'single Explore our services heading');
  for(const [service,id] of matches){const card=page.locator('#'+service+' a.service-tile');check(await card.count()===1&&await card.getAttribute('href')==='https://www.youtube.com/watch?v='+id&&await card.getAttribute('target')==='_blank'&&(await card.getAttribute('rel')).includes('noopener'),path+' relevant service video '+service);check(await card.locator('.video-preview img').count()===1,path+' service thumbnail '+id)}
  const [voiceVideo]=await Promise.all([desktop.waitForEvent('page'),page.locator('#service-voice-agents a.service-tile').click()]);await voiceVideo.waitForURL('https://www.youtube.com/watch?v=WMUfi80_OTg');check(videoOpens.includes('WMUfi80_OTg'),'service thumbnail opens actual separate YouTube link');await voiceVideo.close();
  await page.locator('#catalog .filters button').filter({hasText:'Voice & assistants'}).click();check(await page.locator('#catalog .catalog-grid article:visible').count()===3,'voice filter still uses stable service identity');await page.locator('#catalog .filters button').filter({hasText:'All services'}).click();
  await page.locator('#service-invoicing-billing [data-solution]').click();check(await page.locator('#service').inputValue()==='Invoicing & Billing','service enquiry mapping remains correct');
 }
 await page.goto(base+'portfolio.html');
 const gallery=page.locator('#gallery');
 await gallery.locator('.video-preview img').last().scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>document.querySelector('.video-preview.thumbnail-failed'));
 check(await gallery.locator('.video-preview').count()===4,'four existing demo cards rendered');
 check(await gallery.locator('.thumbnail-failed .video-fallback').isVisible(),'thumbnail failure shows visible fallback');
 check(thumbRequests.some(x=>x.includes(videoIds[0]+'/hqdefault.jpg'))&&thumbRequests.some(x=>x.includes(videoIds[0]+'/mqdefault.jpg')),'thumbnail failure retries alternate quality');
 const good=gallery.locator('.video-preview').filter({has:page.locator('img[src*="'+videoIds[1]+'"]')});await good.scrollIntoViewIfNeeded();
 await page.waitForFunction(id=>{const img=document.querySelector('img[src*="'+id+'"]');return img?.naturalWidth===480},videoIds[1]);
 check(await good.locator('img').isVisible(),'successful preview image visible');
 for(let i=0;i<4;i++){const a=gallery.locator('[data-demo="'+i+'"]');check(await a.getAttribute('href')==='https://www.youtube.com/watch?v='+videoIds[i]&&await a.getAttribute('target')==='_blank'&&(await a.getAttribute('rel')).includes('noopener'),'approved YouTube link '+i+' opens safely in new tab')}
 const [videoTab]=await Promise.all([desktop.waitForEvent('page'),gallery.locator('[data-demo="0"]').click()]);await videoTab.waitForURL('https://www.youtube.com/watch?v='+videoIds[0]);check(videoOpens.includes(videoIds[0])&&page.url().endsWith('portfolio.html'),'thumbnail fallback still opens direct YouTube tab');await videoTab.close();
 const phone=await mobile.newPage();await phone.goto(base);
 check(!(await phone.locator('#navigation').isVisible()),'mobile nav starts closed');
 await phone.locator('#menu').tap();check(await phone.locator('#navigation').isVisible(),'hamburger opens mobile nav');
 check(await phone.locator('#navigation').evaluate(el=>getComputedStyle(el).backgroundColor==='rgb(255, 255, 255)'),'mobile hamburger opens white navigation');
 check(await phone.locator('#menu i').first().evaluate(el=>getComputedStyle(el).backgroundColor==='rgb(29, 29, 31)'),'mobile hamburger icon has charcoal contrast');
 const mobileServices=phone.locator('nav .nav-item').filter({has:phone.locator('a.nav-link[href="services.html"]')});
 await mobileServices.locator('.nav-toggle').tap();check(await mobileServices.locator('.nav-dropdown').isVisible(),'mobile tap opens services');
 await mobileServices.locator('.nav-toggle').tap();check(!(await mobileServices.locator('.nav-dropdown').isVisible()),'second mobile tap closes services');
 await mobileServices.locator('.nav-toggle').tap();const [phoneDetail]=await Promise.all([mobile.waitForEvent('page'),mobileServices.locator('a[href="services.html#catalog"]').tap()]);await phoneDetail.waitForURL('**/services.html#catalog');check(await phoneDetail.locator('#catalog').isVisible()&&phone.url()===base,'mobile menu link opens detail in new tab');await phoneDetail.close();
 check(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile page has no horizontal overflow');
 // Screenshot only the public, untouched preview, before synthetic form tests.
 screenshotMode=true;await page.setViewportSize({width:1440,height:900});await page.goto(base);await page.screenshot({path:path.join(shots,'desktop-home.png')});await services.hover();await page.screenshot({path:path.join(shots,'desktop-services-hover.png')});await page.mouse.move(5,5);await page.locator('#portfolio').scrollIntoViewIfNeeded();await page.waitForTimeout(400);await page.locator('#portfolio').screenshot({path:path.join(shots,'desktop-video-previews.png')});await page.goto(base+'industries.html');await page.locator('.casegrid').screenshot({path:path.join(shots,'desktop-industry-demos.png')});await page.goto(base+'services.html');await page.locator('#service-voice-agents').screenshot({path:path.join(shots,'desktop-service-demo.png')});await page.locator('#moreServices').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(shots,'desktop-secondary-services.png')});
 await phone.goto(base);await phone.screenshot({path:path.join(shots,'mobile-home.png')});await phone.locator('#menu').tap();await mobileServices.locator('.nav-toggle').tap();await phone.screenshot({path:path.join(shots,'mobile-menu.png')});await phone.goto(base+'services.html#catalog');await phone.locator('#moreServices').scrollIntoViewIfNeeded();await phone.screenshot({path:path.join(shots,'mobile-secondary-services.png')});check(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile compact services no overflow');await phone.goto(base+'contact.html#contact');await phone.locator('#contact').scrollIntoViewIfNeeded();await phone.screenshot({path:path.join(shots,'mobile-contact.png')});await phone.locator('#quote').tap();await phone.locator('#enquiry').screenshot({path:path.join(shots,'mobile-quote-form.png')});
 screenshotMode=false;await page.setViewportSize({width:1024,height:768});await page.goto(base);check(await page.locator('#navigation').isVisible()&&await page.locator('#menu').isHidden(),'compact desktop navigation remains horizontal at 1024px');check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'compact desktop has no horizontal overflow');
 await page.setViewportSize({width:1440,height:900});
 for(const scenario of ['match','mismatch','timeout']){
  mode=scenario;await page.goto(base+'billing.html');await page.locator('[data-billing-enquiry]').click();
  await page.locator('input[name=person]').fill('Synthetic QA');
  await page.locator('input[name=phone]').fill('9999999999');
  await page.locator('input[name=email]').fill('synthetic@example.invalid');
  await page.locator('select[name=industry]').selectOption('Other');
  await page.locator('select[name=demoFormat]').selectOption('Online walkthrough');
  await page.locator('input[name=consent]').check();
  await page.locator('button[value=direct]').click();
  if(scenario==='match'){await page.waitForURL('**/thank-you.html');check(page.url()===base+'thank-you.html','matching receipt redirects to relative thank-you')}
  else{await page.waitForFunction(()=>document.querySelector('#status')?.textContent.includes('Receipt could not be confirmed.'),null,{timeout:45000});check(page.url().includes('billing.html')&&!page.url().includes('thank-you'),'mock '+scenario+' remains on form, no false confirmation')}
 }
 mode='match';await page.goto(base+'contact.html');await page.locator('#quote').click();
 await page.locator('input[name=person]').fill('Synthetic QA');await page.locator('input[name=phone]').fill('9999999999');await page.locator('input[name=email]').fill('synthetic@example.invalid');
 await page.locator('select[name=industry]').selectOption('Other');await page.locator('select[name=budget]').selectOption('₹10,000–₹25,000');await page.locator('select[name=timeline]').selectOption('Within 2–4 weeks');await page.locator('textarea[name=brief]').fill('Synthetic project quote test');await page.locator('input[name=consent]').check();await page.locator('button[value=direct]').click();await page.waitForURL('**/thank-you.html');
 check(posts.length===4&&posts.every(p=>p.name==='Synthetic QA'&&p.email==='synthetic@example.invalid'&&p.consent===true),'only four synthetic intercepted submissions');
 check(posts.slice(0,3).every(p=>p.message.includes('Demo format: Online walkthrough')),'demo format preserved in existing backend message');
 check(posts[3].message.startsWith('Quote |')&&posts[3].message.includes('Budget: ₹10,000–₹25,000')&&posts[3].message.includes('Timeline: Within 2–4 weeks')&&!posts[3].message.includes('Preferred time:'),'quote budget/timeline sent through existing message schema');
 check(errors.length===0,'no uncaught browser JS errors: '+errors.join(';'));
 console.log('BROWSER QA:',checks,'assertions passed; all browser external network requests intercepted; actual public thumbnail GETs only for screenshots.');
 }finally{await browser.close();server.close()}
}
run().catch(error=>{console.error(error);server.close();process.exitCode=1});
