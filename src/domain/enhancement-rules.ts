import {business,loyaltyState,settingsFor} from './business-rules';
import type {Database,Selection,Quote,Customer,Room} from './model';
import type {Scope,CommercialRule,Schedule} from './enhancement-model';
import {DEFAULT_CONFIG,profileCompletion} from './enhancement-model';
import {DomainError,clock,venueDate,venueInstant,nextDate,overlap} from './rules';
export const configFor=(db:Database)=>db.enhancements?.config||DEFAULT_CONFIG;
export const publishedRoom=(r:Room)=>r.active&&(!r.publication||r.publication==='Published');
export function scopeMatches(rule:Scope,s:Selection,db:Database,customerId?:string,base=0){
 const r=db.rooms.find(r=>r.id===s.roomId),c=db.customers.find(c=>c.id===customerId),day=new Date(s.date+'T12:00Z').getUTCDay();
 return (!rule.roomId||rule.roomId===s.roomId)&&(!rule.category||rule.category===r?.category)&&(!rule.from||s.date>=rule.from)&&(!rule.to||s.date<=rule.to)&&(!rule.days?.length||rule.days.includes(day))&&(!rule.start||s.start>=rule.start)&&(!rule.end||s.start<rule.end)&&(!rule.minDuration||s.duration>=rule.minDuration)&&(!rule.exactDuration||s.duration===rule.exactDuration)&&(!rule.minGuests||s.guests>=rule.minGuests)&&(!rule.maxGuests||s.guests<=rule.maxGuests)&&(!rule.assetId||!!db.enhancements?.assets.some(a=>a.id===rule.assetId&&a.roomId===s.roomId&&a.status==='In use'&&a.condition==='Good'))&&(!rule.minValueMinor||base>=rule.minValueMinor)&&(!rule.segment||rule.segment==='All'||rule.segment==='Verified'&&!!c?.verifiedEmail||rule.segment==='Loyalty'&&db.bookings.some(b=>b.customerId===c?.id&&!!b.invoice))&&(!rule.tier||rule.tier===tierFor(db,c));
}
const tierFor=(db:Database,c?:Customer)=>{const n=db.bookings.filter(b=>b.customerId===c?.id&&b.invoice).reduce((sum,b)=>sum+Math.floor(b.invoice!.paidMinor/10000),0);if(business(db)&&c)return loyaltyState(db,c.id).tier;return n>=1000?'Platinum':n>=500?'Gold':n>=200?'Silver':'Bronze'};
export const ruleOrder=(a:CommercialRule,b:CommercialRule)=>b.priority-a.priority+0||(Number(!!b.roomId)-Number(!!a.roomId))||a.id.localeCompare(b.id);
export function applicableRules(db:Database,s:Selection,kind:CommercialRule['kind'],customerId?:string,base=0){return (db.enhancements?.commercial||[]).filter(r=>r.kind===kind&&r.active&&(kind!=='offer'||r.published)&&(!r.maxUses||r.uses<r.maxUses)&&scopeMatches(r,s,db,customerId,base)).sort(ruleOrder)}
export function scheduleWindows(db:Database,date:string,roomId:string){
 const cfg=configFor(db),all=db.enhancements?.schedules||[];
 const forDate=(d:string)=>{const day=new Date(d+'T12:00Z').getUTCDay(),matches=all.filter(r=>r.active&&r.days.includes(day)&&(!r.from||d>=r.from)&&(!r.to||d<=r.to)&&(!r.roomId||r.roomId===roomId));const specific=matches.filter(r=>r.roomId===roomId),pick=specific.length?specific:matches;
  const schedules:Pick<Schedule,'intervals'|'overnight'|'bufferMinutes'>[]=pick.length?pick:[{intervals:[{start:'10:00',end:'23:00'}],overnight:false,bufferMinutes:0}];
  return schedules.flatMap(r=>r.intervals.map(i=>{const from=venueInstant(d,i.start);let to=venueInstant(d,i.end);if(to<=from&&r.overnight)to+=86400000;return {from,to,buffer:r.bufferMinutes}})).filter(w=>w.to>w.from)};
 return {windows:[...forDate(nextDate(date,-1)),...forDate(date)],increment:cfg.startIncrement};
}
export function operatingReason(db:Database,s:Pick<Selection,'roomId'|'date'|'start'|'duration'>){
 const cfg=configFor(db),from=venueInstant(s.date,s.start),to=from+s.duration*3600000,mins=Number(s.start.slice(0,2))*60+Number(s.start.slice(3));
 if(s.duration<cfg.minDuration||s.duration>cfg.maxDuration)return `Choose ${cfg.minDuration}–${cfg.maxDuration} hours`;
 const {windows,increment}=scheduleWindows(db,s.date,s.roomId);
 if(mins%increment||!windows.some(w=>from>=w.from&&to<=w.to))return 'Outside applicable operating hours';
 for(const c of db.enhancements?.closures||[]){if(!c.active||c.kind==='Event'||c.roomId&&c.roomId!==s.roomId)continue;const a=venueInstant(c.from,c.start),b=venueInstant(c.to,c.end);if(overlap(from,to,a,b))return c.kind+': '+c.name}
}
export function bookingConditionReason(db:Database,s:Selection,customerId:string,now=clock(db)){
 const c=db.customers.find(c=>c.id===customerId),cfg=configFor(db);if(!c||c.status!=='Active')return 'An active unrestricted demo account is required.';if(!c.verifiedEmail)return 'Verify your demo email first.';
 const days=(venueInstant(s.date,s.start)-now)/86400000;if(days>cfg.maxAdvanceDays)return `Book within ${cfg.maxAdvanceDays} days.`;
 if(cfg.requirePolicies&&!s.policiesAccepted)return 'Accept the fictional booking policies.';
 for(const r of (db.enhancements?.conditions||[]).filter(r=>r.active&&scopeMatches(r,s,db,customerId)).sort((a,b)=>b.priority-a.priority||a.id.localeCompare(b.id))){
  const failed=r.type==='profile'?profileCompletion(c.profile)<r.value:r.type==='minDuration'?s.duration<r.value:r.type==='maxDuration'?s.duration>r.value:r.type==='advanceDays'?days>r.value:r.type==='minAdvanceHours'?days*24<r.value:r.type==='terms'?!s.policiesAccepted:r.type==='mandatoryService'?!s.extras.some(e=>e.serviceId===r.serviceId):false;
  if(failed)return r.message;
 }
}
export function configuredPrice(db:Database,s:Selection,customerId?:string){const r=db.rooms.find(r=>r.id===s.roomId)!;const price=applicableRules(db,s,'price',customerId)[0];return price?Math.round(price.amount*100)*(price.mode==='hourly'?s.duration:1):r.rateMinor*s.duration}
export function commercialAmounts(db:Database,s:Selection,base:number,legacyDiscount:number,customerId?:string,extras:Quote['extras']=[]){
 const offer=applicableRules(db,s,'offer',customerId,base)[0];let discount=legacyDiscount,offerId:string|undefined;
 const offerAmount=offer?Math.min(base,offer.mode==='percentage'?Math.round(base*offer.amount/100):Math.round(offer.amount*100)):0;
 let benefitId:string|undefined,serviceBenefitId:string|undefined;
 const state=business(db),l=state&&customerId?loyaltyState(db,customerId):undefined;
 const candidates=[{kind:'code',amount:legacyDiscount,id:undefined as string|undefined,service:false},{kind:'offer',amount:offerAmount,id:offer?.id,service:false},{kind:'loyalty',amount:l?Math.round(base*l.discount/100):0,id:undefined as string|undefined,service:false}];
 if(state&&customerId)for(const b of state.benefits.filter(b=>b.customerId===customerId&&!b.usedBookingId&&Date.parse(b.expiresAt)>clock(db))){const value=b.type==='Fixed discount'?Math.min(base,b.valueMinor):extras.filter(e=>e.serviceId===b.serviceId).reduce((n,e)=>n+e.amountMinor,0);candidates.push({kind:'loyalty',amount:value,id:b.id,service:b.type==='Complimentary service'})}
 const preference=settingsFor(db).loyalty.discountSelection,wanted=preference==='Prefer loyalty'?'loyalty':preference==='Prefer offer'?'offer':preference==='Prefer code'?'code':'';
 const winner=candidates.filter(c=>c.amount>0).sort((a,b)=>(wanted?Number(b.kind===wanted)-Number(a.kind===wanted):0)||b.amount-a.amount||(a.id||'').localeCompare(b.id||''))[0];
 discount=winner?.service?0:winner?.amount||0;offerId=winner?.kind==='offer'?winner.id:undefined;
 if(winner?.id&&winner.kind==='loyalty'){benefitId=winner.id;if(winner.service)serviceBenefitId=state!.benefits.find(b=>b.id===winner.id)?.serviceId}
 const lines:NonNullable<Quote['lines']>=[];
 for(const kind of ['fee','charge'] as const)for(const r of applicableRules(db,s,kind,customerId,base)){if(!r.mandatory&&!s.optionalRuleIds?.includes(r.id))continue;const quantity=r.basis==='hour'?s.duration:r.basis==='guest'?s.guests:1;const amount=Math.round((r.mode==='percentage'?(base-discount)*r.amount/100:r.amount*100)*quantity);lines.push({id:r.id,label:r.name,kind,amountMinor:amount})}
 return {discountMinor:discount,offerId,benefitId,serviceBenefitId,lines};
}
export function configuredBuffer(db:Database,s:Pick<Selection,'roomId'|'date'|'start'|'duration'>){const from=venueInstant(s.date,s.start),to=from+s.duration*3600000;return Math.max(0,...scheduleWindows(db,s.date,s.roomId).windows.filter(w=>from>=w.from&&to<=w.to).map(w=>w.buffer))}
export function priceRulesConflict(a:CommercialRule,b:CommercialRule){
 if(a.id===b.id||!a.active||!b.active||a.kind!=='price'||b.kind!=='price'||a.priority!==b.priority||a.roomId!==b.roomId||a.category!==b.category)return false;
 return (!a.exactDuration||!b.exactDuration||a.exactDuration===b.exactDuration)&&(!a.minGuests||!b.maxGuests||a.minGuests<=b.maxGuests)&&(!b.minGuests||!a.maxGuests||b.minGuests<=a.maxGuests)&&(!a.to||!b.from||a.to>=b.from)&&(!b.to||!a.from||b.to>=a.from)&&(!a.days?.length||!b.days?.length||a.days.some(d=>b.days!.includes(d)))&&(!a.start||!b.end||a.start<b.end)&&(!b.start||!a.end||b.start<a.end);
}
export function assertIntegrityTotals(q:Quote){if(!Number.isSafeInteger(q.totalMinor)||q.totalMinor<0||q.totalMinor>100000000)throw new DomainError('PRICE','Configured amount exceeds the safe demonstration limit.')}
