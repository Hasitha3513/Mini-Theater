import {afterEach,describe,expect,it,vi} from 'vitest';
import {AuthError,authMessage,createAuthClient,principalSchema} from '../src/features/live-auth/client';
import {apiBase,consumeInvitationFragment,resolveAuthMode,safeAuthNext} from '../src/features/live-auth/runtime';

const principal={id:'synthetic-account',email:'asha@example.test',roles:['customer'],email_verified:true};
const invitation={id:'invite-1',email:'staff@example.test',role:'payment_reviewer',status:'PENDING',expires_at:'2026-12-18T12:00:00Z'};
const json=(value:unknown,status=200)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json'}});
afterEach(()=>vi.restoreAllMocks());

describe('Explicit live/demo configuration and safe redirects',()=>{
 it('defaults to demo and never silently accepts an invalid mode',()=>{expect(resolveAuthMode(undefined)).toBe('demo');expect(resolveAuthMode('live')).toBe('live');expect(()=>resolveAuthMode('production')).toThrow()});
 it('accepts only the documented API base and HTTPS external API',()=>{expect(apiBase(undefined)).toBe('/api/auth/v1');expect(apiBase('https://api.example.test/api/auth/v1')).toBe('https://api.example.test/api/auth/v1');for(const value of ['http://api.example.test/api/auth/v1','//evil.test/api/auth/v1','https://user:secret@example.test/api/auth/v1','https://api.example.test/api/auth/v1?token=secret'])expect(()=>apiBase(value)).toThrow()});
 it('rejects external, encoded or unrelated next paths',()=>{for(const value of ['//evil.test','/\\evil.test','https://evil.test','/account/%2f%2fevil','/rooms'])expect(safeAuthNext(value)).toBe('/account');expect(safeAuthNext('/staff/accept-invitation')).toBe('/staff/accept-invitation');expect(safeAuthNext('/admin/invitations')).toBe('/admin/invitations')});
 it('consumes and scrubs only invitation fragments without forwarding them',()=>{const replace=vi.fn();const token='x'.repeat(43);expect(consumeInvitationFragment('https://app.example.test/staff/accept-invitation#token='+token,replace)).toBe(token);expect(replace).toHaveBeenCalledWith('/staff/accept-invitation');expect(consumeInvitationFragment('https://app.example.test/login#token='+token,replace)).toBe('');expect(consumeInvitationFragment('https://app.example.test/staff/accept-invitation#token=invalid',replace)).toBe('')});
});

