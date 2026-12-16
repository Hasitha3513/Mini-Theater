import {StorageRecovery} from './storage-recovery';
import {Link,useLocation,useNavigate,useParams,useMatch} from 'react-router-dom';
import {CalendarDays,CheckCircle2,CircleAlert,Clapperboard,Clock3,Film,Info,LoaderCircle,Moon,Sun,Monitor,UserRound,ArrowRight} from 'lucide-react';
import type {LucideIcon} from 'lucide-react';
import {useQuery} from '@tanstack/react-query';
import {useUI} from '../app/store';
import {Button,Card,Badge} from './ui/primitives';
import {money,statusText,timeLabel,venueInstant} from '../domain/rules';
import type {Booking,Quote,Room,Persona,Selection} from '../domain/model';
import {api,refresh,queryClient} from '../lib/api';
import {useEffect,useState} from 'react';
export function Logo({admin=false}:{admin?:boolean}){return <Link to={admin?'/admin/dashboard':'/'} className="brand"><span className="brand-icon"><Clapperboard size={22}/></span><span>THEATER<span className="brand-accent">NEW</span><small>{admin?' BUSINESS PORTAL':' PRIVATE CINEMA'}</small></span></Link>}
export function ThemeToggle(){const {theme,setTheme}=useUI();return <Button variant="ghost" size="icon" title={'Theme: '+theme+' (click to cycle)'} aria-label={'Theme: '+theme+'; cycle theme'} onClick={()=>setTheme(theme==='system'?'light':theme==='light'?'dark':'system')}>{theme==='system'?<Monitor size={18}/>:theme==='light'?<Sun size={18}/>:<Moon size={18}/>}</Button>}
export function ThemeProvider(){const theme=useUI(s=>s.theme);useEffect(()=>{const mq=matchMedia('(prefers-color-scheme: dark)');const apply=()=>{document.documentElement.dataset.theme=theme==='system'?(mq.matches?'dark':'light'):theme;document.documentElement.style.colorScheme=document.documentElement.dataset.theme};apply();mq.addEventListener('change',apply);return()=>mq.removeEventListener('change',apply)},[theme]);return null}
export function Loading({label='Loading demo records…'}:{label?:string}){return <div className="state-box" role="status" aria-live="polite"><LoaderCircle className="spin" size={24}/><span>{label}</span></div>}
export function ErrorBox({error,onRetry}:{error:unknown;onRetry?:()=>void}){return <div className="error-box" role="alert"><CircleAlert size={20}/><div><strong>Unable to continue</strong><p>{error instanceof Error?error.message:String(error||'Please try again.')}</p>{error&&typeof error==='object'&&'code'in error&&error.code==='STORAGE'?<StorageRecovery/>:null}{onRetry&&<Button size="sm" variant="secondary" onClick={onRetry}>Try again</Button>}</div></div>}
export function Notice({children,kind='info'}:{children:React.ReactNode;kind?:'info'|'success'|'warning'}){const I=kind==='success'?CheckCircle2:kind==='warning'?CircleAlert:Info;return <div className={'notice notice-'+kind} role={kind==='warning'?'alert':'status'}><I size={19}/><div>{children}</div></div>}
export function Status({status}:{status:string}){const label=statusText(status),tone=/not submitted|not started/i.test(label)?'neutral':/expired|failed|rejected|cancelled|inactive|refunded|blocked|suspended|damaged|missing|retired/i.test(label)?'danger':/pending|held|submitted|open|draft|awaiting|payment action|info required|maintenance|low stock/i.test(label)?'warning':/confirmed|completed|verified|approved|active|published|issued|recorded|resolved/i.test(label)?'success':'neutral';return <Badge tone={tone}>{statusText(status)}</Badge>}
export function QuotePanel({quote,room,booking,selection,children}:{quote:Quote;room?:Room;booking?:Booking;selection?:Selection;children?:React.ReactNode}){const session=booking??selection;return <Card className="quote-panel">
 {room&&<div className="quote-room"><img src={room.image} alt={room.name}/><div><strong>{room.name}</strong><small>{room.category} · Up to {room.capacity} guests</small></div></div>}
 <h3>Booking summary</h3>
 {session&&<div className="quote-meta"><span><CalendarDays size={15}/>{session.date}</span><span><Clock3 size={15}/>{session.start} – {timeLabel(venueInstant(session.date,session.start)+session.duration*3600000)} · {session.duration} hours</span><span><UserRound size={15}/>{session.guests} guests</span></div>}
 <div className="price-lines"><div><span>Room reservation</span><strong>{money(quote.baseMinor)}</strong></div>{quote.extras.map(e=><div key={e.serviceId}><span>{e.name} × {e.quantity}</span><strong>{money(e.amountMinor)}</strong></div>)}<div><span>Booking fee</span><strong>{money(quote.feeMinor-(quote.lines||[]).reduce((n,l)=>n+l.amountMinor,0))}</strong></div>{quote.lines?.map(l=><div key={l.id}><span>{l.label}</span><strong>{money(l.amountMinor)}</strong></div>)}{quote.discountMinor>0&&<div className="success-text"><span>Demo discount</span><strong>− {money(quote.discountMinor)}</strong></div>}<div><span>Tax (demo only)</span><strong>{money(quote.taxMinor)}</strong></div></div><div className="quote-total"><span>Total payable</span><strong>{money(quote.totalMinor)}</strong></div><p className="tiny muted">Fictional demonstration pricing only.</p>{children}</Card>}
