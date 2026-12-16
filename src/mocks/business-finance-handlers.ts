import {http} from 'msw';
import {z} from 'zod';
import {read,save,customer,actor} from './db';
import {runBusiness,businessAdmin,businessAudit} from './business-handlers';
import {business,settingsFor,refundEligible,remainingRefund,activeRefund,notifyBusiness,reverseRefundPoints,loyaltyState,linkReferral,referralCode,saveSettings} from '../domain/business-rules';
import {businessSettingsSchema} from '../domain/business-model';
import {configSchema} from '../domain/enhancement-model';
import type {Refund} from '../domain/business-model';
import {DomainError,clock,iso} from '../domain/rules';
const base='/api/demo/business',reason=z.string().trim().min(3).max(240),amount=z.number().int().min(1).max(100000000),documents=z.array(z.enum(['DEMO refund evidence','DEMO supporting note','DEMO payment sample'])).max(3);
const safeRefund=(r:Refund)=>({...r,history:r.history.filter(h=>!h.internal)});
export const businessFinanceHandlers=[
 http.get(base+'/refund-eligibility/:id',({request,params})=>runBusiness(()=>{const db=read(),p=actor(request,db),b=db.bookings.find(b=>b.id===params.id);if(p.kind==='reviewer')throw new DomainError('FORBIDDEN','Refund policy access requires owner or super administrator.',403);if(!b||p.kind==='customer'&&b.customerId!==p.id)throw new DomainError('NOT_FOUND','Booking unavailable.',404);return refundEligible(db,b.id)})),
 http.post(base+'/refunds',({request})=>runBusiness(async()=>{
  const x=z.object({bookingId:z.string(),requestedMinor:amount,reason,explanation:z.string().max(1000),documents}).parse(await request.json()),db=read(),p=customer(request,db),b=db.bookings.find(b=>b.id===x.bookingId&&b.customerId===p.id),state=business(db)!;if(!b)throw new DomainError('BOOKING','Own booking required.',404);
  const eligible=refundEligible(db,b.id),cfg=settingsFor(db).refund;if(!eligible.eligible)throw new DomainError('ELIGIBILITY',eligible.reason!,409);if(state.refunds.some(r=>r.bookingId===b.id&&activeRefund(r)))throw new DomainError('DUPLICATE','One active refund request per booking.',409);
  if(x.requestedMinor>eligible.maxMinor||x.requestedMinor===eligible.maxMinor&&!cfg.allowFull||x.requestedMinor<eligible.maxMinor&&!cfg.allowPartial)throw new DomainError('AMOUNT','Requested amount is outside the eligible full/partial refund policy.',409);
  const r:Refund={id:crypto.randomUUID(),...x,customerId:p.id,paidMinor:eligible.paid,approvedMinor:0,status:'REQUESTED',createdAt:iso(clock(db)),policy:structuredClone(cfg),history:[{id:crypto.randomUUID(),at:iso(clock(db)),actor:p.name,action:'REQUESTED',message:x.reason,internal:false}]};state.refunds.push(r);businessAudit(db,p.name,'Refund requested',r.id,x.reason);notifyBusiness(db,p.id,b.id,'Refund requested','Your fictional refund is awaiting administrative review.');save(db);return safeRefund(r);
 })),
 http.post(base+'/refunds/:id',({request,params})=>runBusiness(async()=>{
  const x=z.object({action:z.enum(['review','information','resubmit','approve','reject','process','complete','cancel','note']),reason,approvedMinor:amount.optional(),documents:documents.optional()}).parse(await request.json()),db=read(),p=actor(request,db),state=business(db)!,r=state.refunds.find(r=>r.id===params.id);if(!r||p.kind==='customer'&&r.customerId!==p.id)throw new DomainError('NOT_FOUND','Refund unavailable.',404);
  if(p.kind!=='customer')businessAdmin(request,db);else if(!['resubmit','cancel'].includes(x.action))throw new DomainError('FORBIDDEN','Administrator action required.',403);
  if(x.action==='complete'&&r.status==='COMPLETED'&&state.refundLedger.some(e=>e.refundId===r.id))return p.kind==='customer'?safeRefund(r):r;
  if(['COMPLETED','CANCELLED','REJECTED'].includes(r.status))throw new DomainError('STATE','This refund is closed.',409);
  const allowed=x.action==='review'?r.status==='REQUESTED':x.action==='information'?r.status==='UNDER_REVIEW':x.action==='resubmit'?p.kind==='customer'&&r.status==='ADDITIONAL_INFORMATION_REQUIRED':x.action==='approve'||x.action==='reject'?r.status==='UNDER_REVIEW':x.action==='process'?['APPROVED','PARTIALLY_APPROVED'].includes(r.status):x.action==='complete'?r.status==='PROCESSING':x.action==='cancel'?p.kind!=='customer'||r.status!=='PROCESSING':true;
  if(!allowed)throw new DomainError('STATE','This action is not allowed in the current refund state.',409);
  if(x.action==='review')r.status='UNDER_REVIEW';if(x.action==='information')r.status='ADDITIONAL_INFORMATION_REQUIRED';if(x.action==='resubmit'){r.status='REQUESTED';r.documents=x.documents||r.documents}
  if(x.action==='approve'){
   const n=remainingRefund(db,r.bookingId,r.id),max=Math.min(n.remaining,Math.floor(r.paidMinor*r.policy.maxPercent/100)-n.completed-n.reserved);if(!x.approvedMinor||x.approvedMinor>r.requestedMinor||x.approvedMinor>max||x.approvedMinor<r.requestedMinor&&!r.policy.allowPartial)throw new DomainError('AMOUNT','Approval exceeds the snapshotted policy/request/remaining amount.',409);
   r.approvedMinor=x.approvedMinor;r.status=x.approvedMinor===r.requestedMinor?'APPROVED':'PARTIALLY_APPROVED';
  }
  if(x.action==='reject')r.status='REJECTED';if(x.action==='cancel')r.status='CANCELLED';if(x.action==='process')r.status='PROCESSING';
  if(x.action==='complete'){
   if(r.approvedMinor<=0||r.approvedMinor>remainingRefund(db,r.bookingId,r.id).remaining)throw new DomainError('AMOUNT','Insufficient remaining paid amount.',409);
   r.status='COMPLETED';r.completedAt=iso(clock(db));r.completionReference='RF-'+r.id;
   if(!state.refundLedger.some(e=>e.refundId===r.id))state.refundLedger.push({id:'refund:'+r.id,refundId:r.id,bookingId:r.bookingId,customerId:r.customerId,amountMinor:r.approvedMinor,at:r.completedAt,reference:r.completionReference});
   reverseRefundPoints(db,r);state.referrals.filter(e=>e.bookingId===r.bookingId&&e.status==='Successful').forEach(e=>e.reviewRequired=true);
  }
  r.history.push({id:crypto.randomUUID(),at:iso(clock(db)),actor:p.name,action:x.action,message:x.reason,internal:x.action==='note'});businessAudit(db,p.name,'Refund '+x.action,r.id,x.reason);if(x.action!=='note')notifyBusiness(db,r.customerId,r.bookingId,'Refund '+r.status.replaceAll('_',' ').toLowerCase(),x.reason);save(db);return p.kind==='customer'?safeRefund(r):r;
 })),
 http.post(base+'/redeem',({request})=>runBusiness(async()=>{
  const x=z.object({rewardId:z.string(),key:z.string().min(8).max(100)}).parse(await request.json()),db=read(),p=customer(request,db),state=business(db)!;
  const existing=state.rewardEvents.find(e=>e.id===x.key);if(existing){if(existing.customerId!==p.id||existing.rewardId!==x.rewardId)throw new DomainError('KEY','Redemption key is already used.',409);return loyaltyState(db,p.id)}
  const l=loyaltyState(db,p.id),r=l.rewards.find(r=>r.id===x.rewardId);if(!l.eligible||!r||r.used>=r.limit||l.balance<r.points||l.obligation>0)throw new DomainError('POINTS','Reward limit, eligibility or available points prevent redemption.',409);
  state.rewardEvents.push({id:x.key,customerId:p.id,rewardId:r.id,name:r.name,points:r.points,at:iso(clock(db))});if(r.benefitType!=='Experience')state.benefits.push({id:'reward:'+x.key,customerId:p.id,name:r.name,type:r.benefitType,valueMinor:r.valueMinor,serviceId:r.serviceId,expiresAt:iso(clock(db)+r.validDays*86400000),source:x.key});
  businessAudit(db,p.name,'Redeemed fictional benefit',r.id,'Points debited once');save(db);return loyaltyState(db,p.id);
 })),
 http.post(base+'/referrals',({request})=>runBusiness(async()=>{
  const x=z.object({parentId:z.string().optional(),childId:z.string().optional(),code:z.string().optional()}).parse(await request.json()),db=read(),p=actor(request,db);let parentId=x.parentId||'',childId=x.childId||'';if(p.kind==='customer'){childId=p.id;parentId=db.customers.find(c=>referralCode(c.id)===x.code)?.id||''}else businessAdmin(request,db);
  const r=linkReferral(db,parentId,childId);businessAudit(db,p.name,'Linked direct referral',r.id,'Pending qualifying approved booking');save(db);return r;
 })),
 http.post(base+'/settings',({request})=>runBusiness(async()=>{
  const x=z.object({settings:businessSettingsSchema,bookingConfig:configSchema,reason}).parse(await request.json()),db=read(),p=businessAdmin(request,db),b=business(db)!;
  if(x.settings.referral.depth<b.settings.referral.depth){for(const r of b.referrals){let depth=1,node=r.parentId;while(b.referrals.some(e=>e.childId===node)){node=b.referrals.find(e=>e.childId===node)!.parentId;depth++}if(depth>x.settings.referral.depth)throw new DomainError('DEPTH','Configured depth cannot hide existing relationships.',409)}}
  if(x.settings.refund.nonRefundableRoomIds.some(id=>!db.rooms.some(r=>r.id===id)))throw new DomainError('ROOM','Non-refundable room must exist.');const ids=db.services.map(s=>s.id);if(x.settings.loyalty.rewards.some(r=>r.benefitType==='Complimentary service'&&!ids.includes(r.serviceId))||x.settings.referral.rewardType==='Complimentary service'&&!ids.includes(x.settings.referral.serviceId))throw new DomainError('SERVICE','Choose an existing complimentary service.');
  saveSettings(db,x.settings,x.reason);db.enhancements!.configHistory.unshift({at:iso(clock(db)),version:db.enhancements!.configVersion,reason:x.reason,config:structuredClone(db.enhancements!.config)});db.enhancements!.config=x.bookingConfig;db.enhancements!.configVersion++;businessAudit(db,p.name,'Saved unified configuration','settings',x.reason);save(db);return {version:b.settingsVersion};
 }))
];
