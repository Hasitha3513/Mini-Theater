import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './app/App';
import './styles.css';
import 'react-day-picker/style.css';
import {worker} from './mocks/browser';
async function boot(){try{await worker.start({onUnhandledRequest(request,print){if(new URL(request.url).pathname.startsWith('/api/demo/'))print.error()}});createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)}catch(e){console.error(e);document.getElementById('root')!.textContent='Local mock service could not start. Use an HTTP localhost or secure origin and reload. No real API fallback is enabled.'}}
boot();
