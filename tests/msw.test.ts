import {primeVerifiedFixture,verifyFixtureCustomer} from './verified-fixture';
import {afterAll,beforeAll,beforeEach,describe,expect,it,vi} from 'vitest';
import {setupServer} from 'msw/node';
import {handlers} from '../src/mocks/handlers';
import {modules} from '../src/domain/modules';
import {venueDate,nextDate} from '../src/domain/rules';
import type {Booking} from '../src/domain/model';
const apiBase='http://theater.test/api/demo';
const admin='admin:super', reviewer='reviewer:reviewer', demo='customer:customer-demo';
const storage=new Map<string,string>();
const server=setupServer(...handlers);
beforeAll(()=>{vi.stubGlobal('location',{href:'http://theater.test/'});vi.stubGlobal('localStorage',{getItem:(k:string)=>storage.get(k)||null,setItem:(k:string,v:string)=>storage.set(k,v),removeItem:(k:string)=>storage.delete(k)});server.listen({onUnhandledRequest:'error'})});
beforeEach(()=>{storage.clear();primeVerifiedFixture(storage)});
afterAll(()=>{server.close();vi.unstubAllGlobals()});
async function req(path:string,method='GET',payload?:unknown,persona?:string){if(path==='/bookings/hold'&&payload&&!(payload as Record<string,unknown>).acceptedQuote){const q=await req('/quotes','POST',payload);payload={...(payload as object),acceptedQuote:q.data}}const res=await fetch(apiBase+path,{method,headers:{...(payload!==undefined?{'content-type':'application/json'}:{}),...(persona?{'x-demo-persona':persona}:{})},body:payload!==undefined?JSON.stringify(payload):undefined});return {status:res.status,data:await res.json()}}
async function hold(persona=demo,roomId='aurora'){const saved=storage.get('theater-new:demo-data:v1');if(saved){const db=JSON.parse(saved);verifyFixtureCustomer(db,persona.slice(9));storage.set('theater-new:demo-data:v1',JSON.stringify(db))}const ctx=await req('/context');const sel={roomId,date:nextDate(venueDate(ctx.data.now),1),start:'10:00',duration:2,guests:1,extras:[]};const r=await req('/bookings/hold','POST',sel,persona);expect(r.status).toBe(200);return {b:r.data as Booking,sel}}
describe('Day 01 MSW service integration',()=>{
 it('registers, verifies and signs in a fictional customer',async()=>{const creds={email:'day01@example.test',password:'demo1234'};const r=await req('/auth/register','POST',{...creds,name:'Day One Demo',terms:true});expect(r.status).toBe(200);const persona='customer:'+r.data.id;expect((await req('/auth/login','POST',creds)).data.verified).toBe(false);expect((await req('/auth/verify','POST',{},persona)).status).toBe(200);expect((await req('/auth/login','POST',creds)).data.verified).toBe(true);expect((await req('/auth/register','POST',{...creds,name:'Duplicate',terms:true})).status).toBe(409);expect((await req('/auth/register','POST',{...creds,email:'not-demo@example.com',name:'Not demo',terms:true})).status).toBe(400);expect(JSON.stringify([...storage.values()])).not.toContain('demo1234')});
 it('exposes fictional room discovery and availability',async()=>{expect((await req('/rooms')).data).toHaveLength(6);expect((await req('/rooms/aurora')).data.name).toBe('Aurora Suite');const ctx=await req('/context');const date=nextDate(venueDate(ctx.data.now),1);const r=await req('/availability?roomId=aurora&date='+date+'&duration=2&guests=1');expect(r.status).toBe(200);expect(r.data.find((s:{start:string})=>s.start==='10:00').available).toBe(true);expect(r.data.find((s:{start:string})=>s.start==='12:00').available).toBe(false)});
 it('connects registration and hold to admin queue, enforces NIC and proof validation',async()=>{const {data:p}=await req('/auth/register','POST',{email:'new@example.test',password:'demo1234',name:'New Demo',terms:true});const persona='customer:'+p.id;await req('/auth/verify','POST',{},persona);const {b,sel}=await hold(persona);expect((await req('/bookings/hold','POST',sel,demo)).status).toBe(409);expect((await req('/bookings/'+b.id,'GET',undefined,demo)).status).toBe(404);expect((await req('/bookings/'+b.id+'/payment-instructions','GET',undefined,persona)).status).toBe(200);expect((await req('/bookings/'+b.id+'/identity','POST',{outcome:'FAILED'},persona)).data.nicStatus).toBe('FAILED');expect((await req('/bookings/'+b.id+'/identity','POST',{outcome:'VERIFIED'},persona)).status).toBe(200);const instructions=await req('/bookings/'+b.id+'/payment-instructions','GET',undefined,persona);expect(instructions.data.account).toBe('NOT A REAL ACCOUNT');const proof={fileName:'sample.pdf',type:'application/pdf',size:1024,reference:b.reference,amountMinor:b.quote.totalMinor,sample:true};expect((await req('/bookings/'+b.id+'/slips','POST',{...proof,reference:'WRONG'},persona)).status).toBe(400);const submission=await req('/bookings/'+b.id+'/slips','POST',proof,persona);expect(submission.data.status).toBe('PENDING_PAYMENT_VERIFICATION');expect((await req('/bookings','GET',undefined,persona)).data.find((x:Booking)=>x.id===b.id).proof.reference).toBe(b.reference);expect((await req('/dashboard','GET',undefined,admin)).data.bookings.find((x:Booking)=>x.id===b.id).status).toBe('PENDING_PAYMENT_VERIFICATION');const queue=await req('/admin/modules/A16','GET',undefined,reviewer);expect(queue.data.records.some((x:{name:string})=>x.name===b.reference)).toBe(true);await req('/demo/advance-clock','POST',{minutes:31},persona);expect((await req('/bookings/'+b.id,'GET',undefined,persona)).data.status).toBe('PENDING_PAYMENT_VERIFICATION');expect((await req('/bookings/hold','POST',sel,demo)).status).toBe(409)});
 it('releases unsubmitted hold and blocks late NIC/slip',async()=>{const {b,sel}=await hold();await req('/demo/advance-clock','POST',{minutes:31},demo);expect((await req('/bookings/'+b.id,'GET',undefined,demo)).data.status).toBe('EXPIRED');expect((await req('/bookings/'+b.id+'/identity','POST',{outcome:'VERIFIED'},demo)).status).toBe(410);expect((await req('/bookings/hold','POST',sel,'customer:customer-other')).status).toBe(200)});
 it('all 39 administrative module data endpoints return meaningful records',async()=>{expect(modules).toHaveLength(39);expect(new Set(modules.map(m=>m.path)).size).toBe(39);for(const m of modules){const r=await req('/admin/modules/'+m.id,'GET',undefined,admin);expect(r.status,m.id).toBe(200);expect(r.data.records.length,m.id).toBeGreaterThan(0);expect(r.data.records[0].name,m.id).toBeTruthy()}});
 it('enforces illustrative permissions and supports P1 edits',async()=>{expect((await req('/dashboard','GET',undefined,demo)).status).toBe(403);expect((await req('/admin/modules/A19','GET',undefined,reviewer)).status).toBe(403);expect((await req('/demo/reset','POST',{},reviewer)).status).toBe(403);const r=await req('/admin/modules/A19','GET',undefined,admin);const record=r.data.records[0];expect(r.data.editable).toBe(true);expect((await req('/admin/modules/A19/'+record.id,'PATCH',{name:'Updated demo banner',detail:'Fictional',status:'Draft'},admin)).status).toBe(200);expect((await req('/admin/modules/A19','GET',undefined,admin)).data.records[0].name).toBe('Updated demo banner');expect((await req('/admin/modules/A02/aurora','PATCH',{name:'New',detail:'Fictional',status:'Active'},admin)).status).toBe(403)});
});
describe('Day 02 linked review, finance and representative management',()=>{
 async function verifiedHold(){const {b,sel}=await hold();await req('/bookings/'+b.id+'/identity','POST',{outcome:'VERIFIED'},demo);const proof={fileName:'fictional-sample.pdf',type:'application/pdf',size:1024,reference:b.reference,amountMinor:b.quote.totalMinor,sample:true};expect((await req('/bookings/'+b.id+'/slips','POST',proof,demo)).status).toBe(200);return {b,sel,proof}}
 it('approves exactly once, generates immutable invoice, income, notifications and audit',async()=>{
  const {b}=await verifiedHold();const before=(await req('/finance','GET',undefined,admin)).data.bookingMinor;const approve=await req('/bookings/'+b.id+'/review','POST',{decision:'APPROVE',reason:''},reviewer);expect(approve.status).toBe(200);expect(approve.data.status).toBe('CONFIRMED');const i=approve.data.invoice;expect(i.paidMinor).toBe(b.quote.totalMinor);expect(i.bookingId).toBe(b.id);expect(i.number).toContain('INV-');expect((await req('/bookings/'+b.id+'/review','POST',{decision:'APPROVE',reason:''},reviewer)).status).toBe(409);expect((await req('/invoices','GET',undefined,demo)).data.filter((a:{id:string})=>a.id===b.id)).toHaveLength(1);expect((await req('/invoices/'+b.id,'GET',undefined,'customer:customer-other')).status).toBe(404);expect((await req('/invoices/'+b.id,'GET',undefined,reviewer)).status).toBe(404);expect((await req('/finance','GET',undefined,admin)).data.bookingMinor).toBe(before+b.quote.totalMinor);expect((await req('/account/overview','GET',undefined,demo)).data.notifications.some((n:{bookingId:string;title:string})=>n.bookingId===b.id&&n.title.includes('confirmed'))).toBe(true);expect((await req('/admin/modules/A38','GET',undefined,admin)).data.records.filter((r:{detail:string;name:string})=>r.detail===b.reference&&r.name.includes('generated invoice'))).toHaveLength(1);
 });
 it('requires reject reason, retains lock, permits explicit corrected proof then approves',async()=>{const {b,sel,proof}=await verifiedHold();expect((await req('/bookings/'+b.id+'/review','POST',{decision:'REJECT',reason:' '},reviewer)).status).toBe(400);expect((await req('/bookings/'+b.id+'/review','POST',{decision:'REJECT',reason:'Demo proof unclear'},demo)).status).toBe(403);const reject=await req('/bookings/'+b.id+'/review','POST',{decision:'REJECT',reason:'Demo proof unclear'},reviewer);expect(reject.data.status).toBe('PAYMENT_ACTION_REQUIRED');expect(reject.data.paymentStatus).toBe('REJECTED');expect(reject.data.reason).toBe('Demo proof unclear');expect((await req('/invoices/'+b.id,'GET',undefined,demo)).status).toBe(404);expect((await req('/bookings/'+b.id+'/review','POST',{decision:'APPROVE',reason:''},reviewer)).status).toBe(409);expect((await req('/bookings/hold','POST',sel,'customer:customer-other')).status).toBe(409);await req('/demo/advance-clock','POST',{minutes:31},demo);expect((await req('/bookings/'+b.id+'/slips','POST',{...proof,fileName:'revised-demo.pdf'},demo)).status).toBe(200);expect((await req('/bookings/'+b.id+'/review','POST',{decision:'APPROVE',reason:''},reviewer)).data.invoice.id).toBe(b.id);});
 it('requests information and explicitly closes correction without income or invoice',async()=>{const {b,sel}=await verifiedHold();const before=(await req('/finance','GET',undefined,admin)).data.bookingMinor;expect((await req('/bookings/'+b.id+'/review','POST',{decision:'REQUEST_INFO',reason:'Use an updated fictional sample'},reviewer)).data.paymentStatus).toBe('INFO_REQUIRED');expect((await req('/bookings/'+b.id+'/review','POST',{decision:'CLOSE',reason:'Demo correction closed'},reviewer)).data.status).toBe('CANCELLED');expect((await req('/bookings/hold','POST',sel,'customer:customer-other')).status).toBe(200);expect((await req('/invoices/'+b.id,'GET',undefined,demo)).status).toBe(404);expect((await req('/finance','GET',undefined,admin)).data.bookingMinor).toBe(before)});
 it('preserves invoice facts when room price and customer name change',async()=>{const {b}=await verifiedHold();const a=(await req('/bookings/'+b.id+'/review','POST',{decision:'APPROVE',reason:''},admin)).data.invoice;await req('/admin/operations/A08/aurora','POST',{name:'Aurora Suite',active:true,rateMinor:900000,capacity:4},admin);await req('/account/profile','PATCH',{name:'Updated Demo Name'},demo);const i=(await req('/invoices/'+b.id,'GET',undefined,demo)).data;expect(i).toEqual(a);});
 it('creates active promo and updates new quote, creates expense and calculates net',async()=>{const {sel}=await hold();const quote=(await req('/quotes','POST',sel)).data;const code=await req('/admin/modules/A23','POST',{name:'DAY02FIX',category:'Fixed',status:'Active',detail:'Demo fixed discount',discountType:'fixed',discountValue:500},admin);expect(code.status).toBe(200);expect((await req('/quotes','POST',{...sel,code:'DAY02FIX'})).data.totalMinor).toBe(quote.totalMinor-50000);await req('/admin/modules/A23/'+code.data.id,'PATCH',{name:'DAY02FIX',status:'Inactive',detail:'Disabled'},admin);expect((await req('/quotes','POST',{...sel,code:'DAY02FIX'})).status).toBe(400);const before=(await req('/finance','GET',undefined,admin)).data;expect((await req('/admin/modules/A28','POST',{name:'Fictional maintenance',category:'Room upkeep',status:'Recorded',detail:'Demo expense',amountMinor:45000},admin)).status).toBe(200);const after=(await req('/finance','GET',undefined,admin)).data;expect(after.expensesMinor-before.expensesMinor).toBe(45000);expect(before.netMinor-after.netMinor).toBe(45000)});
 it('creates and removes maintenance block and validates conflict and role',async()=>{const {sel}=await hold();expect((await req('/admin/blocks','POST',{...sel,reason:'Overlap'},admin)).status).toBe(409);const block=await req('/admin/blocks','POST',{...sel,roomId:'midnight',reason:'Demo maintenance'},admin);expect(block.status).toBe(200);expect((await req('/bookings/hold','POST',{...sel,roomId:'midnight'},demo)).status).toBe(409);expect((await req('/admin/blocks/'+block.data.id,'DELETE',undefined,reviewer)).status).toBe(403);expect((await req('/admin/blocks/'+block.data.id,'DELETE',undefined,admin)).status).toBe(200);expect((await req('/bookings/hold','POST',{...sel,roomId:'midnight'},demo)).status).toBe(200)});
 it('allows personal support tickets and preferences and blocks unaffordable demo redemption',async()=>{const p=await req('/account/preferences','PATCH',{news:true,reminders:false},demo);expect(p.data.news).toBe(true);const support=await req('/account/support','POST',{name:'Fictional issue',detail:'Sample question about booking.'},demo);expect(support.status).toBe(200);expect((await req('/account/overview','GET',undefined,demo)).data.tickets).toHaveLength(1);expect((await req('/account/overview','GET',undefined,'customer:customer-other')).data.tickets).toHaveLength(0);expect((await req('/account/redeem','POST',{rewardId:'A25-001'},demo)).status).toBe(409);expect((await req('/account/notifications/read','POST',{},demo)).status).toBe(200)});
 it('generates valid PDF header, content, xref and trailer from invoice snapshot',async()=>{const {invoicePdf}=await import('../src/lib/pdf');const {b}=await verifiedHold();const i=(await req('/bookings/'+b.id+'/review','POST',{decision:'APPROVE',reason:''},admin)).data.invoice;const text=new TextDecoder().decode(invoicePdf(i));expect(text).toMatch(/^%PDF-1.4/);expect(text).toContain(i.number);expect(text).toContain('DEMO - NOT A TAX INVOICE');const start=Number(text.match(/startxref\n(\d+)/)?.[1]);expect(text.slice(start,start+4)).toBe('xref');expect(text.endsWith('%%EOF\n')).toBe(true);});
});

