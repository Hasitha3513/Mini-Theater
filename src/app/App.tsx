import {lazy,Suspense} from 'react';
import {authMode} from '../features/live-auth/runtime';
const DemoApp=lazy(()=>import('./DemoApp'));
const LiveApp=lazy(()=>import('../features/live-auth/LiveApp'));
export default function App(){return <Suspense fallback={<div role="status">Loading Theater New…</div>}>{authMode==='live'?<LiveApp/>:<DemoApp/>}</Suspense>}
