import type {Database} from './model';
import type {BusinessSettings,PointEvent} from './business-model';
import {businessSettingsSchema,DEFAULT_BUSINESS} from './business-model';
import {MigrationError,migrationAssert} from './migration-error';
/** These fields were added to an earlier v1 without a migration. Never replace defined values. */
export function upgradeHistoricalSettings(settings:BusinessSettings,path='enhancements.business.settings'){
 migrationAssert(settings&&typeof settings==='object',path,'Expected saved settings.');
 const groups=['general','payment','refund','loyalty','referral','website','appearance','notifications','invoice','inventory','security','data'] as const;
 for(const group of groups)migrationAssert(settings[group]&&typeof settings[group]==='object',path+'.'+group,'Missing historical settings group; explicit recovery required.');
 const additions={refund:['allowFull','allowPartial','eligibleStatuses','nonRefundableRoomIds'],loyalty:['discountSelection','stackDiscounts'],referral:['rewardType','rewardValueMinor','serviceId']} as const;
 for(const [group,keys] of Object.entries(additions))for(const key of keys){const target=settings[group as keyof BusinessSettings] as unknown as Record<string,unknown>,defaults=DEFAULT_BUSINESS[group as keyof BusinessSettings] as unknown as Record<string,unknown>;if(target[key]===undefined)target[key]=structuredClone(defaults[key])}
 migrationAssert(Array.isArray(settings.loyalty.rewards),path+'.loyalty.rewards','Expected saved reward records.');
 for(const reward of settings.loyalty.rewards){if(reward.benefitType===undefined)reward.benefitType='Experience';if(reward.valueMinor===undefined)reward.valueMinor=0;if(reward.serviceId===undefined)reward.serviceId='';if(reward.validDays===undefined)reward.validDays=365}
 const parsed=businessSettingsSchema.safeParse(settings);if(!parsed.success)throw new MigrationError(path+'.'+parsed.error.issues[0].path.join('.'),parsed.error.issues[0].message);
}
export function migrateBusinessState(db:Database){
 const e=db.enhancements;migrationAssert(e,'enhancements','Enhancement foundation required.');
 if(e.business){
  const b=e.business,version=b.version as number;migrationAssert(version===1||version===2,'enhancements.business.version','Unsupported saved business version.');
  if(version===1){
   upgradeHistoricalSettings(b.settings);
   if(b.processedBookings===undefined){const handled=new Set(db.bookings.filter(v=>v.invoice&&v.paymentStatus==='APPROVED').map(v=>v.id));for(const event of b.points||[])if(event.bookingId)handled.add(event.bookingId);b.processedBookings=[...handled]}
   if(b.benefits===undefined)b.benefits=[];
   for(const refund of b.refunds||[]){const policy=refund.policy;migrationAssert(policy&&typeof policy==='object','enhancements.business.refunds.policy','Missing accepted refund policy.');for(const key of ['allowFull','allowPartial','eligibleStatuses','nonRefundableRoomIds'] as const)if(policy[key]===undefined)(policy as unknown as Record<string,unknown>)[key]=structuredClone(DEFAULT_BUSINESS.refund[key])}
   b.version=2;
  }
  const parsed=businessSettingsSchema.safeParse(b.settings);if(!parsed.success)throw new MigrationError('enhancements.business.settings.'+parsed.error.issues[0].path.join('.'),parsed.error.issues[0].message);
  for(const key of ['processedBookings','benefits','refunds','refundLedger','points','rewardEvents','referrals','advertisements','content','hero','metrics','notifications','history'] as const)migrationAssert(Array.isArray(b[key]),'enhancements.business.'+key,'Missing or invalid saved collection.');
  return version===1;
 }
 const settings=structuredClone(DEFAULT_BUSINESS);
 settings.loyalty.rewards=(db.records.A25||[]).map(r=>({id:r.id,name:r.name,description:r.detail,points:r.points??(parseInt(r.value||'',10)||100),limit:1,benefitType:'Experience',valueMinor:0,serviceId:'',validDays:365,from:'',to:'',active:r.status==='Active'}));
 const points:PointEvent[]=db.bookings.flatMap(b=>b.invoice&&b.paymentStatus==='APPROVED'?[{id:'earn:'+b.id,customerId:b.customerId,bookingId:b.id,reference:b.reference,points:Math.floor(b.invoice.paidMinor/10000),at:b.invoice.issuedAt,kind:'Legacy earn' as const}]:[]);
 e.business={version:2,processedBookings:db.bookings.filter(b=>b.invoice&&b.paymentStatus==='APPROVED').map(b=>b.id),benefits:[],settings,settingsVersion:1,history:[],refunds:[],refundLedger:[],points,rewardEvents:Object.entries(db.accountMeta||{}).flatMap(([customerId,m])=>m.redemptions.map(r=>({...r,customerId}))),referrals:[],advertisements:[],content:[],hero:[],metrics:[],notifications:[]};
 return true;
}
