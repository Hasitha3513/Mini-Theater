export type AuthMode='demo'|'live';
export function resolveAuthMode(value:string|undefined):AuthMode{
 if(!value||value==='demo')return 'demo';
 if(value==='live')return 'live';
 throw new Error('VITE_AUTH_MODE must be demo or live.');
}
export const authMode=resolveAuthMode(import.meta.env.VITE_AUTH_MODE);
export function apiBase(value:string|undefined=import.meta.env.VITE_AUTH_API_BASE):string{
 const base=(value||'/api/auth/v1').replace(/\/$/,'');
 if(base==='/api/auth/v1')return base;
 const parsed=new URL(base);
 if(parsed.protocol!=='https:'||parsed.username||parsed.password||parsed.search||parsed.hash||parsed.pathname!=='/api/auth/v1')throw new Error('Use same-origin /api/auth/v1 or an exact HTTPS authentication API URL.');
 return base;
}
export function identityConfig(){
 return {apiKey:import.meta.env.VITE_GCP_API_KEY as string|undefined,
  authDomain:import.meta.env.VITE_GCP_AUTH_DOMAIN as string|undefined,
  projectId:import.meta.env.VITE_GCP_PROJECT_ID as string|undefined,
  appId:import.meta.env.VITE_GCP_APP_ID as string|undefined};
}
export function setupError():string|null{
 const config=identityConfig();
 if(Object.values(config).some(value=>!value?.trim()))return 'Live authentication is not configured. Set the development Identity Platform web configuration and connect the HTTPS authentication API.';
 if(typeof location!=='undefined'&&location.protocol!=='https:')return 'Live cookie authentication requires HTTPS. Configure the local TLS proxy before signing in.';
 try{apiBase()}catch{return 'The authentication API URL is invalid. Use the documented same-origin HTTPS configuration.'}
 return null;
}
export function safeAuthNext(value:string|null,fallback='/account'):string{
 if(!value||/[\\\u0000-\u001f]/.test(value)||value.includes('%')||value.startsWith('//'))return fallback;
 return /^\/(account|admin|security|staff\/accept-invitation)(\/[-a-zA-Z0-9_/]*)?$/.test(value)?value:fallback;
}
export function consumeInvitationFragment(url:string,replace:(clean:string)=>void):string{
 const parsed=new URL(url);
 if(parsed.pathname!=='/staff/accept-invitation')return '';
 const token=new URLSearchParams(parsed.hash.slice(1)).get('token')||'';
 if(parsed.hash)replace(parsed.pathname+parsed.search);
 return /^[A-Za-z0-9_-]{40,128}$/.test(token)?token:'';
}
