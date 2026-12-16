import {api} from './api';
import type {Customer} from '../domain/model';
import type {CustomerIdentity,IdentityConfig,IdentityState,IdentityDocument,RuleResult,IdentityStatus} from '../domain/identity';
export type Eligibility={eligible:boolean;status:IdentityStatus;reason:string};
export type IdentityView={customer:Customer;record?:CustomerIdentity;eligibility:Eligibility;config:IdentityConfig;now:number};
export type IdentityAdminView={customers:Customer[];identity:IdentityState;eligibility:Record<string,Eligibility>;now:number};
export const identityApi={me:()=>api<IdentityView>('/identity'),admin:()=>api<IdentityAdminView>('/identity/admin'),submit:(documents:IdentityDocument[],fixture:string)=>api<CustomerIdentity>('/identity/submit','POST',{documents,fixture,consent:true}),review:(id:string,action:string,reason:string)=>api('/identity/review/'+id,'POST',{action,reason}),rules:(config:IdentityConfig,reason:string)=>api('/identity/rules','POST',{config,reason}),preview:(customerId:string,config:IdentityConfig,fixture:string)=>api<{passed:boolean;results:RuleResult[]}>('/identity/preview','POST',{customerId,config,fixture}),sample:()=>api('/identity/sample-profile','POST',{consent:true})};