describe('Day 03 final acceptance and reset',()=>{
 it('rejects invalid credentials, unknown rooms, past dates and malformed start times',async()=>{
  expect((await req('/auth/register','POST',{name:'A',email:'not-a-demo@example.invalid',password:'demo1234',terms:true})).status).toBe(400);
  expect((await req('/auth/login','POST',{email:'missing@example.test',password:'demo1234'})).status).toBe(401);
  expect((await req('/rooms/absent')).status).toBe(404);
  const ctx=await req('/context');const date=nextDate(venueDate(ctx.data.now),1),selection={roomId:'aurora',date,start:'10:00',duration:2,guests:1,extras:[]};
  expect((await req('/bookings/hold','POST',{...selection,date:nextDate(date,-2)},demo)).status).toBe(409);
  expect((await req('/quotes','POST',{...selection,start:'10:60'})).status).toBe(400);
  expect((await req('/quotes','POST',{...selection,date:'2026-02-30'})).status).toBe(400);
 });
 it('retains pending identity gate and denies invalid file type, size, zero bytes and duplicate proof',async()=>{
  const {b}=await hold();const path='/bookings/'+b.id;
  expect((await req(path+'/identity','POST',{outcome:'PENDING'},demo)).data.nicStatus).toBe('PENDING');
  const blocked=JSON.parse(storage.get('theater-new:demo-data:v1')!);blocked.identity.records.find((r:any)=>r.customerId==='customer-demo').blocking=true;storage.set('theater-new:demo-data:v1',JSON.stringify(blocked));
  expect((await req(path+'/payment-instructions','GET',undefined,demo)).status).toBe(403);
  blocked.identity.records.find((r:any)=>r.customerId==='customer-demo').blocking=false;storage.set('theater-new:demo-data:v1',JSON.stringify(blocked));
  await req(path+'/identity','POST',{outcome:'VERIFIED'},demo);
  const proof={fileName:'fake.pdf',type:'application/pdf',size:1024,reference:b.reference,amountMinor:b.quote.totalMinor,sample:false};
  for(const bad of [{...proof,type:'text/plain'},{...proof,size:0},{...proof,size:5*1024*1024+1}])expect((await req(path+'/slips','POST',bad,demo)).status).toBe(400);
  expect((await req(path+'/slips','POST',proof,demo)).status).toBe(200);
  expect((await req(path+'/slips','POST',proof,demo)).status).toBe(409);
 });
 it('links public enquiry to fictional support, rejects non-demo address and hides inactive ad',async()=>{
  expect((await req('/contact','POST',{name:'Fictional enquiry',email:'visitor@example.invalid',detail:'Fictional sample'})).status).toBe(400);
  expect((await req('/contact','POST',{name:'Fictional enquiry',email:'visitor@example.test',detail:'Fictional sample'})).status).toBe(200);
  expect((await req('/admin/modules/A39','GET',undefined,admin)).data.records.some((r:{name:string})=>r.name==='Fictional enquiry')).toBe(true);
  const r=await req('/admin/modules/A19','POST',{name:'New demo ad',category:'Homepage',status:'Active',detail:'Fictional example'},admin);
  expect((await req('/marketing')).data.advertisements.some((a:{id:string})=>a.id===r.data.id)).toBe(true);
  await req('/admin/modules/A19/'+r.data.id,'PATCH',{name:r.data.name,category:r.data.category,status:'Inactive',detail:r.data.detail},admin);
  expect((await req('/marketing')).data.advertisements.some((a:{id:string})=>a.id===r.data.id)).toBe(false);
 });
 it('redeems affordable illustrative points and resets all fictional records only as super admin',async()=>{
  const before=(await req('/account/overview','GET',undefined,demo)).data.loyalty.balance;
  expect(before).toBeGreaterThan(20);
  const reward=await req('/admin/modules/A25','POST',{name:'Demo small reward',category:'Reward',status:'Active',detail:'Fixture only',points:20},admin);
  expect((await req('/account/redeem','POST',{rewardId:reward.data.id},demo)).status).toBe(200);
  expect((await req('/account/overview','GET',undefined,demo)).data.loyalty.balance).toBe(before-20);
  expect((await req('/demo/reset','POST',{},reviewer)).status).toBe(403);
  await req('/demo/advance-clock','POST',{minutes:31},admin);
  expect((await req('/demo/reset','POST',{},admin)).status).toBe(200);
  const bookings=(await req('/bookings','GET',undefined,demo)).data as Booking[];
  expect(bookings.some(b=>b.id==='demo-held'&&b.status==='HELD')).toBe(true);
  expect(bookings.some(b=>b.id==='demo-expired'&&b.status==='EXPIRED')).toBe(true);
  expect(bookings.some(b=>b.id==='demo-rejected'&&b.status==='PAYMENT_ACTION_REQUIRED')).toBe(true);
  expect((await req('/account/overview','GET',undefined,demo)).data.loyalty.balance).toBe(before);
 });
});

