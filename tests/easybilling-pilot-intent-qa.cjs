'use strict';
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const prefix='/agyan360.com/';
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png'};
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 if(!pathname.startsWith(prefix)){res.writeHead(404);return res.end()}
 let file=path.resolve(root,pathname.slice(prefix.length));
 if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});
 fs.createReadStream(file).pipe(res);
});
let checks=0;
function pass(value,label){assert.ok(value,label);console.log('PASS',label);checks++}
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const base=origin+prefix;
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 try{
 for(const width of [360,1440]){
  const ctx=await browser.newContext({viewport:{width,height:900}});
  const requests=[],errors=[];
  const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));
  await ctx.route('**/*',async route=>{
   const req=route.request(),u=new URL(req.url());
   if(u.origin===origin)return route.continue();
   if(u.hostname==='script.google.com'){
    if(req.method()==='POST'){requests.push(JSON.parse(req.postData()));return route.fulfill({status:200,body:'Synthetic mock only'})}
    const cb=u.searchParams.get('callback'),id=u.searchParams.get('id');
    if(cb&&id)return route.fulfill({contentType:'application/javascript',body:cb+'('+JSON.stringify({ok:true,requestId:id})+');'});
   }
   return route.abort();
  });
  await page.goto(base+'demos/easybilling/');
  await page.getByRole('link',{name:'Request a supervised pilot'}).click();
  pass(page.url()===base+'contact.html?intent=demo&product=easybilling#enquiry','pilot link reaches exact allowlisted route '+width);
  pass(await page.locator('#demo').getAttribute('aria-pressed')==='true'&&await page.locator('#enquiry').getAttribute('data-intent')==='demo','Demo selected '+width);
  pass(await page.locator('#service').inputValue()==='EasyBilling AI 2.0','EasyBilling selected '+width);
  pass(await page.locator('#demoOptions').isVisible()&&await page.locator('#quoteOptions').isHidden()&&await page.locator('#directSubmit').innerText()==='Request demo','demo controls and CTA '+width);
  pass(!(await page.locator('[name=consent]').isChecked())&&await page.locator('[name=person]').inputValue()===''&&await page.locator('[name=phone]').inputValue()===''&&requests.length===0,'no implicit consent, no personal data or send '+width);
  pass(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow '+width);
  await page.locator('#language').click();
  pass(await page.locator('#service').inputValue()==='EasyBilling AI 2.0'&&await page.locator('#demo').getAttribute('aria-pressed')==='true','Hindi switch retains product and intent '+width);
  await page.locator('#language').click();
  fs.mkdirSync('pilot-intent-qa-screenshots',{recursive:true});
  await page.locator('#enquiry').screenshot({path:'pilot-intent-qa-screenshots/demo-'+width+'.png'});
  for(const query of ['', '?intent=demo&product=unknown', '?intent=quote&product=easybilling', '?intent=demo&product=easybilling&extra=1','?intent=demo&product=easybilling&product=unknown','?intent=demo&product=EasyBilling']){
   await page.goto(base+'contact.html'+query+'#enquiry');
   pass(await page.locator('#call').getAttribute('aria-pressed')==='true'&&await page.locator('#service').inputValue()==='Help me choose','ordinary or unknown query ignored '+width+' '+(query||'(none)'));
  }
  await page.goto(base+'contact.html?request=demo#contact');
  pass(await page.locator('#demo').getAttribute('aria-pressed')==='true'&&await page.locator('#service').inputValue()==='Help me choose','legacy demo route unchanged '+width);
  await page.goto(base+'billing.html');await page.locator('[data-billing-enquiry]').click();
  pass(await page.locator('#service').inputValue()==='Invoicing & Billing','existing billing CTA unchanged '+width);
  await page.goto(base+'contact.html?intent=demo&product=easybilling#enquiry');
  await page.locator('[name=person]').fill('Synthetic QA');await page.locator('[name=phone]').fill('9999999999');
  await page.locator('[name=industry]').selectOption('Other');
  await page.locator('#directSubmit').click();
  pass(requests.length===0,'unchecked consent blocks mock submit '+width);
  await page.locator('[name=consent]').check();
  await page.locator('#directSubmit').click();await page.waitForURL(base+'thank-you.html');
  pass(requests.length===1&&requests[0].message.startsWith('Demo | EasyBilling AI 2.0')&&requests[0].consent===true&&requests[0].interest==='Workflow Automation','mock receipt flow preserves explicit intent and product without schema change '+width);
  pass(errors.length===0,'no uncaught JS errors '+width);
  await ctx.close();
 }
 console.log('PILOT INTENT QA: '+checks+' checks passed; all external requests intercepted.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
