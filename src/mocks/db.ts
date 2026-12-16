import type {Database,Persona} from '../domain/model';
import {clock,DomainError,reconcile,ensureInvoices} from '../domain/rules';
import {seed} from '../domain/seed';
import {migrateEnhancements} from '../domain/enhancement-migration';
export const STORAGE_KEY='theater-new:demo-data:v1';
export function save(db:Database){try{const text=JSON.stringify(db);if(text.length>3500000)throw Error('storage size');localStorage.setItem(STORAGE_KEY,text)}catch{throw new DomainError('STORAGE','Demo storage could not be saved. Free browser storage or reset demo.',507)}}
export function read():Database{
 const text=localStorage.getItem(STORAGE_KEY);
 if(!text){const db=seed();ensureInvoices(db);migrateEnhancements(db);save(db);return db}
 let db:Database;
 try{db=JSON.parse(text);if(![1,2].includes(db.schema)||!Array.isArray(db.rooms)||!Array.isArray(db.bookings)||!Array.isArray(db.customers)||!Number.isFinite(db.clockOffset))throw Error('schema');}
 catch{throw new DomainError('STORAGE','Demo data is incompatible. Use the explicit administrator demo reset.',409)}
 const invoicesAdded=ensureInvoices(db);let migrated=false;try{if(db.schema===2&&!db.enhancements?.business&&!localStorage.getItem(STORAGE_KEY+':pre-business'))localStorage.setItem(STORAGE_KEY+':pre-business',text!);if(db.schema===1){localStorage.setItem(STORAGE_KEY+':pre-enhancements',text!)}migrated=migrateEnhancements(db)}catch{throw new DomainError('STORAGE','Existing demo data could not be migrated safely; it was retained. Export or reset explicitly.',409)}
 const changed=reconcile(db,clock(db));if(invoicesAdded||changed||migrated)save(db);
 return db;
}
export function actor(request:Request,db?:Database):Persona{
 const v=request.headers.get('x-demo-persona')||'';
 if(v==='admin:super')return {kind:'admin',id:'super',name:'Demo Administrator'};
 if(v==='reviewer:reviewer')return {kind:'reviewer',id:'reviewer',name:'Demo Reviewer'};
 if(v.startsWith('customer:')){
  const c=(db||read()).customers.find(x=>x.id===v.slice(9)&&x.status==='Active');
  if(c)return {kind:'customer',id:c.id,name:c.name,email:c.email};
 }
 throw new DomainError('AUTH','Sign in to a fictional demo persona.',401);
}
export function customer(request:Request,db:Database){const p=actor(request,db);if(p.kind!=='customer')throw new DomainError('FORBIDDEN','Customer action only.',403);return p}
export function admin(request:Request,db?:Database){const p=actor(request,db);if(p.kind==='customer')throw new DomainError('FORBIDDEN','Administrative demo access only.',403);return p}
export function ownBooking(request:Request,id:string,db:Database){
 const p=actor(request,db),b=db.bookings.find(x=>x.id===id);
 if(!b||p.kind==='customer'&&b.customerId!==p.id)throw new DomainError('NOT_FOUND','Booking not found.',404);
 return b;
}