it('enforces the reviewer module access matrix over every original module',async()=>{
 const allowed=new Set(['A01','A05','A15','A16']);
 for(const m of modules){const r=await req('/admin/modules/'+m.id,'GET',undefined,reviewer);expect(r.status,m.id).toBe(allowed.has(m.id)?200:403)}
});

describe('CN-03 connected workflow regressions',()=>{
 it('requires the displayed quote and refuses changed line items without creating a hold',async()=>{
  const {sel}=await hold(demo,'midnight');const selection={...sel,roomId:'aurora'};
  const accepted=(await req('/quotes','POST',selection)).data;
  const raw=await fetch(apiBase+'/bookings/hold',{method:'POST',headers:{'content-type':'application/json','x-demo-persona':demo},body:JSON.stringify(selection)});
  expect(raw.status).toBe(400);
  const fee=(await req('/admin/modules/A09','GET',undefined,admin)).data.records[0];
  await req('/admin/modules/A09/'+fee.id,'PATCH',{name:fee.name,detail:fee.detail,status:'Active',amountMinor:50000},admin);
  const changed=await req('/bookings/hold','POST',{...selection,acceptedQuote:accepted},demo);
  expect(changed.status).toBe(409);expect(changed.data.code).toBe('QUOTE_CHANGED');
  expect((await req('/bookings','GET',undefined,demo)).data.filter((b:Booking)=>b.roomId==='aurora'&&b.start==='10:00')).toHaveLength(0);
  const refreshed=(await req('/quotes','POST',selection)).data;
  expect((await req('/bookings/hold','POST',{...selection,acceptedQuote:refreshed},demo)).data.quote).toEqual(refreshed);
 });
 it('expires only the selected owned hold, releases its slot, and protects review locks',async()=>{
  const {b,sel}=await hold();const before=(await req('/context')).data.now;
  expect((await req('/bookings/'+b.id+'/expire','POST',{},'customer:customer-other')).status).toBe(404);
  expect((await req('/bookings/'+b.id+'/expire','POST',{},reviewer)).status).toBe(403);
  expect((await req('/bookings/'+b.id+'/expire','POST',{},demo)).data.status).toBe('EXPIRED');
  expect((await req('/context')).data.now-before).toBeLessThan(5000);
  const bookings=(await req('/bookings','GET',undefined,admin)).data as Booking[];
  expect(bookings.find(b=>b.id==='demo-held')?.status).toBe('HELD');
  expect((await req('/bookings/demo-pending/expire','POST',{},admin)).status).toBe(409);
  expect((await req('/bookings/hold','POST',sel,demo)).status).toBe(200);
 });
 it('switches synthetic customer sessions using current profile and respects suspension',async()=>{
  await req('/account/profile','PATCH',{name:'Asha Updated Demo'},demo);
  expect((await req('/demo/customer-session','POST',{customerId:'customer-demo'})).data.name).toBe('Asha Updated Demo');
  expect((await req('/auth/google','POST',{})).data.name).toBe('Asha Updated Demo');
  expect((await req('/admin/operations/A12/customer-demo','POST',{status:'Suspended'},admin)).status).toBe(400);
  await req('/admin/operations/A12/customer-demo','POST',{status:'Suspended',reason:'Fictional review restriction'},admin);
  expect((await req('/auth/google','POST',{})).status).toBe(403);
  expect((await req('/demo/customer-session','POST',{customerId:'customer-demo'})).status).toBe(403);
  expect((await req('/auth/login','POST',{email:'asha@example.test',password:'demo1234'})).status).toBe(401);
  await req('/demo/reset','POST',{},admin);
  expect((await req('/auth/google','POST',{})).data.name).toBe('Asha Demo');
 });
 for(const operation of ['room edit','maintenance block'])it('does not overwrite payment approval while a delayed '+operation+' body is read',async()=>{
  let release!:()=>void,entered!:()=>void;
  const gate=new Promise<void>(r=>release=r),started=new Promise<void>(r=>entered=r);
  const original=Request.prototype.json;
  const spy=vi.spyOn(Request.prototype,'json').mockImplementation(async function(this:Request){
   const x=await original.call(this);
   if(this.url.includes('/admin/operations/')||this.url.endsWith('/admin/blocks')){entered();await gate}return x;
  });
  try{
   const ctx=(await req('/context')).data;
   const mutation=operation==='room edit'?req('/admin/operations/A02/aurora','POST',{name:'Aurora Suite',active:true,rateMinor:310000,capacity:4},admin):req('/admin/blocks','POST',{roomId:'onyx',date:nextDate(venueDate(ctx.now),1),start:'10:00',duration:1,reason:'Fictional maintenance'},admin);
   await started;
   expect((await req('/bookings/demo-pending/review','POST',{decision:'APPROVE',reason:''},admin)).status).toBe(200);
   release();expect((await mutation).status).toBe(200);
   const b=(await req('/bookings/demo-pending','GET',undefined,admin)).data;
   expect(b.status).toBe('CONFIRMED');expect(b.invoice).toBeTruthy();
   expect((await req('/admin/modules/A38','GET',undefined,admin)).data.records.some((r:{name:string})=>r.name.includes('generated invoice'))).toBe(true);
  }finally{release();spy.mockRestore()}
 });
 it('keeps representative campaign/settings edits distinct from executable codes and records finance and notification changes',async()=>{
  const {sel}=await hold(),beforeQuote=(await req('/quotes','POST',sel)).data;
  for(const id of ['A20','A21','A22','A36','A37']){
   const r=(await req('/admin/modules/'+id,'GET',undefined,admin)).data.records[0];
   expect((await req('/admin/modules/'+id+'/'+r.id,'PATCH',{name:r.name,detail:'CN03 fictional catalogue preview',status:'Active'},admin)).status).toBe(200);
   expect((await req('/admin/modules/'+id,'GET',undefined,admin)).data.records[0].detail).toBe('CN03 fictional catalogue preview');
  }
  expect((await req('/quotes','POST',sel)).data).toEqual(beforeQuote);
  const financeBefore=(await req('/finance','GET',undefined,admin)).data;
  await req('/admin/modules/A27','POST',{name:'Fictional other income',category:'Other income',status:'Recorded',detail:'CN03 sample',amountMinor:100000},admin);
  await req('/admin/modules/A28','POST',{name:'Fictional expense',category:'Maintenance',status:'Recorded',detail:'CN03 sample',amountMinor:25000},admin);
  const financeAfter=(await req('/finance','GET',undefined,admin)).data;
  expect(financeAfter.netMinor-financeBefore.netMinor).toBe(75000);
  const approval=await req('/bookings/demo-pending/review','POST',{decision:'APPROVE',reason:''},admin);
  const notices=(await req('/account/overview','GET',undefined,'customer:customer-other')).data.notifications;
  expect(notices.some((n:{bookingId:string;title:string})=>n.bookingId===approval.data.id&&n.title.includes('confirmed'))).toBe(true);
  expect((await req('/admin/modules/A18','GET',undefined,admin)).data.records.some((r:{name:string})=>r.name===approval.data.invoice.transactionReference)).toBe(true);
 });
});


describe('CN-07 final delivery safeguards',()=>{
 it('keeps derived customer history read-only and rejects catalogue mutation without altering bookings',async()=>{
  const before=await req('/admin/modules/A13','GET',undefined,admin);
  expect(before.status).toBe(200);expect(before.data.editable).toBe(false);expect(before.data.creatable).toBe(false);
  const row=before.data.records[0],bookings=(await req('/bookings','GET',undefined,admin)).data;
  const change=await req('/admin/modules/A13/'+row.id,'PATCH',{name:'Unsupported history edit',status:'Active',detail:'Fictional test'},admin);
  expect(change.status).toBe(403);expect(change.data.code).toBe('FORBIDDEN');
  expect((await req('/admin/modules/A13','GET',undefined,admin)).data.records).toEqual(before.data.records);
  expect((await req('/bookings','GET',undefined,admin)).data).toEqual(bookings);
 });
});
