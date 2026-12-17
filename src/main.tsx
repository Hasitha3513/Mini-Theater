import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './app/App';
import './styles.css';
import 'react-day-picker/style.css';
import {authMode} from './features/live-auth/runtime';
async function boot(){try{if(authMode==='demo'){const {worker}=await import('./mocks/browser');await worker.start({onUnhandledRequest(request,print){if(new URL(request.url).pathname.startsWith('/api/demo/'))print.error()}})}else if('serviceWorker' in navigator){const registrations=await navigator.serviceWorker.getRegistrations();for(const registration of registrations){if(registration.active?.scriptURL.endsWith('/mockServiceWorker.js'))await registration.unregister()}if(navigator.serviceWorker.controller?.scriptURL.endsWith('/mockServiceWorker.js')){document.getElementById('root')!.textContent='Demo service worker removed. Reload to start isolated live authentication.';return}}createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)}catch(e){document.getElementById('root')!.textContent=authMode==='live'?'Live authentication could not start. Check the integration configuration.':'Local mock service could not start. Use an HTTP localhost or secure origin and reload. No real API fallback is enabled.'}}
boot();
