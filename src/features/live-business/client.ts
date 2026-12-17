import {z} from 'zod';
import {authApi,AuthError,authMessage} from '../live-auth/client';

const metadata=z.record(z.string(),z.unknown());
export const profileSchema=z.object({account_id:z.string(),profile:metadata,identity_status:z.string(),identity_snapshot:metadata,identity_expires_at:z.string().nullable(),booking_eligible:z.boolean(),identity_validation:z.literal('simulated')});
export const uploadSchema=z.object({id:z.string(),purpose:z.string(),status:z.string(),size:z.number(),content_type:z.string(),expires_at:z.string(),validation:metadata});
export const roomSchema=z.object({id:z.string(),name:z.string(),description:z.string(),capacity:z.number(),hourly_minor:z.number(),min_minutes:z.number(),max_minutes:z.number(),step_minutes:z.number(),buffer_minutes:z.number(),extras:z.array(z.object({id:z.string(),name:z.string(),amount_minor:z.number(),per_hour:z.boolean(),mandatory:z.boolean()})),opening:z.array(z.object({weekday:z.number(),start_minute:z.number(),end_minute:z.number()})),timezone:z.string(),optional_fees:z.array(z.object({id:z.string(),name:z.string()})).default([])});
export const quoteSchema=z.object({fingerprint:z.string().optional(),currency:z.string(),total_minor:z.number(),lines:z.array(z.object({name:z.string(),amount_minor:z.number()})),policy:metadata,applied_offer:z.object({id:z.string(),name:z.string(),kind:z.literal('promo_code').optional()}).optional()});
export const bookingSchema=z.object({id:z.string(),reference:z.string(),owner_id:z.string(),room_id:z.string(),status:z.string(),start_at:z.string(),end_at:z.string(),expires_at:z.string(),server_now:z.string(),quote:quoteSchema,payment:metadata,invoice:metadata});
export const refundSchema=z.object({id:z.string(),booking_id:z.string(),status:z.string(),requested_minor:z.number(),approved_minor:z.number(),completion_available:z.boolean().default(false),reason:z.string(),history:z.array(metadata),policy:metadata});
export const eventSchema=z.object({id:z.string(),kind:z.string(),booking_id:z.string().nullable(),amount_minor:z.number(),points:z.number(),data:metadata,created_at:z.string()});
export const eventsSchema=z.object({points_balance:z.number(),points_obligation:z.number(),events:z.array(eventSchema)});
export const dashboardSchema=z.object({bookings:z.number(),pending_review:z.number(),income_minor:z.number(),refund_minor:z.number(),net_minor:z.number(),currency:z.string(),simulated_financial_processing:z.boolean()});
export type Profile=z.infer<typeof profileSchema>;
export type Upload=z.infer<typeof uploadSchema>;
export type Room=z.infer<typeof roomSchema>;
export type Booking=z.infer<typeof bookingSchema>;
export type Refund=z.infer<typeof refundSchema>;
export type Quote=z.infer<typeof quoteSchema>;
export type BookingRequest={room_id:string;start_at:string;duration_minutes:number;guests:number;services:string[];fee_ids?:string[];discount_code:string;quote_fingerprint?:string;idempotency_key:string};
async function parsed<S extends z.ZodType>(schema:S,path:string,method='GET',body?:unknown):Promise<z.output<S>>{return schema.parse(await authApi.requestBusiness(path,method,body))}
const rewardSchema=z.object({id:z.string(),name:z.string(),description:z.string(),points:z.number(),active:z.boolean(),quantity:z.number(),per_customer:z.number(),valid_from:z.string(),valid_until:z.string(),used:z.number()});
export const offerPricingSchema=z.object({
 percent:z.number().int().min(1).max(100).optional(),fixed_minor:z.number().int().min(1).max(100000000).optional(),priority:z.number().int().min(0).max(10000),
 starts_at:z.string(),ends_at:z.string(),room_id:z.string().nullable().optional(),
 tier:z.enum(['bronze','silver','gold','platinum']).optional(),
 max_uses:z.number().int().min(1).max(1000000).optional(),
 recurring:z.object({weekdays:z.array(z.number().int()),start_minute:z.number().int(),end_minute:z.number().int()}).optional(),
});
export type OfferPricing=z.infer<typeof offerPricingSchema>;
type CatalogueDraft={name:string;description:string;active:boolean;pricing?:OfferPricing;image_asset?:string;code?:string};
const catalogueRecord=z.object({id:z.string(),draft:metadata,published:metadata,room_count:z.number().optional(),usage_count:z.number().optional()});
const commercialRuleSchema=z.object({
 id:z.string(),name:z.string(),active:z.boolean(),starts_at:z.string(),ends_at:z.string(),
 weekdays:z.array(z.number()),calendar:z.enum(['all','regular','holiday']),
 start_minute:z.number(),end_minute:z.number(),minimum_minutes:z.number(),maximum_minutes:z.number(),
});
const rateBandSchema=commercialRuleSchema.extend({mode:z.enum(['hourly','fixed']),amount_minor:z.number(),priority:z.number()});
const conditionalFeeSchema=commercialRuleSchema.extend({mode:z.enum(['flat','percent']),value:z.number(),mandatory:z.boolean(),minimum_guests:z.number()});
const durationTemplateSchema=z.object({id:z.string(),name:z.string(),active:z.boolean(),min_minutes:z.number(),max_minutes:z.number(),step_minutes:z.number()});
const commercialRoomSchema=z.object({
 id:z.string(),name:z.string(),revision:z.string(),rate_bands:z.array(rateBandSchema).default([]),
 conditional_fees:z.array(conditionalFeeSchema).default([]),holiday_dates:z.array(z.string()).default([]),
 min_minutes:z.number(),max_minutes:z.number(),step_minutes:z.number(),duration_template_id:z.string().nullable().optional(),
});
export type RateBand=z.infer<typeof rateBandSchema>;
export type ConditionalFee=z.infer<typeof conditionalFeeSchema>;
export type DurationTemplate=z.infer<typeof durationTemplateSchema>;
type CommercialChange={rooms:{id:string;revision:string}[];rate?:RateBand;fee?:ConditionalFee;duration_template_id?:string;holiday_dates?:string[]};
export const businessApi={
 commercialRooms:(offset:number)=>parsed(z.array(commercialRoomSchema),'/admin/commercial-rooms?offset='+offset),
 durationTemplates:(offset:number)=>parsed(z.array(durationTemplateSchema),'/admin/duration-templates?offset='+offset),
 saveDurationTemplate:(body:Omit<DurationTemplate,'id'>,id?:string)=>parsed(durationTemplateSchema,
  '/admin/duration-templates'+(id?'/'+encodeURIComponent(id):''),'POST',body),
 applyCommercialChange:(body:CommercialChange)=>parsed(z.array(commercialRoomSchema),'/admin/commercial-rooms/bulk','POST',body),
 commercialHistory:(id:string,offset:number)=>parsed(z.array(z.object({id:z.string(),at:z.string(),before:metadata,after:metadata})),
  '/admin/commercial-rooms/'+encodeURIComponent(id)+'/history?offset='+offset),
 paymentInstructions:()=>parsed(z.object({bank_label:z.string(),instructions:z.string(),account_reference:z.string(),currency:z.string(),simulated_only:z.boolean()}),'/payment-instructions'),
 rewards:(offset=0)=>parsed(z.array(rewardSchema),'/rewards?limit=20&offset='+offset),
 createReward:(body:unknown)=>parsed(rewardSchema,'/admin/rewards','POST',body),
 redeem:(id:string,key:string)=>authApi.requestBusiness('/rewards/'+encodeURIComponent(id)+'/redeem','POST',{idempotency_key:key}),
 referrals:()=>parsed(z.object({my_referral_account_id:z.string(),referrer_account_id:z.string().nullable(),direct_referrals:z.array(z.object({account_id:z.string(),qualified:z.boolean()})),indirect_rewards_enabled:z.boolean()}),'/referrals'),
 linkReferral:(referrer_account_id:string)=>authApi.requestBusiness('/referrals','POST',{referrer_account_id}),
 catalogue:(kind:string,offset=0,q="")=>parsed(z.object({coverage:z.enum(['REPRESENTATIVE','CONNECTED']),operational_engine_connected:z.boolean(),records:z.array(catalogueRecord)}),'/admin/catalogues/'+encodeURIComponent(kind)+'?'+new URLSearchParams({limit:'20',offset:String(offset),...(q?{q}:{})})),
 categoryRooms:(categoryId:string,q:string,offset:number)=>parsed(z.array(z.object({
  id:z.string(),name:z.string(),category_id:z.string().nullable(),
 })),'/admin/room-category-assignments?'+new URLSearchParams({q,limit:'20',offset:String(offset),...(categoryId?{category_id:categoryId}:{})})),
 assignRoomCategory:(id:string,category_id:string|null,expected_category_id:string|null)=>parsed(
  z.object({id:z.string(),category_id:z.string().nullable()}),'/admin/room-category-assignments/'+encodeURIComponent(id),'POST',{category_id,expected_category_id}),
 staffQuotePreview:(selection:BookingRequest,customer_id?:string)=>parsed(
  z.object({available:z.boolean(),quote:quoteSchema,server_now:z.string()}),'/admin/quote-preview','POST',{selection,...(customer_id?{customer_id}:{})}),
 publishedCatalogue:(kind:'content'|'offers',offset:number)=>parsed(z.array(z.object({id:z.string(),name:z.string(),description:z.string(),image_asset:z.string().regex(/^\/images\/room-[1-6]\.webp$/).optional()})),'/catalogues/'+kind+'/published?'+new URLSearchParams({limit:'20',offset:String(offset)})),
 createCatalogue:(kind:string,body:unknown)=>parsed(catalogueRecord,'/admin/catalogues/'+encodeURIComponent(kind),'POST',body),
 updatePublicCatalogueDraft:(kind:string,id:string,body:CatalogueDraft)=>parsed(catalogueRecord,'/admin/catalogues/'+encodeURIComponent(kind)+'/'+encodeURIComponent(id),'POST',body),
 publishCatalogue:(kind:string,id:string)=>authApi.requestBusiness('/admin/catalogues/'+encodeURIComponent(kind)+'/'+encodeURIComponent(id)+'/publish','POST'),
 journal:(offset=0)=>parsed(z.array(z.object({id:z.string(),kind:z.string(),booking_id:z.string().nullable(),amount_minor:z.number(),created_at:z.string(),data:metadata})),'/admin/journal?limit=20&offset='+offset),
 postJournal:(body:unknown)=>authApi.requestBusiness('/admin/journal','POST',body),
 profile:()=>parsed(profileSchema,'/profile'),
 saveProfile:(body:unknown)=>parsed(profileSchema,'/profile','POST',body),
 submitIdentity:(body:unknown)=>parsed(profileSchema,'/identity/submit','POST',body),
 identityQueue:(offset=0)=>parsed(z.array(profileSchema),'/admin/identity?limit=20&offset='+offset),
 reviewIdentity:(id:string,status:string,reason:string)=>parsed(profileSchema,'/admin/identity/'+encodeURIComponent(id),'POST',{status,reason}),
 rooms:()=>parsed(z.array(roomSchema),'/rooms'),
 createRoom:(body:unknown)=>parsed(roomSchema,'/admin/rooms','POST',body),
 offerSlots:(body:BookingRequest)=>parsed(z.array(z.object({
  start_at:z.string(),offer:z.object({id:z.string(),name:z.string()}),
 })),'/availability/offer-slots','POST',body),
 availability:(body:BookingRequest)=>parsed(z.object({available:z.boolean(),quote:quoteSchema,server_now:z.string()}),'/availability','POST',body),
 reserve:(body:BookingRequest)=>parsed(bookingSchema,'/bookings','POST',body),
 bookings:(admin=false,offset=0)=>parsed(z.array(bookingSchema),(admin?'/admin':'')+'/bookings?limit=20&offset='+offset),
 submitPayment:(id:string,upload_id:string)=>parsed(bookingSchema,'/bookings/'+encodeURIComponent(id)+'/payment','POST',{upload_id}),
 reviewPayment:(id:string,approve:boolean,reason:string)=>parsed(bookingSchema,'/admin/bookings/'+encodeURIComponent(id)+'/payment','POST',{approve,reason}),
 bookingAction:(id:string,action:'cancel'|'complete',reason:string)=>parsed(bookingSchema,'/bookings/'+encodeURIComponent(id)+'/actions','POST',{action,reason}),
 refunds:(admin=false,offset=0,filters:Record<string,string>={})=>parsed(z.array(refundSchema),'/refunds?'+new URLSearchParams({admin_view:String(admin),limit:'20',offset:String(offset),...filters})),
 requestRefund:(id:string,amount_minor:number,reason:string)=>parsed(refundSchema,'/bookings/'+encodeURIComponent(id)+'/refunds','POST',{amount_minor,reason}),
 refundAction:(id:string,action:string,amount_minor:number,reason:string)=>parsed(refundSchema,'/refunds/'+encodeURIComponent(id)+'/actions','POST',{action,amount_minor,reason}),
 events:(offset=0)=>parsed(eventsSchema,'/events?limit=20&offset='+offset),
 dashboard:()=>parsed(dashboardSchema,'/admin/dashboard'),
 configuration:()=>parsed(z.object({policy:metadata,provisional_demo_rules:z.boolean(),identity_statuses:z.array(z.string())}),'/configuration'),
 saveConfiguration:(body:unknown)=>authApi.requestBusiness('/admin/configuration','POST',body),
 uploads:(offset=0)=>parsed(z.array(uploadSchema),'/uploads?limit=20&offset='+offset),
 cancelUpload:(id:string)=>parsed(uploadSchema,'/uploads/'+encodeURIComponent(id)+'/cancel','POST'),
 completeUpload:(id:string)=>parsed(uploadSchema,'/uploads/'+encodeURIComponent(id)+'/complete','POST'),
 downloadUpload:async(id:string)=>parsed(z.object({download_url:z.string().url()}),'/uploads/'+encodeURIComponent(id)+'/download','POST'),
 upload:async(file:File,purpose:string,onStage:(stage:string)=>void)=>{
  const mime=purpose==='payment_slip'?['image/jpeg','image/png','image/webp','application/pdf']:['image/jpeg','image/png','application/pdf'];
  if(!mime.includes(file.type)||file.size<=0||file.size>5*1024*1024)throw new Error('Live documents: choose a supported synthetic document up to 5 MB.');
  onStage('Creating private upload…');
  const intent=await parsed(uploadSchema.extend({upload_url:z.string().url(),method:z.literal('PUT'),headers:z.record(z.string(),z.string())}),'/uploads','POST',{purpose,content_type:file.type,size:file.size,synthetic_document:true});
  try{
   const signed=new URL(intent.upload_url);if(signed.protocol!=='https:')throw new Error('Unsafe upload destination');
   onStage('Uploading directly to private storage…');
   const result=await fetch(signed,{method:'PUT',body:file,headers:intent.headers,credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(120000)});
   if(!result.ok)throw new Error('Upload failed');
   onStage('Checking document…');
   return await businessApi.completeUpload(intent.id);
  }catch{throw new Error('Live documents: upload was interrupted or rejected. Review the upload record before retrying.');}
 },
 invoice:(id:string)=>authApi.businessBlob('/bookings/'+encodeURIComponent(id)+'/invoice'),
};
export function businessMessage(error:unknown):string{
 if(error instanceof AuthError){const messages:Record<string,string>={category_in_use:'Unassign the rooms before deactivating this category.',category_changed:'The room assignment changed. Refresh before saving.',promo_code_conflict:'This promo code is already published and active.',commercial_changed:'A room changed. Refresh and review all targets before applying the batch.',commercial_invalid:'Check room rule limits and overlapping rate bands.',fee_ineligible:'Remove optional fees that are unavailable for this session.',quote_changed:'Prices or policies changed. Check availability and accept the updated quote.',identity_required:'Complete current identity verification before booking or submitting payment.',reservation_conflict:'That room and time are reserved. Choose another slot.',hold_expired:'Your reservation expired. Select an available session again.',slip_not_ready:'Choose a cleared payment-slip document from your uploads.',document_quarantined:'This document is still quarantined and cannot be previewed.',storage_unconfigured:'Private GCS storage has not been configured.',storage_unavailable:'Private storage is unavailable. Your data has not been replaced with mock success.',refund_active:'This booking already has an active refund request.',refund_amount:'The requested amount exceeds the eligible remaining payment.',refund_state:'This refund action is not available in its current state.',outside_hours:'Choose a session within the room’s configured opening hours.',room_closed:'This room is closed on the selected date.',booking_limits:'Check the configured guest and duration limits.',invalid_request:'Check the required fields and configured limits.',documents_required:'Select your cleared front and back identity documents.',profile_incomplete:'Complete your synthetic personal profile first.',discount_invalid:'This discount code is not eligible.',upload_limit:'Finish or cancel existing uploads before adding more.',insufficient_points:'You do not have enough available points to redeem this reward.',reward_limit:'Reward stock or your redemption limit has been reached.',reward_ineligible:'This reward is not currently eligible.',configuration_required:'An administrator must save the operating policy before referral linking.',referral_too_late:'Referrals must be linked before the first booking.',referral_exists:'Your referral relationship is already recorded.',referral_cycle:'Self-referrals and circular relationships are not permitted.'};return messages[error.code]||authMessage(error)}
 return authMessage(error);
}
