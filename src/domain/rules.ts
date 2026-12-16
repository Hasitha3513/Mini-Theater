import {identityEligibility} from './identity';
import {business,loyaltyState,awardBooking,settingsFor} from './business-rules';
import {configFor,publishedRoom,operatingReason,bookingConditionReason,configuredPrice,commercialAmounts,configuredBuffer,assertIntegrityTotals,applicableRules} from './enhancement-rules';
import type {Booking,Database,Extra,Quote,Selection,Slot,Invoice,ReviewDecision} from './model';
export const HOLD_MS=30*60*1000;
export const VENUE_TZ='Asia/Colombo';
export const DEMO_PASSWORD='demo1234';
export const ACTIVE_LOCKS=new Set(['HELD','PENDING_PAYMENT_VERIFICATION','CONFIRMED','PAYMENT_ACTION_REQUIRED']);
export class DomainError extends Error {constructor(public code:string,message:string,public status=400){super(message)}}
export const clock=(db:Database,real=Date.now())=>real+db.clockOffset;
const venueDateFormatter=new Intl.DateTimeFormat('en-CA',{timeZone:VENUE_TZ,year:'numeric',month:'2-digit',day:'2-digit'});
const venueTimeFormatter=new Intl.DateTimeFormat('en-GB',{timeZone:VENUE_TZ,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
export const venueDate=(ts=Date.now())=>venueDateFormatter.format(ts);
export const nextDate=(date:string,days:number)=>{const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)};
export const venueInstant=(date:string,time:string)=>new Date(date+'T'+time+':00+05:30').getTime();
export const timeLabel=(ms:number)=>venueTimeFormatter.format(ms);
export const money=(minor:number)=>'LKR '+(minor/100).toLocaleString('en-LK',{minimumFractionDigits:0,maximumFractionDigits:2});
export const iso=(ms:number)=>new Date(ms).toISOString();
export const overlap=(a:number,b:number,c:number,d:number)=>a<d&&c<b;
export const expires=(b:Booking,now:number)=>b.status==='HELD'&&now>=Date.parse(b.expiresAt);
export function reconcile(db:Database,now=clock(db)):boolean {
 let dirty=false;
 for(const b of db.bookings){if(expires(b,now)){b.status='EXPIRED';dirty=true;db.audit.unshift({id:crypto.randomUUID(),at:iso(now),actor:'Demo clock',action:'Reservation expired',reference:b.reference})}}
 return dirty;
}
export function selectionRange(selection:Pick<Selection,'date'|'start'|'duration'>){
 const from=venueInstant(selection.date,selection.start),to=from+selection.duration*3600000;
 if(!/^\d{4}-\d\d-\d\d$/.test(selection.date)||!/^\d\d:\d\d$/.test(selection.start)||!Number.isFinite(from)||!Number.isInteger(selection.duration)||selection.duration<1||selection.duration>12) throw new DomainError('INVALID_SLOT','Choose a valid date and duration (1–12 hours).');
 if(venueDate(from)!==selection.date||timeLabel(from)!==selection.start)throw new DomainError('INVALID_SLOT','Choose a valid calendar date and start time.');
 const mins=Number(selection.start.slice(0,2))*60+Number(selection.start.slice(3));

 return {from,to};
}
export function slotReason(db:Database,s:Pick<Selection,'roomId'|'date'|'start'|'duration'|'guests'>,now=clock(db)):string|undefined {
 const room=db.rooms.find(r=>r.id===s.roomId);
 if(!room||!publishedRoom(room))return 'Room unavailable';
 if(!Number.isInteger(s.guests)||s.guests<1||s.guests>room.capacity)return 'Exceeds room capacity';
 let from:number,to:number;
 try{({from,to}=selectionRange(s))}catch(e){return (e as Error).message}
 const hours=operatingReason(db,s);if(hours)return hours;
 if(from<=now)return 'Past time';
 if(from-now>configFor(db).maxAdvanceDays*86400000)return 'Outside advance booking window';
 const weekday=new Date(s.date+'T12:00:00Z').getUTCDay(), template=db.records.A07?.find(r=>r.id===((weekday===0||weekday===6)?'A07-002':'A07-001'));
 if(template?.status==='Inactive')return 'Demo slot template disabled';
 if(db.blocks.some(b=>b.roomId===s.roomId&&overlap(from-configuredBuffer(db,s)*60000,to+configuredBuffer(db,s)*60000,Date.parse(b.startAt),Date.parse(b.endAt))))return 'Maintenance block';
 const b=db.bookings.find(b=>b.roomId===s.roomId&&ACTIVE_LOCKS.has(b.status)&&!expires(b,now)&&overlap(from-Math.max(configuredBuffer(db,s),configuredBuffer(db,b))*60000,to+Math.max(configuredBuffer(db,s),configuredBuffer(db,b))*60000,Date.parse(b.startAt),Date.parse(b.endAt)));
 if(b)return b.status==='HELD'?'Temporarily held':b.status==='PENDING_PAYMENT_VERIFICATION'?'Awaiting review':'Reserved';
}
export function slots(db:Database,roomId:string,date:string,duration:number,guests:number,now=clock(db),customerId?:string):Slot[]{
 const result:Slot[]=[],validRoom=db.rooms.some(r=>r.id===roomId&&publishedRoom(r));
 for(let m=0;m<1440;m+=configFor(db).startIncrement){const start=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');const reason=slotReason(db,{roomId,date,start,duration,guests},now);const selection={roomId,date,start,duration,guests,extras:[]},base=validRoom?configuredPrice(db,selection,customerId):0,offers=validRoom?applicableRules(db,selection,'offer',customerId,base).map(o=>o.name):[];result.push({start,end:timeLabel(venueInstant(date,start)+duration*3600000),available:!reason,reason,...(offers.length?{offers}:{})});}
 return result;
}
export function quote(db:Database,s:Selection,customerId?:string):Quote{
 const room=db.rooms.find(r=>r.id===s.roomId);
 if(!room||!publishedRoom(room))throw new DomainError('ROOM','Room unavailable');
 selectionRange(s);const hours=operatingReason(db,s);if(hours)throw new DomainError('HOURS',hours);
 if(!Number.isInteger(s.guests)||s.guests<1||s.guests>room.capacity)throw new DomainError('CAPACITY','Guest count exceeds room capacity.');
 const baseMinor=configuredPrice(db,s,customerId);
 const extras:Quote['extras']=[];const seen=new Set<string>();
 const selected=[...s.extras];for(const svc of db.services.filter(v=>v.active&&v.mandatory&&(!v.roomIds?.length||v.roomIds.includes(s.roomId))))if(!selected.some(e=>e.serviceId===svc.id))selected.push({serviceId:svc.id,quantity:1});
 for(const item of selected as Extra[]){
  if(seen.has(item.serviceId)||!Number.isInteger(item.quantity)||item.quantity<1||item.quantity>10)throw new DomainError('SERVICE','Choose a valid quantity for each service.');
  seen.add(item.serviceId);
  const svc=db.services.find(v=>v.id===item.serviceId&&v.active);
  if(!svc||svc.roomIds?.length&&!svc.roomIds.includes(s.roomId)||room.serviceIds&&!room.serviceIds.includes(svc.id)||item.quantity>(svc.maxQuantity??10))throw new DomainError('SERVICE','An additional service is unavailable for this room or quantity.');
  extras.push({serviceId:svc.id,name:svc.name,quantity:item.quantity,unitMinor:svc.priceMinor,amountMinor:svc.priceMinor*item.quantity*(svc.basis==='hour'?s.duration:svc.basis==='guest'?s.guests:1)});
 }
 const fee=db.records.A09?.find(r=>r.id==='A09-001'),feeMinor=fee?.status==='Inactive'?0:fee?.amountMinor??30000, code=s.code?.trim().toUpperCase(), taxMinor=0;
 const promo=code?db.records.A23?.find(r=>r.name.toUpperCase()===code&&r.status==='Active'&&(!r.effectiveFrom||r.effectiveFrom<=s.date)&&(!r.effectiveTo||r.effectiveTo>=s.date)):undefined;
 if(code&&!promo)throw new DomainError('PROMO','This demo promotion code is invalid or inactive.');
 const discountMinor=promo?Math.min(baseMinor,Math.max(0,promo.discountType==='fixed'?Math.round((promo.discountValue??0)*100):Math.round(baseMinor*(promo.discountValue??(code==='WELCOME10'?10:0))/100))):0;
 const amounts=commercialAmounts(db,s,baseMinor,discountMinor,customerId,extras),additional=amounts.lines.reduce((n,l)=>n+l.amountMinor,0);
 if(amounts.serviceBenefitId)for(const extra of extras.filter(e=>e.serviceId===amounts.serviceBenefitId)){extra.amountMinor=0;extra.name+=' (complimentary benefit)'}
 const result:Quote={baseMinor,extras,feeMinor:feeMinor+additional,discountMinor:amounts.discountMinor,taxMinor,totalMinor:Math.max(0,baseMinor+extras.reduce((n,x)=>n+x.amountMinor,0)+feeMinor+additional-amounts.discountMinor),currency:'LKR',code:code||undefined,...(amounts.lines.length?{lines:amounts.lines}:{}),...(amounts.offerId?{offerId:amounts.offerId}:{}),...(amounts.benefitId?{benefitId:amounts.benefitId}:{})};assertIntegrityTotals(result);return result;
}
export function reserve(db:Database,s:Selection,customerId:string,now=clock(db),acceptedQuote?:Quote):Booking{
 const identity=identityEligibility(db,customerId,now);if(!identity.eligible)throw new DomainError('IDENTITY_REQUIRED',identity.reason,403);
 reconcile(db,now);
 const c=db.customers.find(c=>c.id===customerId&&c.status==='Active'&&c.verifiedEmail);
 if(!c)throw new DomainError('ACCOUNT','A verified demo account is required.',403);
 const condition=bookingConditionReason(db,s,customerId,now);if(condition)throw new DomainError('CONDITION',condition,403);
 const reason=slotReason(db,s,now);if(reason)throw new DomainError('CONFLICT',reason+'. Select a different time.',409);
 const {from,to}=selectionRange(s), q=quote(db,s,customerId);
 // Compare line items too: a changed fee/discount must not silently cancel out.
 const fingerprint=(v:Quote)=>JSON.stringify([v.baseMinor,v.feeMinor,v.discountMinor,v.taxMinor,v.totalMinor,v.currency,v.code||'',v.extras.map(e=>[e.serviceId,e.name,e.quantity,e.unitMinor,e.amountMinor]),v.lines||[],v.offerId||'',v.benefitId||'']);
 if(acceptedQuote&&fingerprint(acceptedQuote)!==fingerprint(q))throw new DomainError('QUOTE_CHANGED','The demo price changed. Review the refreshed itemized quote, then reserve again.',409);
 const id=crypto.randomUUID(),reference='TN-'+id.slice(0,8).toUpperCase();
 const b:Booking={...s,quote:q,id,reference,customerId,status:'HELD',nicStatus:'VERIFIED',paymentStatus:'NOT_SUBMITTED',startAt:iso(from),endAt:iso(to),heldAt:iso(now),expiresAt:iso(now+configFor(db).holdMinutes*60000),holdPolicy:{minutes:configFor(db).holdMinutes,warningMinutes:configFor(db).warningMinutes},identityPolicy:structuredClone(configFor(db).identity)};
 if(q.offerId){const offer=db.enhancements?.commercial.find(r=>r.id===q.offerId);if(offer)offer.uses++}
 if(q.benefitId){const benefit=business(db)?.benefits.find(v=>v.id===q.benefitId);if(benefit)benefit.usedBookingId=b.id}
 db.bookings.unshift(b);db.audit.unshift({id:crypto.randomUUID(),at:iso(now),actor:c.name,action:'Room held',reference});
 return b;
}
export function requireHeld(b:Booking,now:number){
 if(b.status==='EXPIRED'||expires(b,now))throw new DomainError('EXPIRED','Your reservation has expired. Please choose another available slot.',410);
 if(b.status!=='HELD')throw new DomainError('STATE','This booking is no longer awaiting submission.',409);
}
export function setNic(b:Booking,outcome:'VERIFIED'|'FAILED'|'PENDING',now:number,allowCorrection=false){
 if(!(allowCorrection&&b.status==='PAYMENT_ACTION_REQUIRED'&&Date.parse(b.startAt)>now))requireHeld(b,now);
 if(!['VERIFIED','FAILED','PENDING'].includes(outcome))throw new DomainError('NIC','Choose a valid simulated outcome.');
 b.nicStatus=outcome;return b;
}
export function submitProof(b:Booking,proof:{fileName:string;type:string;size:number;reference:string;amountMinor:number;sample:boolean},now:number){
 const correcting=b.status==='PAYMENT_ACTION_REQUIRED'&&['REJECTED','INFO_REQUIRED'].includes(b.paymentStatus);
 if(!correcting)requireHeld(b,now);
 if(correcting&&Date.parse(b.startAt)<=now)throw new DomainError('STATE','This session has already started. Contact the demo reviewer to close the correction.',409);
 if(b.nicStatus!=='VERIFIED')throw new DomainError('NIC_REQUIRED','Complete simulated identity verification first.',403);
 if(proof.reference!==b.reference)throw new DomainError('REFERENCE','Use the exact booking reference.');
 if(proof.amountMinor!==b.quote.totalMinor)throw new DomainError('AMOUNT','Enter the exact demo payable amount.');
 if(!['image/png','image/jpeg','application/pdf','image/webp'].includes(proof.type)||!Number.isInteger(proof.size)||proof.size<=0||proof.size>5*1024*1024||!proof.fileName.trim()||proof.fileName.length>120)throw new DomainError('FILE','Use an explicitly fictional PNG/JPEG/WebP or PDF, no more than 5 MB.');
 b.proof={...proof,submittedAt:iso(now)};b.reviewHistory??=[];b.reviewHistory.push({id:crypto.randomUUID(),decision:correcting?'RESUBMIT':'SUBMIT',actor:'Demo customer',at:iso(now),proof:{...b.proof}});b.status='PENDING_PAYMENT_VERIFICATION';b.paymentStatus='SUBMITTED';delete b.reason;return b;
}
export const statusText=(s:string)=>({HELD:'Temporarily held',PENDING_PAYMENT_VERIFICATION:'Pending payment verification',PAYMENT_ACTION_REQUIRED:'Payment action required',CONFIRMED:'Confirmed',EXPIRED:'Expired',CANCELLED:'Cancelled',COMPLETED:'Completed',REFUNDED:'Refunded',NOT_STARTED:'Not started',PENDING:'Pending',VERIFIED:'Verified (demo)',FAILED:'Failed (demo)',SUBMITTED:'Submitted',NOT_SUBMITTED:'Not submitted',APPROVED:'Approved',REJECTED:'Rejected',INFO_REQUIRED:'Info required'}[s]||s);

/** Immutable invoice + one ledger identity are projected from the approved aggregate;
 * there is no second mutable source for booking revenue. */
export function invoiceFor(db:Database,b:Booking):Invoice{
 if(b.invoice)return b.invoice;
 if(b.status!=='CONFIRMED'||b.paymentStatus!=='APPROVED'||!b.confirmedAt||!b.proof)throw new DomainError('STATE','Invoice is not available until approval.',409);
 const suffix=b.reference.replace(/^TN-/,'');const c=db.customers.find(x=>x.id===b.customerId);
 return {...(business(db)?{presentation:{name:settingsFor(db).general.name,contact:settingsFor(db).general.contact,footer:settingsFor(db).invoice.footer}}:{}),id:b.id,number:'INV-'+suffix,paymentReference:'PAY-'+suffix,confirmationReference:'CONF-'+suffix,transactionReference:'TX-'+suffix,bookingId:b.id,bookingReference:b.reference,customerId:b.customerId,customerName:c?.name||'Demo customer',customerEmail:c?.email||'customer@example.test',roomName:db.rooms.find(x=>x.id===b.roomId)?.name||b.roomId,issuedAt:b.confirmedAt,date:b.date,start:b.start,duration:b.duration,guests:b.guests,quote:structuredClone(b.quote),paidMinor:b.quote.totalMinor};
}
export function ensureInvoices(db:Database){let dirty=false;for(const b of db.bookings){if(b.status==='CONFIRMED'&&b.paymentStatus==='APPROVED'&&b.confirmedAt&&b.proof&&!b.invoice){b.invoice=invoiceFor(db,b);dirty=true}}return dirty}
export function reviewBooking(db:Database,b:Booking,decision:ReviewDecision,reason:string,actor:string,now=clock(db)){
 const clean=reason.trim();
 if(decision==='CLOSE'){if(b.status!=='PAYMENT_ACTION_REQUIRED')throw new DomainError('STATE','Only an outstanding correction can be closed and released.',409);}
 else if(b.status!=='PENDING_PAYMENT_VERIFICATION'||b.paymentStatus!=='SUBMITTED')throw new DomainError('STATE','This submission has already been reviewed or is not awaiting review.',409);
 if(decision!=='APPROVE'&&!clean)throw new DomainError('REASON','Enter a fictional review reason.');
 if(clean.length>240)throw new DomainError('REASON','Reason must not exceed 240 characters.');
 if(decision==='APPROVE'){
  if(b.nicStatus!=='VERIFIED'||!b.proof||b.proof.reference!==b.reference||b.proof.amountMinor!==b.quote.totalMinor)throw new DomainError('EVIDENCE','Verified identity, matching proof and amount are required.',409);
  b.status='CONFIRMED';b.paymentStatus='APPROVED';b.confirmedAt=iso(now);delete b.reason;b.invoice=invoiceFor(db,b);awardBooking(db,b.id);
 }else if(decision==='CLOSE'){b.status='CANCELLED';b.reason=clean;}
 else{b.status='PAYMENT_ACTION_REQUIRED';b.paymentStatus=decision==='REJECT'?'REJECTED':'INFO_REQUIRED';b.reason=clean;}
 b.reviewHistory??=[];b.reviewHistory.push({id:crypto.randomUUID(),decision,actor,at:iso(now),reason:clean||undefined,proof:b.proof?{...b.proof}:undefined});
 db.audit.unshift({id:crypto.randomUUID(),at:iso(now),actor,action:decision==='APPROVE'?'Approved payment and generated invoice':decision==='CLOSE'?'Closed demo correction and released interval':decision==='REJECT'?'Rejected payment proof':'Requested additional information',reference:b.reference});
 return b;
}
export const approvedInvoices=(db:Database)=>db.bookings.flatMap(b=>b.invoice&&b.paymentStatus==='APPROVED'?[b.invoice]:[]);
export const accountMeta=(db:Database,id:string)=>{db.accountMeta??={};return db.accountMeta[id]??={readNotifications:[],news:false,reminders:true,redemptions:[]}};
export function notificationsFor(db:Database,id:string){const meta=accountMeta(db,id);return db.bookings.filter(b=>b.customerId===id).flatMap(b=>{
 const events=(b.reviewHistory||[]).map(e=>({id:e.id,title:({APPROVE:'Booking confirmed — invoice ready',REJECT:'Payment rejected',REQUEST_INFO:'Additional information required',CLOSE:'Correction closed',SUBMIT:'Payment submitted',RESUBMIT:'Revised proof submitted'})[e.decision],detail:e.reason||b.reference,at:e.at,bookingId:b.id,read:meta.readNotifications.includes(e.id)}));
 return events;
 }).concat((business(db)?.notifications||[]).filter(n=>n.customerId===id).map(n=>({...n,read:meta.readNotifications.includes(n.id)}))).sort((a,b)=>b.at.localeCompare(a.at))}
export function loyaltyFor(db:Database,id:string){if(business(db)){const l=loyaltyState(db,id);return {...l,rewards:l.rewards.map(r=>({...r,detail:r.description,status:r.active?'Active':'Inactive',date:r.from,category:'Reward'}))}}const meta=accountMeta(db,id),earned=approvedInvoices(db).filter(i=>i.customerId===id).map(i=>({id:i.id,reference:i.bookingReference,points:Math.floor(i.paidMinor/10000),at:i.issuedAt}));const total=earned.reduce((n,e)=>n+e.points,0),used=meta.redemptions.reduce((n,r)=>n+r.points,0);return {earned,redemptions:meta.redemptions,balance:total-used,total,tier:total>=1000?'Platinum':total>=500?'Gold':total>=200?'Silver':'Bronze',rewards:(db.records.A25||[]).filter(r=>r.status==='Active').map(r=>({...r,points:r.points??(parseInt(r.value||'',10)||100)})),referral:'REF-'+id.slice(-8).toUpperCase()}}
