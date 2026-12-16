import type {EnhancementConfig} from '../domain/enhancement-model';
import {useUI} from '../app/store';
import {QueryClient} from '@tanstack/react-query';
import type {Booking,Database,ModuleRecord,Persona,Quote,Room,Selection,Service,Slot,Invoice,ReviewDecision,Customer,AccountMeta} from '../domain/model';
export class ApiError extends Error{constructor(public status:number,public code:string,message:string){super(message)}}
export async function api<T>(path:string,method='GET',body?:unknown):Promise<T>{
 const p=useUI.getState().persona;
 const res=await fetch('/api/demo'+path,{method,headers:{'Content-Type':'application/json',...(p?{'X-Demo-Persona':p.kind+':'+p.id}:{})},...(body!==undefined?{body:JSON.stringify(body)}:{})});
 if(!res.ok){let m={code:'REQUEST',message:'The local demo request failed.'};try{m=await res.json()}catch{}throw new ApiError(res.status,m.code,m.message)}
 return res.json() as Promise<T>;
}
export const keys={context:['context'],rooms:['rooms'],bookings:['bookings'],booking:(id:string)=>['booking',id],dashboard:['dashboard'],module:(id:string)=>['module',id]};
export const queryClient=new QueryClient({defaultOptions:{queries:{retry:false,refetchOnWindowFocus:true,staleTime:0},mutations:{retry:false}}});
export const refresh=()=>queryClient.invalidateQueries();
export const servicesApi={
 marketing:()=>api<{advertisements:ModuleRecord[];offers:ModuleRecord[];codes:ModuleRecord[];tiers:ModuleRecord[];rewards:ModuleRecord[]}>('/marketing'),
 context:()=>api<{now:number;rooms:Room[];services:Service[];config:EnhancementConfig}>('/context'),
 rooms:()=>api<Room[]>('/rooms'),
 room:(id:string)=>api<Room>('/rooms/'+id),
 slots:(s:Pick<Selection,'roomId'|'date'|'duration'|'guests'>)=>api<Slot[]>('/availability?'+new URLSearchParams({roomId:s.roomId,date:s.date,duration:String(s.duration),guests:String(s.guests)})),
 quote:(s:Selection)=>api<Quote>('/quotes','POST',s),
 hold:(s:Selection,acceptedQuote:Quote)=>api<Booking>('/bookings/hold','POST',{...s,acceptedQuote}),
 bookings:()=>api<Booking[]>('/bookings'),
 booking:(id:string)=>api<Booking>('/bookings/'+id),
 identity:(id:string,outcome:string)=>api<Booking>('/bookings/'+id+'/identity','POST',{outcome}),
 bank:(id:string)=>api<{bank:string;branch:string;holder:string;account:string;instructions?:string;reference:string;totalMinor:number;expiresAt:string}>('/bookings/'+id+'/payment-instructions'),
 proof:(id:string,x:unknown)=>api<Booking>('/bookings/'+id+'/slips','POST',x),
 dashboard:()=>api<Pick<Database,'rooms'|'customers'|'bookings'|'audit'|'blocks'>&{now:number;completedRefundMinor:number;approvedIncomeMinor:number;holdMinutes:number}>('/dashboard'),
 module:(id:string)=>api<{records:ModuleRecord[];editable:boolean;creatable:boolean;holdMinutes:number}>('/admin/modules/'+id),
 update:(module:string,id:string,x:Partial<ModuleRecord>)=>api<ModuleRecord>('/admin/modules/'+module+'/'+id,'PATCH',x),
 review:(id:string,decision:ReviewDecision,reason:string)=>api<Booking>('/bookings/'+id+'/review','POST',{decision,reason}),
 invoices:()=>api<Invoice[]>('/invoices'),
 invoice:(id:string)=>api<Invoice>('/invoices/'+id),
 finance:(from='',to='',room='ALL')=>api<{refundMinor:number;refunds:import('../domain/business-model').BusinessState['refundLedger'];invoices:Invoice[];other:ModuleRecord[];expenses:ModuleRecord[];bookingMinor:number;otherMinor:number;expensesMinor:number;netMinor:number;pendingMinor:number;bookings:Booking[];rooms:Room[];blocks:Database['blocks']}>('/finance?'+new URLSearchParams({from,to,room})),
 create:(id:string,x:Partial<ModuleRecord>)=>api<ModuleRecord>('/admin/modules/'+id,'POST',x),
 operate:(module:string,id:string,x:unknown)=>api('/admin/operations/'+module+'/'+id,'POST',x),
 block:(x:unknown)=>api('/admin/blocks','POST',x),
 unblock:(id:string)=>api('/admin/blocks/'+id,'DELETE'),
 account:()=>api<{profile:Customer;meta:AccountMeta;loyalty:{earned:{id:string;reference:string;points:number;at:string}[];redemptions:AccountMeta['redemptions'];balance:number;total:number;tier:string;rewards:(ModuleRecord&{points:number})[];referral:string};notifications:{id:string;title:string;detail:string;at:string;bookingId:string;href?:string;read:boolean}[];offers:ModuleRecord[];codes:ModuleRecord[];tickets:ModuleRecord[]}>('/account/overview')
};
