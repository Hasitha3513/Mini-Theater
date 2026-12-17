import {createContext,useCallback,useContext,useEffect,useRef,useState,type ReactNode} from 'react';
import {authApi,AuthError,authMessage,type Principal} from './client';
import {identitySdk} from './identity';
import {consumeInvitationFragment,setupError} from './runtime';

type LiveSession={principal:Principal|null;loading:boolean;error:string|null;refresh:()=>Promise<void>;logout:()=>Promise<void>;invitationToken:string;setInvitationToken:(token:string)=>void};
const Context=createContext<LiveSession|null>(null);
export function LiveAuthProvider({children}:{children:ReactNode}){
 const [principal,setPrincipal]=useState<Principal|null>(null),[loading,setLoading]=useState(true),[error,setError]=useState<string|null>(null);
 const [invitationToken,setInvitationToken]=useState(()=>consumeInvitationFragment(location.href,()=>{}));
 useEffect(()=>{if(location.pathname==='/staff/accept-invitation'&&location.hash)history.replaceState(null,'',location.pathname+location.search)},[]);
 const generation=useRef(0);
 const refresh=useCallback(async()=>{
  const version=++generation.current;setLoading(true);setError(null);
  const setup=setupError();if(setup){setPrincipal(null);setError(setup);setLoading(false);return}
  try{const value=await authApi.me();if(version===generation.current)setPrincipal(value)}catch(error){if(version===generation.current){setPrincipal(null);if(!(error instanceof AuthError&&error.status===401))setError(authMessage(error))}}finally{if(version===generation.current)setLoading(false)}
 },[]);
 const logout=useCallback(async()=>{await authApi.logout();await identitySdk.clear();++generation.current;setPrincipal(null);setError(null);setLoading(false)},[]);
 useEffect(()=>{void refresh();const expired=()=>{++generation.current;setPrincipal(null);setLoading(false)};window.addEventListener('theater-auth-expired',expired);return()=>{++generation.current;window.removeEventListener('theater-auth-expired',expired)}},[refresh]);
 return <Context.Provider value={{principal,loading,error,refresh,logout,invitationToken,setInvitationToken}}>{children}</Context.Provider>;
}
export function useLiveAuth(){const context=useContext(Context);if(!context)throw new Error('Live auth context is unavailable');return context}
