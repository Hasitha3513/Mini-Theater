import {useEffect,useRef,useState} from 'react';
import {useLocation} from 'react-router-dom';

/** Restore a predictable reading/focus position after client-side navigation. */
export function RouteAccessibility(){
 const {pathname}=useLocation(),previous=useRef(pathname);
 const [announcement,setAnnouncement]=useState('');
 useEffect(()=>{
  const navigating=previous.current!==pathname;previous.current=pathname;
  let done=false;
  const update=()=>{
   if(done)return;
   const heading=document.querySelector('main h1,h1');
   const error=document.querySelector('main .error-box');
   if(!heading&&!error)return;
   done=true;observer.disconnect();
   const title=heading?.textContent?.trim()||'Unable to continue';
   document.title=title+' · Theater New';setAnnouncement('Page: '+title);
   if(navigating&&!window.location.hash){
    const target=document.querySelector<HTMLElement>('main')||heading as HTMLElement|null;
    if(target){target.tabIndex=-1;target.focus({preventScroll:true});window.scrollTo({top:0,left:0,behavior:'instant'})}
   }
  };
  const observer=new MutationObserver(update);
  observer.observe(document.getElementById('root')||document.body,{childList:true,subtree:true,characterData:true});
  const frame=requestAnimationFrame(update);
  return()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[pathname]);
 return <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</div>;
}
