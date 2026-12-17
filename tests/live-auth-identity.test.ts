import {beforeEach,describe,expect,it,vi} from 'vitest';
const fixture=vi.hoisted(()=>{
 const user={email:'staff@example.test',emailVerified:true,getIdToken:vi.fn(async()=> 'synthetic-provider-id-token')};
 return {user,setup:null as string|null,signIn:vi.fn(),google:vi.fn(),register:vi.fn(),resolve:vi.fn(),initialize:vi.fn(),signOut:vi.fn(),sendVerification:vi.fn(),reload:vi.fn(),recover:vi.fn(),apply:vi.fn(),reset:vi.fn(),enroll:vi.fn(),generate:vi.fn(),updateProfile:vi.fn()};
});
vi.mock('firebase/app',()=>({initializeApp:vi.fn(()=>({})),FirebaseError:class extends Error{constructor(public code:string,message:string){super(message)}}}));
vi.mock('../src/features/live-auth/runtime',()=>({setupError:()=>fixture.setup,identityConfig:()=>({apiKey:'synthetic-client-key',projectId:'synthetic-project'})}));
vi.mock('firebase/auth',()=>({
 initializeAuth:fixture.initialize.mockImplementation(()=>({currentUser:fixture.user,tenantId:null})),inMemoryPersistence:'memory-only',browserPopupRedirectResolver:'popup-resolver',GoogleAuthProvider:class{},
 signInWithEmailAndPassword:fixture.signIn,signInWithPopup:fixture.google,createUserWithEmailAndPassword:fixture.register,updateProfile:fixture.updateProfile,sendEmailVerification:fixture.sendVerification,reload:fixture.reload,sendPasswordResetEmail:fixture.recover,applyActionCode:fixture.apply,confirmPasswordReset:fixture.reset,signOut:fixture.signOut,
 getMultiFactorResolver:()=>({hints:[{factorId:'totp',uid:'synthetic-factor'}],resolveSignIn:fixture.resolve}),
 multiFactor:()=>({getSession:async()=>({}),enroll:fixture.enroll}),
 TotpMultiFactorGenerator:{FACTOR_ID:'totp',assertionForSignIn:vi.fn(()=> 'synthetic-assertion'),assertionForEnrollment:vi.fn(()=> 'synthetic-enrollment'),generateSecret:fixture.generate},
}));
import {FirebaseError} from 'firebase/app';
import {identitySdk} from '../src/features/live-auth/identity';
beforeEach(async()=>{await identitySdk.clear();vi.clearAllMocks();fixture.setup=null;fixture.user.emailVerified=true;fixture.user.getIdToken.mockResolvedValue('synthetic-provider-id-token');fixture.signIn.mockResolvedValue({user:fixture.user});fixture.google.mockResolvedValue({user:fixture.user});fixture.register.mockResolvedValue({user:fixture.user});fixture.resolve.mockResolvedValue({user:fixture.user});fixture.generate.mockResolvedValue({secretKey:'SYNTHETIC-TEST-KEY',generateQrCodeUrl:()=> 'otpauth://synthetic-test'});vi.stubGlobal('location',{origin:'https://app.example.test'})});

describe('Identity Platform SDK adapter',()=>{
 it('uses only in-memory provider persistence',async()=>{await identitySdk.signIn('staff@example.test','synthetic-password');const calls=fixture.initialize.mock.calls;expect(calls).toHaveLength(1);expect(calls[0][1]).toEqual({persistence:'memory-only',popupRedirectResolver:'popup-resolver'})});
 it('returns an ID token without sending passwords to the application API',async()=>{expect(await identitySdk.signIn('staff@example.test','synthetic-password')).toEqual({kind:'ready',idToken:'synthetic-provider-id-token'});expect(fixture.signIn.mock.calls[0].slice(1)).toEqual(['staff@example.test','synthetic-password'])});
 it('keeps unverified users out of backend cookie exchange',async()=>{fixture.user.emailVerified=false;expect(await identitySdk.signIn('staff@example.test','synthetic-password')).toEqual({kind:'verify-email'});expect(fixture.user.getIdToken).not.toHaveBeenCalled()});
 it('uses the provider Google flow',async()=>{expect(await identitySdk.google()).toMatchObject({kind:'ready'});expect(fixture.google).toHaveBeenCalledOnce()});
 it('resolves a TOTP sign-in challenge',async()=>{fixture.signIn.mockRejectedValueOnce(new FirebaseError('auth/multi-factor-auth-required','synthetic challenge'));expect(await identitySdk.signIn('staff@example.test','synthetic-password')).toEqual({kind:'mfa-required'});expect(await identitySdk.finishTotp('123456')).toMatchObject({kind:'ready'});expect(fixture.resolve).toHaveBeenCalledOnce();await expect(identitySdk.finishTotp('123456')).rejects.toThrow(/expired/)});
 it('does not persist enrollment secrets and clears SDK state after enrollment',async()=>{expect(await identitySdk.prepareTotp()).toEqual({secret:'SYNTHETIC-TEST-KEY',uri:'otpauth://synthetic-test'});await identitySdk.enrollTotp('123456');expect(fixture.enroll).toHaveBeenCalledOnce();expect(fixture.signOut).toHaveBeenCalledOnce();await expect(identitySdk.enrollTotp('123456')).rejects.toThrow(/expired/)});
 it('requires verified email before enrollment',async()=>{fixture.user.emailVerified=false;await expect(identitySdk.prepareTotp()).rejects.toThrow(/verification/);expect(fixture.generate).not.toHaveBeenCalled()});
 it('clears MFA challenges when signing out',async()=>{fixture.signIn.mockRejectedValueOnce(new FirebaseError('auth/multi-factor-auth-required','synthetic challenge'));await identitySdk.signIn('staff@example.test','synthetic-password');await identitySdk.clear();await expect(identitySdk.finishTotp('123456')).rejects.toThrow(/expired/)});
 it('routes recovery and action codes to provider SDK only',async()=>{await identitySdk.recover('staff@example.test');await identitySdk.verifyEmailCode('synthetic-action');await identitySdk.resetPassword('synthetic-reset','synthetic-new-password');expect(fixture.recover).toHaveBeenCalledOnce();expect(fixture.apply.mock.calls[0][1]).toBe('synthetic-action');expect(fixture.reset.mock.calls[0].slice(1)).toEqual(['synthetic-reset','synthetic-new-password'])});
 it('fails closed when live identity configuration is missing',async()=>{fixture.setup='Live authentication is not configured.';await expect(identitySdk.signIn('staff@example.test','synthetic-password')).rejects.toThrow(/not configured/);expect(fixture.signIn).not.toHaveBeenCalled()});
});
