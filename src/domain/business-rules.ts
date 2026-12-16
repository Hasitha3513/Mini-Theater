import type {Database,Selection} from './model';
import type {BusinessState,BusinessSettings,Publication,PointEvent,Referral,Refund} from './business-model';
import {DEFAULT_BUSINESS,businessSettingsSchema} from './business-model';
import {clock,iso,venueDate,DomainError} from './rules';
export const business=(db:Database)=>db.enhancements?.business;
export const settingsFor=(db:Database)=>business(db)?.settings||DEFAULT_BUSINESS;
export const referralCode=(id:string)=>'REF-'+id.slice(-8).toUpperCase();
export function migrateBusiness(db:Database){
 const e=db.enhancements;if(!e)throw Error('Enhancement foundation required');
 if(e.business){if(e.business.version!==1||!businessSettingsSchema.safeParse(e.business.settings).success||!['processedBookings','benefits','refunds','refundLedger','points','rewardEvents','referrals','advertisements','content','hero','metrics','notifications','history'].every(k=>Array.isArray((e.business as unknown as Record<string,unknown>)[k])))throw Error('Invalid business state');return false}
 const settings=structuredClone(DEFAULT_BUSINESS);
 settings.loyalty.rewards=(db.records.A25||[]).map(r=>({id:r.id,name:r.name,description:r.detail,points:r.points??(parseInt(r.value||'',10)||100),limit:1,benefitType:'Experience',valueMinor:0,serviceId:'',validDays:365,from:'',to:'',active:r.status==='Active'}));
 const points:PointEvent[]=db.bookings.flatMap(b=>b.invoice&&b.paymentStatus==='APPROVED'?[{id:'earn:'+b.id,customerId:b.customerId,bookingId:b.id,reference:b.reference,points:Math.floor(b.invoice.paidMinor/10000),at:b.invoice.issuedAt,kind:'Legacy earn' as const}]:[]);
 e.business={version:1,processedBookings:db.bookings.filter(b=>b.invoice&&b.paymentStatus==='APPROVED').map(b=>b.id),benefits:[],settings,settingsVersion:1,history:[],refunds:[],refundLedger:[],points,rewardEvents:Object.entries(db.accountMeta||{}).flatMap(([customerId,m])=>m.redemptions.map(r=>({...r,customerId}))),referrals:[],advertisements:[],content:[],hero:[],metrics:[],notifications:[]};
 return true;
}
export function isPublished<T>(p:Publication<T>,now:number){const d=venueDate(now);return !!p.published&&!p.archived&&(!p.publishedFrom||p.publishedFrom<=d)&&(!p.publishedTo||p.publishedTo>=d)}
/** FIFO consumption: expiry affects only unspent lots; reversal debt is explicit. */
function pointAvailability(events:PointEvent[],redemptions:BusinessState['rewardEvents'],now:number){
 const lots:{id:string;remaining:number;expiresAt?:string}[]=[],timeline=[...events.map(e=>({...e,redemption:false})),...redemptions.map(e=>({...e,reference:e.rewardId,kind:'Redemption',redemption:true}))].sort((a,b)=>a.at.localeCompare(b.at)||Number(a.redemption)-Number(b.redemption));let obligation=0;
 for(const event of timeline){if(event.redemption){let needed=event.points;for(const lot of lots.filter(l=>!l.expiresAt||Date.parse(l.expiresAt)>Date.parse(event.at))){const used=Math.min(needed,lot.remaining);lot.remaining-=used;needed-=used}obligation+=needed}
 else if(event.points>=0){const paid=Math.min(obligation,event.points);obligation-=paid;lots.push({id:event.id,remaining:event.points-paid,expiresAt:'expiresAt'in event?event.expiresAt:undefined})}
 else {const lot=lots.find(l=>event.id.startsWith('reverse:'+l.id+':')),amount=-event.points,available=Math.min(lot?.remaining||0,amount);if(lot)lot.remaining-=available;obligation+=amount-available}}
 const available=lots.filter(l=>!l.expiresAt||Date.parse(l.expiresAt)>now).reduce((n,l)=>n+l.remaining,0);return {balance:Math.max(0,available-obligation),obligation:Math.max(0,obligation-available)};
}
export function loyaltyState(db:Database,id:string){
 const b=business(db)!,cfg=settingsFor(db).loyalty,now=clock(db),events=b.points.filter(e=>e.customerId===id),earned=events.filter(e=>e.points>0),redemptions=b.rewardEvents.filter(e=>e.customerId===id),total=Math.max(0,events.reduce((n,e)=>n+e.points,0)),account=pointAvailability(events,redemptions,now),balance=account.balance;
 const tiers=cfg.tiers.filter(t=>t.active).sort((a,b)=>a.threshold-b.threshold),tier=tiers.filter(t=>total>=t.threshold).at(-1)||tiers[0],nextTier=tiers.find(t=>t.threshold>total);
 const customer=db.customers.find(c=>c.id===id),eligible=cfg.enabled&&customer?.status==='Active'&&(!cfg.verifiedOnly||customer.verifiedEmail);
 const rewards=cfg.rewards.filter(r=>r.active&&(!r.from||r.from<=venueDate(now))&&(!r.to||r.to>=venueDate(now))).map(r=>({...r,used:redemptions.filter(e=>e.rewardId===r.id).length}));
 return {earned,events,redemptions,balance,total,obligation:account.obligation,tier:tier?.name||'Member',tierId:tier?.id||'',discount:eligible?tier?.discount||0:0,benefit:tier?.benefit||'',nextTier,rewards,eligible,referral:referralCode(id)};
}
export function notifyBusiness(db:Database,customerId:string,bookingId:string,title:string,detail:string,href?:string){business(db)!.notifications.unshift({id:crypto.randomUUID(),customerId,bookingId,title,detail,href,at:iso(clock(db))})}
/** Called in the same mutation as payment approval; stable event IDs make retries safe. */
export function awardBooking(db:Database,bookingId:string){
 const b=business(db),booking=db.bookings.find(x=>x.id===bookingId);if(!b||!booking?.invoice||booking.paymentStatus!=='APPROVED'||b.processedBookings.includes(bookingId))return;b.processedBookings.push(bookingId);
 const cfg=b.settings.loyalty,c=db.customers.find(c=>c.id===booking.customerId),at=booking.invoice.issuedAt,expiresAt=cfg.expiryDays?iso(Date.parse(at)+cfg.expiryDays*86400000):undefined;
 const add=(id:string,points:number,kind:PointEvent['kind'],customerId=booking.customerId)=>{if(!b.points.some(e=>e.id===id))b.points.push({id,customerId,bookingId,reference:booking.reference,points,at,expiresAt,kind})};
 if(cfg.enabled&&c?.status==='Active'&&(!cfg.verifiedOnly||c.verifiedEmail)){add('earn:'+bookingId,Math.floor(booking.invoice.paidMinor/cfg.spendMinorPerPoint),'Booking earn');for(const campaign of cfg.bonuses.filter(x=>x.active&&booking.invoice!.paidMinor>=x.minPaidMinor&&(!x.from||venueDate(Date.parse(at))>=x.from)&&(!x.to||venueDate(Date.parse(at))<=x.to)))add('bonus:'+campaign.id+':'+bookingId,campaign.points,'Bonus')}
 const r=b.referrals.find(r=>r.childId===booking.customerId),rc=b.settings.referral;
 if(r&&r.status==='Pending'&&rc.enabled&&booking.invoice.paidMinor>=rc.minBookingMinor&&Date.parse(at)>=Date.parse(r.createdAt)&&Date.parse(at)<=Date.parse(r.createdAt)+rc.validDays*86400000&&b.referrals.filter(x=>x.parentId===r.parentId&&x.status==='Successful').length<rc.maxRewards){r.status='Successful';r.bookingId=booking.id;r.rewardPoints=rc.rewardType==='Points'?rc.directPoints:0;r.rewardAt=at;if(rc.rewardType==='Points'&&rc.directPoints>0)add('referral:'+r.id,rc.directPoints,'Referral',r.parentId);else if(rc.rewardType!=='Points')b.benefits.push({id:'referral:'+r.id,customerId:r.parentId,name:'Qualified direct referral',type:rc.rewardType,valueMinor:rc.rewardValueMinor,serviceId:rc.serviceId,expiresAt:iso(Date.parse(at)+rc.validDays*86400000),source:r.id});notifyBusiness(db,r.parentId,booking.id,'Referral qualified','A fictional direct referral met the configured paid-booking rule.','/account/referrals')}
}
export function loyaltyDiscount(db:Database,s:Selection,base:number,customerId?:string){return customerId&&business(db)?Math.min(base,Math.round(base*loyaltyState(db,customerId).discount/100)):0}
export function linkReferral(db:Database,parentId:string,childId:string):Referral{
 const b=business(db)!,cfg=b.settings.referral;if(!cfg.enabled)throw new DomainError('REFERRAL','Demo referral programme is inactive.',409);
 if(parentId===childId||!db.customers.some(c=>c.id===parentId&&c.status==='Active')||!db.customers.some(c=>c.id===childId&&c.status==='Active')||b.referrals.some(r=>r.childId===childId))throw new DomainError('REFERRAL','Self-referrals, unavailable customers and duplicate parents are not allowed.',409);
 let node=parentId,depth=1;const seen=new Set([childId]);while(node){if(seen.has(node))throw new DomainError('REFERRAL','Circular relationship denied.',409);seen.add(node);const parent=b.referrals.find(r=>r.childId===node);node=parent?.parentId||'';if(node)depth++}
 const descendants=(id:string,visited=new Set<string>()):number=>{if(visited.has(id))throw new DomainError('REFERRAL','Circular relationship denied.',409);const next=new Set(visited).add(id);return Math.max(0,...b.referrals.filter(r=>r.parentId===id).map(r=>1+descendants(r.childId,next)))};
 if(depth+descendants(childId)>cfg.depth)throw new DomainError('DEPTH','Relationship exceeds configured hierarchy depth.',409);
 const r:Referral={id:crypto.randomUUID(),parentId,childId,createdAt:iso(clock(db)),status:'Pending',rewardPoints:0};b.referrals.push(r);return r;
}
export const activeRefund=(r:Refund)=>!['REJECTED','CANCELLED','COMPLETED'].includes(r.status);
export function remainingRefund(db:Database,bookingId:string,excludeId=''){
 const b=business(db)!,booking=db.bookings.find(v=>v.id===bookingId),paid=booking?.paymentStatus==='APPROVED'?booking.invoice?.paidMinor||0:0,completed=b.refundLedger.filter(r=>r.bookingId===bookingId).reduce((n,r)=>n+r.amountMinor,0),reserved=b.refunds.filter(r=>r.bookingId===bookingId&&r.id!==excludeId&&activeRefund(r)).reduce((n,r)=>n+(r.approvedMinor||r.requestedMinor),0);
 return {paid,completed,reserved,remaining:Math.max(0,paid-completed-reserved)};
}
export function refundEligible(db:Database,bookingId:string,excludeId=''){
 const cfg=settingsFor(db).refund,booking=db.bookings.find(b=>b.id===bookingId),n=remainingRefund(db,bookingId,excludeId);
 const reason=!excludeId&&business(db)!.refunds.some(r=>r.bookingId===bookingId&&activeRefund(r))?'An active refund request already exists for this booking.':!cfg.enabled?'Refund requests are disabled in demo settings.':!booking?.invoice||booking.paymentStatus!=='APPROVED'?'An approved paid invoice is required.':!cfg.eligibleStatuses.includes(booking.status as 'CONFIRMED')||cfg.nonRefundableRoomIds.includes(booking.roomId)?'This booking is non-refundable under the configured demo policy.':clock(db)>Date.parse(booking.invoice.issuedAt)+cfg.windowDays*86400000?'Outside the configured refund request window.':n.remaining<=0?'No refundable amount remains.':undefined;
 return {...n,eligible:!reason,reason,maxMinor:Math.max(0,Math.min(n.remaining,Math.floor(n.paid*cfg.maxPercent/100)-n.completed-n.reserved))};
}
export function completedRefunds(db:Database){return business(db)?.refundLedger||[]}
export function reverseRefundPoints(db:Database,refund:Refund){const state=business(db)!,booking=db.bookings.find(b=>b.id===refund.bookingId)!;for(const event of state.points.filter(e=>e.bookingId===booking.id&&['Booking earn','Bonus'].includes(e.kind)&&e.points>0)){const refunded=state.refundLedger.filter(r=>r.bookingId===booking.id).reduce((n,r)=>n+r.amountMinor,0),prior=-state.points.filter(e=>e.id.startsWith('reverse:'+event.id+':')).reduce((n,e)=>n+e.points,0),points=Math.max(0,Math.floor(event.points*Math.min(1,refunded/refund.paidMinor))-prior);if(points)state.points.push({id:'reverse:'+event.id+':'+refund.id,customerId:event.customerId,bookingId:booking.id,reference:refund.id,points:-points,at:iso(clock(db)),kind:'Refund reversal'})}}
export function saveSettings(db:Database,next:BusinessSettings,reason:string){const b=business(db)!;b.history.unshift({at:iso(clock(db)),version:b.settingsVersion,reason,settings:structuredClone(b.settings),bookingConfig:structuredClone(db.enhancements!.config)});b.history=b.history.slice(0,50);b.settings=next;b.settingsVersion++}
