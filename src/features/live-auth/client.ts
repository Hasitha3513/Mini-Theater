import {z} from 'zod';
import {apiBase} from './runtime';

export const principalSchema=z.object({id:z.string().min(1),email:z.string().email(),roles:z.array(z.enum(['customer','payment_reviewer','super_admin'])).min(1),email_verified:z.boolean()});
export type Principal=z.infer<typeof principalSchema>;
const invitationSchema=z.object({id:z.string(),email:z.string().email(),role:z.enum(['payment_reviewer','super_admin']),status:z.enum(['PENDING','ACCEPTED','CANCELLED','EXPIRED']),expires_at:z.string()});
export type Invitation=z.infer<typeof invitationSchema>;
const createdSchema=invitationSchema.extend({invitation_token:z.string(),acceptance_url:z.string().url()});
export type CreatedInvitation=z.infer<typeof createdSchema>;
export class AuthError extends Error{
 constructor(public status:number,public code:string){super('Authentication request failed');}
}
const messages:Record<string,string>={authentication_required:'Sign in to continue.',invalid_session:'Your session has ended. Sign in again.',invalid_identity:'Sign in again to verify your identity.',email_unverified:'Verify your email before continuing.',mfa_required:'Staff access requires an authenticator. Set up MFA, then sign in again.',staff_identity_required:'A verified email and recent MFA sign-in are required.',recent_login_required:'Sign in again before this security-sensitive action.',reauthentication_required:'Sign in again to apply your current permissions.',permission_denied:'You do not have permission for this action.',account_suspended:'This account is not permitted to sign in.',invitation_closed:'This invitation has expired, was cancelled or has already been used.',invitation_unavailable:'This invitation is unavailable.',invitation_identity_mismatch:'Sign in with the verified email that received this invitation.',issuer_unavailable:'The invitation issuer no longer has authority. Request a new invitation.',already_staff:'This account already has staff access. Invitations cannot change existing staff roles.',self_invitation:'You cannot invite yourself.',invitation_conflict:'An invitation changed concurrently. Refresh and try again.',csrf_rejected:'The request expired or came from an unapproved origin. Refresh and try again.',not_configured:'The authentication backend is not configured yet.',identity_unavailable:'The identity provider is unavailable. Please try again.',database_unavailable:'The account service is unavailable. Please try again.',invalid_request:'Check the fields and try again.'};
export function authMessage(error:unknown):string{
 if(error instanceof AuthError)return messages[error.code]||'The authentication service could not complete this request.';
 if(typeof error==='object'&&error!==null&&'code' in error&&typeof error.code==='string'){const providerMessages:Record<string,string>={'auth/invalid-credential':'Check your sign-in details and try again.','auth/user-not-found':'Check your sign-in details and try again.','auth/wrong-password':'Check your sign-in details and try again.','auth/weak-password':'The password does not meet the configured password policy.','auth/invalid-verification-code':'The authentication code is invalid or expired.','auth/invalid-totp-code':'The authenticator code is invalid or expired.','auth/too-many-requests':'Too many attempts. Please wait before trying again.','auth/popup-closed-by-user':'Sign-in was cancelled.','auth/network-request-failed':'The identity provider could not be reached.','auth/requires-recent-login':'Sign in again before continuing.','auth/email-already-in-use':'Registration could not be completed. Try signing in or account recovery.'};if(providerMessages[error.code])return providerMessages[error.code]}
 if(error instanceof Error&&error.message.startsWith('Live '))return error.message;
 return 'The request could not be completed. Please try again.';
}
export function createAuthClient(fetcher:typeof fetch=fetch,base?:string){
 let csrfToken='',csrfUntil=0,csrfRequest:Promise<string>|null=null;
 async function request(path:string,method='GET',body?:unknown,csrf?:string,business=false,blob=false):Promise<unknown>{
  let response:Response;
  try{response=await fetcher((business?(base??apiBase()).replace(/\/auth\/v1$/,'/business/v1'):(base??apiBase()))+path,{method,credentials:'include',cache:'no-store',headers:{'Content-Type':'application/json',...(csrf?{'X-CSRF-Token':csrf}:{})},...(body===undefined?{}:{body:JSON.stringify(body)}),signal:AbortSignal.timeout(15000)})}catch{throw new AuthError(0,'network_error')}
  if(!response.ok){
   const data:unknown=await response.json().catch(()=>null);
   const code=typeof data==='object'&&data!==null&&'code' in data&&typeof data.code==='string'?data.code:'request_failed';
   if(code==='csrf_rejected'){csrfToken='';csrfUntil=0}
   if(response.status===401&&path!=='/me'&&typeof window!=='undefined')window.dispatchEvent(new Event('theater-auth-expired'));
   throw new AuthError(response.status,code);
  }
  return blob?response.blob():response.json();
 }
 async function csrf():Promise<string>{
  if(csrfToken&&Date.now()<csrfUntil)return csrfToken;
  if(!csrfRequest)csrfRequest=request('/csrf').then(data=>{const parsed=z.object({csrf_token:z.string().min(1)}).parse(data);csrfToken=parsed.csrf_token;csrfUntil=Date.now()+50*60*1000;return csrfToken}).finally(()=>{csrfRequest=null});
  return csrfRequest;
 }
 async function mutate(path:string,method:string,body?:unknown){return request(path,method,body,await csrf())}
 return {
  requestBusiness:async(path:string,method='GET',body?:unknown):Promise<unknown>=>{
   if(!/^\/[a-zA-Z0-9_/?=&-]*$/.test(path)||path.includes('..')||path.startsWith('//'))throw new AuthError(0,'invalid_request');
   return request(path,method,body,method==='GET'?undefined:await csrf(),true);
  },
  businessBlob:async(path:string):Promise<Blob>=>{
   if(!/^\/bookings\/[a-zA-Z0-9-]+\/invoice$/.test(path))throw new AuthError(0,'invalid_request');
   const value=await request(path,'GET',undefined,undefined,true,true);
   if(!(value instanceof Blob))throw new AuthError(0,'invalid_response');return value;
  },
  me:async()=>principalSchema.parse(await request('/me')),
  exchange:async(idToken:string)=>principalSchema.parse(await mutate('/session','POST',{id_token:idToken})),
  logout:async()=>{await mutate('/session','DELETE')},
  logoutAll:async()=>{await mutate('/sessions/revoke-all','POST')},
  listInvitations:async(offset=0)=>z.array(invitationSchema).parse(await request('/staff/invitations?limit=50&offset='+offset)),
  createInvitation:async(body:{email:string;role:string;expires_in_hours:number})=>createdSchema.parse(await mutate('/staff/invitations','POST',body)),
  cancelInvitation:async(id:string)=>invitationSchema.parse(await mutate('/staff/invitations/'+encodeURIComponent(id)+'/cancel','POST')),
  acceptInvitation:async(invitationToken:string,idToken:string)=>z.object({status:z.literal('accepted'),role:z.enum(['super_admin','payment_reviewer']),next:z.literal('reauthenticate')}).parse(await mutate('/staff/invitations/accept','POST',{invitation_token:invitationToken,id_token:idToken})),
 };
}
export const authApi=createAuthClient();
