/** Delivery regression. Requires separately provisioned Playwright/Chromium and axe-core. */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE_PATH||'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),base=process.env.BASE_URL||'http://127.0.0.1:4179';
const out=path.resolve(root,process.env.EVIDENCE_DIR||'docs/evidence/cn07/focused');
const axePath=process.env.AXE_PATH||'/tmp/theater-new-cn05-qa/node_modules/axe-core/axe.min.js';
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});
 const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'}),p=await ctx.newPage();p.setDefaultTimeout(15000);
 const r={checks:[],axe:[],pageErrors:[],failure:null};p.on('pageerror',e=>r.pageErrors.push(String(e)));
 const pass=name=>{r.checks.push(name);console.log('PASS',name)};
 const goto=async url=>{await p.goto(base+url);await p.locator('h1').first().waitFor();await p.evaluate(()=>document.fonts.ready)};
 const req=(url,method='GET',data)=>p.evaluate(async({url,method,data})=>{const x=await fetch('/api/demo'+url,{method,headers:{'Content-Type':'application/json','X-Demo-Persona':'admin:super'},...(data===undefined?{}:{body:JSON.stringify(data)})});return {status:x.status,data:await x.json()}},{url,method,data});
 try{
  await goto('/admin/login');await p.getByRole('button',{name:'Enter as super administrator',exact:true}).click();await p.getByRole('heading',{name:'Business dashboard',exact:true}).waitFor();assert.equal((await req('/demo/reset','POST')).status,200);
  const before=(await req('/admin/modules/A13')).data,bookings=(await req('/bookings')).data;assert.equal(before.editable,false);assert.equal(before.creatable,false);
  for(const width of [1440,360]){await p.setViewportSize({width,height:900});await goto('/admin/customer-history');await p.getByRole('button',{name:'Details',exact:true}).first().click();const d=p.getByRole('dialog');await d.waitFor();assert.equal(await d.getByRole('button',{name:/^Edit /}).count(),0);assert(await d.innerText());await p.screenshot({path:path.join(out,'history-readonly-'+width+'.png')});await p.keyboard.press('Escape');await d.waitFor({state:'hidden'});pass('Read-only history details and Escape at '+width+'px')}
  const mutation=await req('/admin/modules/A13/'+before.records[0].id,'PATCH',{name:'Unsupported history edit',status:'Active',detail:'Synthetic check'});assert.equal(mutation.status,403);assert.deepEqual((await req('/admin/modules/A13')).data.records,before.records);assert.deepEqual((await req('/bookings')).data,bookings);pass('History mock guard rejects direct mutation and preserves booking records');
  await goto('/register');await p.getByLabel('Fictional full name',{exact:true}).fill('Release Demo');await p.getByLabel('Demo email',{exact:true}).fill('release-'+Date.now()+'@example.test');await p.getByRole('checkbox').check();await p.getByRole('button',{name:'Create demo account',exact:true}).click();await p.getByRole('button',{name:'Simulate email verification',exact:true}).click();await p.getByRole('heading',{name:'Welcome, Release Demo',exact:true}).waitFor();pass('Fresh fictional customer registration and verification');
  for(const theme of ['light','dark']){
   for(let i=0;i<3;i++){const current=await p.evaluate(()=>JSON.parse(localStorage.getItem('theater-new:session-ui')).state.theme);if(current===theme)break;await p.getByRole('button',{name:/^Theme:/}).click()}
   for(const width of [1440,360])for(const [url,heading,filename] of [['/account/bookings','No matching bookings','bookings'],['/account/payments','No matching records','payments']]){
    await p.setViewportSize({width,height:900});await goto(url);await p.getByRole('heading',{level:2,name:heading,exact:true}).waitFor();assert.equal(await p.locator('html').getAttribute('data-theme'),theme);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await p.addScriptTag({path:axePath});const a=await p.evaluate(async()=>{const x=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}});return {violations:x.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:x.incomplete.map(v=>({id:v.id,count:v.nodes.length}))}});r.axe.push({url,theme,width,...a});assert.deepEqual(a.violations,[]);await p.screenshot({path:path.join(out,`empty-${filename}-${theme}-${width}.png`)});
   }pass('Empty booking/payment heading, theme persistence, reflow and axe: '+theme)
  }
  await goto('/admin/login');await p.getByRole('button',{name:'Enter as super administrator',exact:true}).click();await p.getByRole('heading',{name:'Business dashboard',exact:true}).waitFor();await req('/demo/reset','POST');assert.equal((await req('/bookings/demo-held')).data.status,'HELD');pass('Final reset restores fresh demonstration fixture');
  const unexpected=r.pageErrors.filter(e=>!(e.includes('Failed to update a ServiceWorker')&&e.includes(': Not found')));assert.deepEqual(unexpected,[]);assert.equal(r.axe.length,8);
 }catch(e){r.failure=String(e);process.exitCode=1;console.error(e);await p.screenshot({path:path.join(out,'failure.png')}).catch(()=>{})}
 finally{fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(r,null,2));console.log(JSON.stringify({checks:r.checks.length,axe:r.axe.length,failure:r.failure}));await b.close()}
})();
