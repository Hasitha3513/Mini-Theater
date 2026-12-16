import {businessFinanceHandlers} from './business-finance-handlers';
import {http,HttpResponse} from 'msw';
import {z} from 'zod';
import {read,save,admin,customer,actor} from './db';
import {DomainError,clock,iso,venueDate} from '../domain/rules';
import {business,isPublished,settingsFor,loyaltyState} from '../domain/business-rules';
import {advertisementSchema,contentSchema,heroSchema,dateField} from '../domain/business-model';
import type {Publication,Advertisement,Content,Hero} from '../domain/business-model';
const base='/api/demo/business';
const reason=z.string().trim().min(3).max(180);
export function runBusiness(f:()=>unknown|Promise<unknown>){return Promise.resolve().then(f).then(v=>HttpResponse.json(v as never)).catch(e=>e instanceof DomainError?HttpResponse.json({code:e.code,message:e.message},{status:e.status}):e instanceof z.ZodError?HttpResponse.json({code:'VALIDATION',message:e.issues[0]?.message||'Invalid input'},{status:400}):(console.error(e),HttpResponse.json({code:'MOCK_ERROR',message:'Local business operation failed.'},{status:500})))}
export function businessAdmin(request:Request,db:ReturnType<typeof read>){const p=admin(request,db);if(p.kind!=='admin')throw new DomainError('FORBIDDEN','Super administrator required.',403);return p}
export function businessAudit(db:ReturnType<typeof read>,who:string,action:string,reference:string,message:string){db.audit.unshift({id:crypto.randomUUID(),at:iso(clock(db)),actor:who,action:action+' — '+message,reference})}
const publicationInput=z.object({kind:z.enum(['advertisements','content','hero']),action:z.enum(['save','publish','unpublish','archive','duplicate','reorder']),id:z.string().optional(),data:z.unknown().optional(),from:dateField.default(''),to:dateField.default(''),order:z.number().int().min(0).max(1000).default(0),reason});
export const businessHandlers=[...businessFinanceHandlers,
 http.get(base+'/workspace',({request})=>runBusiness(()=>{const db=read();businessAdmin(request,db);return {...db,now:clock(db)}})),
 http.get(base+'/public',({request})=>runBusiness(()=>{
  const db=read(),b=business(db)!,cfg=settingsFor(db),now=clock(db),identity=request.headers.get('x-demo-persona')||'',c=identity.startsWith('customer:')?db.customers.find(c=>c.id===identity.slice(9)&&c.status==='Active'):undefined;
  const advertisements=b.advertisements.filter(p=>isPublished(p,now)&&p.published!.active).filter(p=>p.published!.audience==='All'||p.published!.audience==='Guests'&&!c||p.published!.audience==='Customers'&&!!c||p.published!.audience==='Loyalty'&&!!c&&loyaltyState(db,c.id).total>0).sort((a,b)=>b.published!.priority-a.published!.priority||(a.publishedOrder??a.order)-(b.publishedOrder??b.order)||a.id.localeCompare(b.id)).map(p=>({...p.published!,id:p.id}));
  return {now,general:cfg.general,appearance:cfg.appearance,website:cfg.website,invoice:cfg.invoice,inventory:cfg.inventory,content:cfg.website.enabled?b.content.filter(p=>isPublished(p,now)).sort((a,b)=>(a.publishedOrder??a.order)-(b.publishedOrder??b.order)).map(p=>p.published!):[],hero:cfg.website.enabled?b.hero.filter(p=>isPublished(p,now)&&p.published!.active).sort((a,b)=>(a.publishedOrder??a.order)-(b.publishedOrder??b.order)||(b.publishedAt||'').localeCompare(a.publishedAt||'')).map(p=>p.published!)[0]:undefined,advertisements,tiers:cfg.loyalty.tiers.filter(t=>t.active)};
 })),
 http.post(base+'/publication',({request})=>runBusiness(async()=>{
  const x=publicationInput.parse(await request.json()),db=read(),p=businessAdmin(request,db),b=business(db)!,collection=b[x.kind] as Publication<Advertisement|Content|Hero>[],old=collection.find(r=>r.id===x.id);let result=old;
  if(x.from&&x.to&&x.from>x.to)throw new DomainError('SCHEDULE','Publication dates are reversed.');
  if(x.action==='save'){
   const schema=x.kind==='advertisements'?advertisementSchema:x.kind==='content'?contentSchema:heroSchema,data=schema.parse(x.data);
   if(old){old.draft=data;old.from=x.from;old.to=x.to;old.order=x.order;}
   else {if(collection.length>=60)throw new DomainError('LIMIT','Maximum 60 records per publication collection.');result={id:crypto.randomUUID(),draft:data,from:x.from,to:x.to,order:x.order,archived:false,version:0,history:[]};collection.push(result)}
  } else {
   if(!old)throw new DomainError('NOT_FOUND','Publication not found.',404);
   if(x.action==='publish'){if(old.archived)throw new DomainError('ARCHIVED','Duplicate an archived record to republish.');old.published=structuredClone(old.draft);old.publishedFrom=old.from;old.publishedTo=old.to;old.publishedOrder=old.order;old.publishedAt=iso(clock(db));old.version++}
   if(x.action==='unpublish')delete old.published;
   if(x.action==='archive'){old.archived=true;delete old.published}
   if(x.action==='reorder')old.order=x.order;
   if(x.action==='duplicate'){if(collection.length>=60)throw new DomainError('LIMIT','Collection is full.');result={...structuredClone(old),id:crypto.randomUUID(),draft:{...structuredClone(old.draft),id:crypto.randomUUID()},published:undefined,archived:false,version:0,history:[]};collection.push(result)}
  }
  result!.history.unshift({at:iso(clock(db)),action:x.action,reason:x.reason});result!.history=result!.history.slice(0,30);businessAudit(db,p.name,'Publication '+x.action,result!.id,x.reason);save(db);return result;
 })),
 http.post(base+'/metrics',({request})=>runBusiness(async()=>{
  const x=z.object({adId:z.string(),kind:z.enum(['impression','click']),session:z.string().min(8).max(100)}).parse(await request.json()),db=read(),b=business(db)!,ad=b.advertisements.find(a=>a.id===x.adId&&isPublished(a,clock(db)));if(!ad)throw new DomainError('AD','Published advertisement unavailable.',404);
  const identity=request.headers.get('x-demo-persona')||'guest';const duplicate=b.metrics.some(m=>m.adId===x.adId&&m.kind===x.kind&&m.session===x.session&&m.customerId===identity&&venueDate(Date.parse(m.at))===venueDate(clock(db)));if(!duplicate){b.metrics.unshift({id:crypto.randomUUID(),...x,customerId:identity,at:iso(clock(db))});b.metrics=b.metrics.slice(0,1000);save(db)}return {simulated:true,recorded:!duplicate};
 })),
 http.get(base+'/account',({request})=>runBusiness(()=>{const db=read(),p=customer(request,db),b=business(db)!,visible=new Set([p.id]);for(let level=0;level<b.settings.referral.depth;level++)for(const r of b.referrals)if(visible.has(r.parentId))visible.add(r.childId);return {now:clock(db),loyalty:loyaltyState(db,p.id),referrals:b.referrals.filter(r=>visible.has(r.parentId)||r.childId===p.id),referralNames:b.settings.referral.showNames?Object.fromEntries(db.customers.filter(c=>visible.has(c.id)).map(c=>[c.id,c.name])):{},referralSettings:b.settings.referral,refunds:b.refunds.filter(r=>r.customerId===p.id).map(r=>({...r,history:r.history.filter(h=>!h.internal)})),benefits:b.benefits.filter(v=>v.customerId===p.id),refundSettings:b.settings.refund,completedRefunds:b.refundLedger.filter(r=>r.customerId===p.id)}}))
];
