/** Optional visual inspection harness; external Playwright, no application dependency. */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE_PATH||'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),phase=process.argv[2]||'after',base=process.env.BASE_URL||'http://127.0.0.1:5173',out=path.join(root,'docs/evidence/cn04',phase);
fs.mkdirSync(out,{recursive:true});
const screens=[['home','/'],['catalog','/rooms'],['room-detail','/rooms/aurora'],['booking','/book/aurora/time'],['customer-dashboard','/account'],['payment-upload','/checkout/demo-held/slip'],['admin-dashboard','/admin/dashboard'],['payment-verification','/admin/payment-verification/demo-pending'],['finance','/admin/finance']];
(async()=>{const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});const results={screens:[],errors:[],console:[],checks:[],contrast:[]};
try{
for(const theme of ['light','dark']){
 const context=await browser.newContext({viewport:{width:1440,height:1000},colorScheme:theme,reducedMotion:'reduce'});const page=await context.newPage();page.setDefaultTimeout(15000);
 page.on('pageerror',e=>results.errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')results.console.push({text:m.text(),url:m.location().url})});
 await page.addInitScript(({theme})=>{const admin=location.pathname.startsWith('/admin');localStorage.setItem('theater-new:session-ui',JSON.stringify({state:{persona:admin?{kind:'admin',id:'super',name:'Demo Administrator'}:{kind:'customer',id:'customer-demo',name:'Asha Demo',email:'asha@example.test'},lastCustomerId:'customer-demo',theme,draft:null},version:0}))},{theme});
 await page.goto(base+'/');await page.locator('.room-card').first().waitFor();
 await page.evaluate(async()=>{await fetch('/api/demo/demo/reset',{method:'POST',headers:{'X-Demo-Persona':'admin:super'}});await fetch('/api/demo/bookings/demo-held/identity',{method:'POST',headers:{'Content-Type':'application/json','X-Demo-Persona':'customer:customer-demo'},body:JSON.stringify({outcome:'VERIFIED'})})});
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:width===390?844:1000});
  for(const [name,url] of screens){
   await page.goto(base+url,{waitUntil:'domcontentloaded'});await page.locator('h1').first().waitFor();
   if(name==='home'||name==='catalog')await page.locator('.room-card').first().waitFor();
   if(name==='booking')await page.locator('.slots-grid button').first().waitFor();
   if(name==='payment-upload'){await page.getByRole('button',{name:'Use included fictional sample slip',exact:true}).click();await page.locator('.receipt-demo').waitFor()}
   if(['admin-dashboard','payment-verification','finance'].includes(name))await page.locator('.stat-card,.quote-panel').first().waitFor();
   await page.evaluate(()=>document.fonts.ready);await page.mouse.move(0,0);await page.waitForTimeout(250);
   const file=`${name}-${theme}-${width}.png`;await page.screenshot({path:path.join(out,file)});
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
   results.screens.push({name,url,theme,width,file,overflow});console.log('CAPTURE',file,overflow?'OVERFLOW':'OK');
   if(phase==='after')assert.equal(overflow,false,file+' page overflow');
  }
 }
 if(phase==='after'){
  const tokens=await page.evaluate(()=>{const css=getComputedStyle(document.documentElement);return Object.fromEntries(['fg','muted','surface','surface2','accent','accent-soft','accent-bg','accent-fg','danger-solid','danger-fg'].map(k=>[k,css.getPropertyValue('--'+k).trim()]))});
  const luminance=c=>{const raw=c.replace('#',''),h=raw.length===3?raw.split('').map(x=>x+x).join(''):raw;const rgb=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722};
  for(const [fg,bg] of [['fg','surface'],['muted','surface'],['muted','surface2'],['accent','accent-soft'],['accent-fg','accent-bg'],['danger-fg','danger-solid']]){const a=luminance(tokens[fg]),b=luminance(tokens[bg]),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);results.contrast.push({theme,fg,bg,ratio});assert(ratio>=4.5,theme+' '+fg+'/'+bg+' contrast '+ratio)}

  await page.setViewportSize({width:1440,height:1000});await page.goto(base+'/rooms/aurora');await page.getByRole('button',{name:'Enlarge photo of Aurora Suite',exact:true}).click();await page.getByRole('dialog').waitFor();await page.screenshot({path:path.join(out,'gallery-'+theme+'.png')});await page.keyboard.press('Escape');assert.equal(await page.getByRole('dialog').count(),0);results.checks.push('Gallery dialog and Escape '+theme);
  await page.goto(base+'/admin/advertisements');await page.getByRole('button',{name:'Details',exact:true}).first().click();await page.getByRole('dialog').waitFor();await page.screenshot({path:path.join(out,'record-dialog-'+theme+'.png')});await page.keyboard.press('Escape');results.checks.push('Admin dialog '+theme);
  await page.goto(base+'/admin/finance');await page.locator('.occupancy-chart').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,'occupancy-chart-'+theme+'.png')});results.checks.push('Reserved-hours chart '+theme);
  await page.goto(base+'/admin/payment-verification/demo-pending');await page.locator('.receipt-demo').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,'review-proof-'+theme+'.png')});results.checks.push('Readable proof '+theme);
  for(const url of ['/offers','/loyalty','/referrals','/admin/booking-calendar','/account/invoices/demo-confirmed','/account/notifications','/account/profile']){await page.goto(base+url);await page.locator('h1').first().waitFor();assert(!await page.locator('.error-box').count(),url);results.checks.push(url+' '+theme)}
 }
 if(phase==='after'){
  await page.setViewportSize({width:390,height:844});await page.goto(base+'/admin/dashboard');await page.getByRole('button',{name:'Open admin navigation',exact:true}).click();const drawer=page.getByRole('dialog',{name:'Administration navigation',exact:true});await drawer.waitFor();await drawer.getByRole('button',{name:/Customer website/}).focus();await page.keyboard.press('Tab');assert(await drawer.locator('.brand').evaluate(el=>el===document.activeElement));await page.keyboard.press('Shift+Tab');assert(await drawer.getByRole('button',{name:/Customer website/}).evaluate(el=>el===document.activeElement));await page.screenshot({path:path.join(out,'mobile-navigation-'+theme+'.png')});await page.keyboard.press('Escape');assert.equal(await page.getByRole('dialog',{name:'Administration navigation',exact:true}).count(),0);assert(await page.getByRole('button',{name:'Open admin navigation',exact:true}).evaluate(el=>el===document.activeElement));results.checks.push('Mobile drawer focus cycle, Escape and focus return '+theme);
  await page.goto(base+'/rooms');await page.getByRole('button',{name:'Toggle navigation',exact:true}).click();assert(await page.locator('#public-navigation').isVisible());await page.keyboard.press('Escape');assert(!await page.locator('#public-navigation').isVisible());assert.equal(await page.locator('.room-image img').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s');results.checks.push('Public disclosure and reduced motion '+theme);
 }
 await context.close();
}
}catch(e){results.failure=String(e);console.error(e);process.exitCode=1}finally{fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));await browser.close();console.log('SCREENSHOTS',results.screens.length,'EXTRA CHECKS',results.checks.length)}})();
