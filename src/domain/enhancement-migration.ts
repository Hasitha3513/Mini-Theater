import {migrateIdentity} from './identity';
import {validateMigration} from './migration-validation';
import {migrateBusiness} from './business-rules';
import type {Database} from './model';
import {blankLayout,DEFAULT_CONFIG,emptyProfile,configSchema} from './enhancement-model';
/** Additive schema migration: do not rewrite accepted bookings, invoices or expiry. */
export function migrateEnhancements(db:Database):boolean{
 const staged=structuredClone(db);const enhanced=upgrade(staged),identity=migrateIdentity(staged),changed=enhanced||identity;validateMigration(staged);if(changed)Object.assign(db,staged);return changed;
}
function upgrade(db:Database):boolean{
 if(db.schema===2){if(!db.enhancements||db.enhancements.version!==1||!configSchema.safeParse(db.enhancements.config).success||!['schedules','closures','commercial','conditions','assets','layouts','refunds','configHistory'].every(key=>Array.isArray((db.enhancements as unknown as Record<string,unknown>)[key])))throw Error('Unsupported enhancement data');return migrateBusiness(db)}
 if(db.schema!==1||db.enhancements)throw Error('Unsupported or ambiguous original schema; export for recovery.');
 const now=new Date().toISOString();
 for(const r of db.rooms){r.code??=r.id.toUpperCase();r.publication??='Published';r.width??=10;r.depth??=8;r.media??=[{id:'media-'+r.id,kind:'image',src:r.image,title:r.name,description:'Original fictional room concept',alt:'Fictional '+r.name,featured:true}];r.serviceIds??=db.services.map(s=>s.id);r.facilities??=[];r.equipment??=[];r.amenities??=[];r.attributes??={}}
 for(const c of db.customers){c.profile??={...emptyProfile(),firstName:c.name.split(' ')[0]||'',lastName:c.name.split(' ').slice(1).join(' ')};c.restrictions??=[]}
 db.enhancements={version:1,config:structuredClone(DEFAULT_CONFIG),configVersion:1,configHistory:[],schedules:[],closures:[],commercial:[],conditions:[],assets:[{id:'asset-speaker-demo',code:'SPK-DEMO-01',name:'Fictional surround speaker',category:'Audio equipment',kind:'Asset',quantity:2,unit:'units',brand:'Demo Audio',model:'Cinema 01',serial:'DEMO-SERIAL-01',purchaseDate:'',costMinor:0,roomId:db.rooms[0]?.id||'',photo:'/images/room-1.webp',condition:'Good',status:'In use',warranty:'',lowStock:1,history:[{id:'asset-initial',at:now,action:'Registered',reason:'Fictional demonstration seed',quantity:2,roomId:db.rooms[0]?.id||''}]}],layouts:db.rooms.map(r=>({roomId:r.id,draft:blankLayout(r.id,(r.width||10)*100,(r.depth||8)*100),version:0})),refunds:[]};db.schema=2;migrateBusiness(db);return true;
}