export function DemoTools(){
 const p=useUI(s=>s.persona),lastCustomerId=useUI(s=>s.lastCustomerId),notify=useUI(s=>s.notify);
 const [busy,setBusy]=useState(false),[open,setOpen]=useState(false);
 const params=useParams(),review=useMatch('/admin/payment-verification/:bookingId');const bookingId=params.bookingId||review?.params.bookingId;const nav=useNavigate();
 const booking=useQuery({queryKey:['booking',bookingId],queryFn:()=>api<Booking>('/bookings/'+bookingId),enabled:!!p&&!!bookingId});
 if(!p)return null;
 const run=async(action:()=>Promise<void>)=>{setBusy(true);try{await action()}catch(e){notify((e as Error).message)}finally{setBusy(false)}};
 const switchRole=(kind:'customer'|'admin'|'reviewer')=>run(async()=>{
  let persona:Persona;
  if(kind==='customer'){
   const customerId=bookingId?(await api<Booking>('/bookings/'+bookingId)).customerId:lastCustomerId;
   persona=await api<Persona>('/demo/customer-session','POST',{customerId});
  }else persona=kind==='admin'?{kind,id:'super',name:'Demo Administrator'}:{kind,id:'reviewer',name:'Demo Reviewer'};
  // Reload after persisting the persona: BrowserRouter's deferred navigation can
  // otherwise let the previous area's guard redirect before the role change lands.
  queryClient.clear();useUI.getState().setDraft(null);useUI.getState().setPersona(persona);
  window.location.assign(kind==='customer'?(bookingId?'/booking/'+bookingId+'/status':'/account'):bookingId?'/admin/payment-verification/'+bookingId:kind==='admin'?'/admin/dashboard':'/admin/payment-verification');
 });
 const advance=()=>run(async()=>{await api('/demo/advance-clock','POST',{minutes:31});await refresh();notify('Demo clock advanced by 31 minutes.');});
 const expire=()=>run(async()=>{await api('/bookings/'+bookingId+'/expire','POST',{});await refresh();setOpen(false);notify('This unsubmitted demo hold expired; other reservations are unchanged.');});
 const reset=()=>{if(!confirm('Reset all fictional records and the demo clock?'))return;void run(async()=>{await api('/demo/reset','POST',{});queryClient.clear();useUI.getState().setDraft(null);useUI.setState({lastCustomerId:'customer-demo'});setOpen(false);notify('Fictional data reset.');nav('/admin/dashboard')})};
 return <div className="demo-tools" onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);e.currentTarget.querySelector('button')?.focus()}}}><Button size="sm" variant="secondary" aria-expanded={open} onClick={()=>setOpen(!open)}><Clock3 size={15}/> Demo tools</Button>{open&&<div className="demo-flyout"><div className="row between"><strong>Scenario controls</strong><Button size="sm" variant="ghost" aria-label="Close demo tools" onClick={()=>setOpen(false)}>Close</Button></div><p className="tiny muted">Fictional local scenarios only. Holds use the reservation settings captured at creation.</p>
 {p.kind!=='customer'&&<Button variant="secondary" onClick={()=>switchRole('customer')} disabled={busy}>Switch to demo customer</Button>}
 {p.kind!=='admin'&&<Button variant="secondary" onClick={()=>switchRole('admin')} disabled={busy}>Switch to demo administrator</Button>}
 {p.kind!=='reviewer'&&<Button variant="secondary" onClick={()=>switchRole('reviewer')} disabled={busy}>Switch to payment reviewer</Button>}
 {bookingId&&booking.data?.status==='HELD'&&p.kind!=='reviewer'&&<Button variant="secondary" onClick={expire} disabled={busy}>Expire this demo hold now</Button>}
 <Button variant="secondary" onClick={advance} disabled={busy}>Advance demo clock +31 min</Button>
 <Button variant="secondary" disabled={busy} onClick={()=>{setOpen(false);nav(p.kind==='customer'?'/account/notifications':p.kind==='reviewer'?'/admin/payment-verification':'/admin/notifications')}}>Preview demo notifications</Button>
 {p.kind==='admin'&&<Button variant="danger" onClick={reset} disabled={busy}>Reset fictional data</Button>}<StorageRecovery/></div>}</div>
}
export function Toast(){const {toast,notify}=useUI();useEffect(()=>{if(toast){const t=setTimeout(()=>notify(null),4500);return()=>clearTimeout(t)}},[toast,notify]);return toast?<div className="toast" role="status"><Info size={18}/><span>{toast}</span><button onClick={()=>notify(null)} aria-label="Dismiss message">×</button></div>:null}
export function MetricCard({label,value,description,icon:Icon,tone=''}:{label:string;value:string|number;description?:string;icon:LucideIcon;tone?:string}){return <Card className="stat-card"><div className="stat-top"><span className="stat-label">{label}</span><span className={'stat-icon '+tone}><Icon size={19}/></span></div><strong>{value}</strong>{description&&<small className="muted">{description}</small>}</Card>}
export function PageTitle({eyebrow,title,description,children}:{eyebrow?:string;title:string;description?:string;children?:React.ReactNode}){return <div className="page-title"><div>{eyebrow&&<span className="eyebrow">{eyebrow}</span>}<h1>{title}</h1>{description&&<p className="muted">{description}</p>}</div>{children}</div>}
export function BookingListItem({booking,room,headingLevel=3}:{booking:Booking;room?:Room;headingLevel?:2|3}){const Heading=headingLevel===2?'h2':'h3';return <Card className="booking-list-item"><div className="booking-thumb">{room?<img src={room.image} alt={room.name}/>:<Film/>}</div><div className="booking-list-text"><span className="tiny muted">{booking.reference}</span><Heading>{room?.name||booking.roomId}</Heading><div className="row muted small"><CalendarDays size={15}/>{booking.date} · {booking.start} · {booking.duration}h</div><Status status={booking.status}/></div><div className="booking-list-price"><strong>{money(booking.quote.totalMinor)}</strong><Button asChild variant="secondary" size="sm"><Link to={booking.status==='HELD'?'/checkout/'+booking.id:'/booking/'+booking.id+'/status'}>{booking.status==='HELD'?'Resume':'View booking'} <ArrowRight size={14}/></Link></Button></div></Card>}
export function useSafeNext(fallback='/account'){const loc=useLocation();const next=new URLSearchParams(loc.search).get('next');return next&&next.startsWith('/')&&!next.startsWith('//')&&!next.startsWith('/admin')?next:fallback}
