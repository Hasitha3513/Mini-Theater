import {create} from 'zustand';
import {persist} from 'zustand/middleware';
import type {Persona,Selection} from '../domain/model';
export type Theme='system'|'light'|'dark';
type UI={persona:Persona|null;lastCustomerId:string;theme:Theme;draft:Selection|null;toast:string|null;setPersona:(p:Persona|null)=>void;setTheme:(t:Theme)=>void;setDraft:(s:Selection|null)=>void;notify:(s:string|null)=>void};
export const useUI=create<UI>()(persist(set=>({persona:null,lastCustomerId:'customer-demo',theme:'system',draft:null,toast:null,setPersona:persona=>set(state=>({persona,lastCustomerId:persona?.kind==='customer'?persona.id:state.lastCustomerId})),setTheme:theme=>set({theme}),setDraft:draft=>set({draft}),notify:toast=>set({toast})}),{name:'theater-new:session-ui',partialize:s=>({persona:s.persona,lastCustomerId:s.lastCustomerId,theme:s.theme,draft:s.draft})}));