describe('Cookie authentication API consumer',()=>{
 it('uses cookies and CSRF without bearer or demo headers',async()=>{
  const calls:{url:string;init?:RequestInit}[]=[];
  const fetcher:typeof fetch=async(input,init)=>{const url=String(input);calls.push({url,init});return json(url.endsWith('/csrf')?{csrf_token:'synthetic-csrf'}:principal)};
  const client=createAuthClient(fetcher);expect(await client.exchange('synthetic-id-token')).toEqual(principal);
  expect(calls).toHaveLength(2);expect(calls[1].url).toBe('/api/auth/v1/session');expect(calls[1].init?.credentials).toBe('include');expect(calls[1].init?.cache).toBe('no-store');const headers=new Headers(calls[1].init?.headers);expect(headers.get('X-CSRF-Token')).toBe('synthetic-csrf');expect(headers.has('Authorization')).toBe(false);expect(headers.has('X-Demo-Persona')).toBe(false);expect(JSON.parse(String(calls[1].init?.body))).toEqual({id_token:'synthetic-id-token'});
 });
 it('bootstraps /me without any stored client identity',async()=>{const fetcher=vi.fn<typeof fetch>().mockResolvedValue(json(principal));expect(await createAuthClient(fetcher).me()).toEqual(principal);expect(fetcher).toHaveBeenCalledTimes(1);expect(String(fetcher.mock.calls[0][0])).toBe('/api/auth/v1/me')});
 it('does not reinterpret unknown server roles as customers or admins',()=>{expect(()=>principalSchema.parse({...principal,roles:['root']})).toThrow();expect(()=>principalSchema.parse({...principal,roles:[]})).toThrow()});
 it('coalesces CSRF issuance for simultaneous unsafe requests',async()=>{let csrfCalls=0;const fetcher:typeof fetch=async input=>{if(String(input).endsWith('/csrf')){csrfCalls++;return json({csrf_token:'synthetic-csrf'})}return json({status:'signed_out'})};const client=createAuthClient(fetcher);await Promise.all([client.logout(),client.logout()]);expect(csrfCalls).toBe(1)});
 it('invalidates rejected CSRF material and only retries on a new explicit action',async()=>{let csrfCalls=0,mutations=0;const fetcher:typeof fetch=async input=>{if(String(input).endsWith('/csrf'))return json({csrf_token:'csrf-'+ ++csrfCalls});mutations++;return mutations===1?json({code:'csrf_rejected'},403):json({status:'signed_out'})};const client=createAuthClient(fetcher);await expect(client.logout()).rejects.toMatchObject({status:403,code:'csrf_rejected'});expect(mutations).toBe(1);await client.logout();expect(csrfCalls).toBe(2)});
 it('never loops on expired sessions',async()=>{const fetcher=vi.fn<typeof fetch>().mockResolvedValue(json({code:'invalid_session'},401));await expect(createAuthClient(fetcher).me()).rejects.toMatchObject({status:401});expect(fetcher).toHaveBeenCalledTimes(1)});
 it('redacts raw provider and backend error messages',async()=>{const fetcher=vi.fn<typeof fetch>().mockResolvedValue(json({code:'invalid_identity',message:'RAW PRIVATE TOKEN'},401));try{await createAuthClient(fetcher).me()}catch(error){expect(authMessage(error)).not.toContain('PRIVATE');expect(authMessage(error)).toBe('Sign in again to verify your identity.')}expect(authMessage({code:'auth/invalid-credential',message:'credential details'})).toBe('Check your sign-in details and try again.')});
 it('reports network failure without exposing transport secrets',async()=>{const fetcher=vi.fn<typeof fetch>().mockRejectedValue(new Error('private endpoint credentials'));await expect(createAuthClient(fetcher).me()).rejects.toMatchObject({status:0,code:'network_error'});expect(authMessage(new AuthError(0,'network_error'))).not.toContain('credentials')});
 it('uses the exact invitation API contracts without putting secrets in URLs',async()=>{const urls:string[]=[];const bodies:unknown[]=[];const fetcher:typeof fetch=async(input,init)=>{const url=String(input);urls.push(url);if(init?.body)bodies.push(JSON.parse(String(init.body)));if(url.endsWith('/csrf'))return json({csrf_token:'synthetic-csrf'});if(url.endsWith('/accept'))return json({status:'accepted',role:'payment_reviewer',next:'reauthenticate'});if(url.includes('?limit='))return json([invitation]);if(url.endsWith('/cancel'))return json({...invitation,status:'CANCELLED'});return json({...invitation,invitation_token:'synthetic-invite',acceptance_url:'https://app.example.test/staff/accept-invitation#token=synthetic-invite'})};const client=createAuthClient(fetcher);await client.createInvitation({email:'staff@example.test',role:'payment_reviewer',expires_in_hours:24});expect(await client.listInvitations(50)).toEqual([invitation]);await client.cancelInvitation('invite-1');expect(await client.acceptInvitation('synthetic-invite','synthetic-id-token')).toMatchObject({next:'reauthenticate'});expect(urls.some(url=>url.includes('synthetic-invite')||url.includes('synthetic-id-token'))).toBe(false);expect(bodies.at(-1)).toEqual({invitation_token:'synthetic-invite',id_token:'synthetic-id-token'})});
});

describe('Shared live business transport',()=>{
 it('uses the business API base with the same cookie/CSRF boundary',async()=>{
  const calls:{url:string;init?:RequestInit}[]=[];
  const fetcher:typeof fetch=async(input,init)=>{const url=String(input);calls.push({url,init});return json(url.endsWith('/csrf')?{csrf_token:'synthetic-csrf'}:{ok:true})};
  const client=createAuthClient(fetcher,'https://api.example.test/api/auth/v1');
  await client.requestBusiness('/bookings','POST',{room_id:'synthetic'});
  expect(calls.map(c=>c.url)).toEqual(['https://api.example.test/api/auth/v1/csrf','https://api.example.test/api/business/v1/bookings']);
  expect(calls[1].init?.credentials).toBe('include');
  expect(new Headers(calls[1].init?.headers).get('X-CSRF-Token')).toBe('synthetic-csrf');
  expect(new Headers(calls[1].init?.headers).has('X-Demo-Persona')).toBe(false);
 });
 it('rejects arbitrary destinations and obtains invoices through the authenticated transport',async()=>{
  const fetcher=vi.fn<typeof fetch>().mockResolvedValue(new Response('%PDF-synthetic',{headers:{'Content-Type':'application/pdf'}}));
  const client=createAuthClient(fetcher);
  for(const path of ['https://evil.test','//evil.test','/../me','/uploads/%2fprivate'])await expect(client.requestBusiness(path)).rejects.toThrow();
  expect(fetcher).not.toHaveBeenCalled();
  const pdf=await client.businessBlob('/bookings/synthetic-booking/invoice');
  expect(await pdf.text()).toBe('%PDF-synthetic');
  expect(String(fetcher.mock.calls[0][0])).toBe('/api/business/v1/bookings/synthetic-booking/invoice');
  expect(fetcher.mock.calls[0][1]?.credentials).toBe('include');
 });
});
