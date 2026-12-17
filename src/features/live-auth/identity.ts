import {FirebaseError,initializeApp} from 'firebase/app';
import {initializeAuth,inMemoryPersistence,browserPopupRedirectResolver,GoogleAuthProvider,signInWithEmailAndPassword,signInWithPopup,createUserWithEmailAndPassword,updateProfile,sendEmailVerification,reload,sendPasswordResetEmail,applyActionCode,confirmPasswordReset,signOut,getMultiFactorResolver,multiFactor,TotpMultiFactorGenerator,type Auth,type MultiFactorError,type MultiFactorResolver,type TotpSecret,type User} from 'firebase/auth';
import {identityConfig,setupError} from './runtime';

export type IdentityResult={kind:'ready';idToken:string}|{kind:'verify-email'}|{kind:'mfa-required'}|{kind:'unsupported-mfa'};
let auth:Auth|null=null,resolver:MultiFactorResolver|null=null,enrollment:TotpSecret|null=null;
function sdk():Auth{
 const error=setupError();if(error)throw new Error(error);
 if(!auth){const app=initializeApp(identityConfig(),'theater-new-live');auth=initializeAuth(app,{persistence:inMemoryPersistence,popupRedirectResolver:browserPopupRedirectResolver});auth.tenantId=import.meta.env.VITE_GCP_TENANT_ID||null}
 return auth;
}
async function result(user:User):Promise<IdentityResult>{
 return user.emailVerified?{kind:'ready',idToken:await user.getIdToken(true)}:{kind:'verify-email'};
}
async function authenticate(action:()=>Promise<{user:User}>):Promise<IdentityResult>{
 resolver=null;enrollment=null;
 try{return await result((await action()).user)}catch(error){
  if(error instanceof FirebaseError&&error.code==='auth/multi-factor-auth-required'){
   resolver=getMultiFactorResolver(sdk(),error as MultiFactorError);
   return {kind:resolver.hints.some(h=>h.factorId===TotpMultiFactorGenerator.FACTOR_ID)?'mfa-required':'unsupported-mfa'};
  }
  throw error;
 }
}
function current():User{const user=sdk().currentUser;if(!user)throw new Error('Live identity session ended. Sign in again.');return user}
export const identitySdk={
 signIn:(email:string,password:string)=>authenticate(()=>signInWithEmailAndPassword(sdk(),email,password)),
 google:()=>authenticate(()=>signInWithPopup(sdk(),new GoogleAuthProvider())),
 async register(email:string,password:string,name:string){const credential=await createUserWithEmailAndPassword(sdk(),email,password);await updateProfile(credential.user,{displayName:name})},
 async finishTotp(code:string):Promise<IdentityResult>{
  const challenge=resolver,hint=challenge?.hints.find(h=>h.factorId===TotpMultiFactorGenerator.FACTOR_ID);
  if(!challenge||!hint)throw new Error('Live MFA challenge expired. Start sign-in again.');
  const credential=await challenge.resolveSignIn(TotpMultiFactorGenerator.assertionForSignIn(hint.uid,code));resolver=null;return result(credential.user);
 },
 async sendVerification(){await sendEmailVerification(current(),{url:location.origin+'/login'})},
 async checkVerification(){const user=current();await reload(user);return result(user)},
 async recover(email:string){await sendPasswordResetEmail(sdk(),email,{url:location.origin+'/login'})},
 async verifyEmailCode(code:string){await applyActionCode(sdk(),code)},
 async resetPassword(code:string,newPassword:string){await confirmPasswordReset(sdk(),code,newPassword)},
 async prepareTotp(){const user=current();if(!user.emailVerified)throw new Error('Live email verification is required before MFA setup.');enrollment=await TotpMultiFactorGenerator.generateSecret(await multiFactor(user).getSession());return {secret:enrollment.secretKey,uri:enrollment.generateQrCodeUrl(user.email||undefined,'Theater New')}},
 async enrollTotp(code:string){if(!enrollment)throw new Error('Live MFA setup expired. Start setup again.');await multiFactor(current()).enroll(TotpMultiFactorGenerator.assertionForEnrollment(enrollment,code),'Theater New authenticator');await identitySdk.clear()},
 async freshToken(){const user=current();await reload(user);if(!user.emailVerified)throw new Error('Live email verification is required.');return user.getIdToken(true)},
 async clear(){resolver=null;enrollment=null;if(auth)await signOut(auth)},
};
