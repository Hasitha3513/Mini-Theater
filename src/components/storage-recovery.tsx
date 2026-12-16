import {useState} from 'react';
import {Button} from './ui/primitives';
/** Works even when mock startup/migration is blocked. Never changes stored records. */
export function StorageRecovery(){
 const [message,setMessage]=useState('');
 const exportData=()=>{try{const raw=localStorage.getItem('theater-new:demo-data:v1');if(raw===null){setMessage('No saved demonstration repository was found.');return}const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='theater-new-recovery-original.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);setMessage('Original saved repository exported without changing it. Keep this recovery copy private.')}catch{setMessage('The browser could not export its saved repository. No records were changed.')}};
 return <section className="storage-recovery" aria-label="Saved data recovery"><p>Your saved records have been retained. Export an original recovery copy before attempting repair. This file may contain your local demonstration records; do not publish it.</p><Button variant="secondary" onClick={exportData}>Export original saved data</Button>{message&&<p role="status">{message}</p>}</section>
}
