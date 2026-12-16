import type {Booking,Database,ModuleRecord,Room,Service} from './model';
import {iso,nextDate,quote,venueDate,venueInstant,reviewBooking} from './rules';
import {modules} from './modules';
export const rooms:Room[]=[
 {id:'aurora',name:'Aurora Suite',category:'Signature',capacity:4,rateMinor:300000,image:'/images/room-1.webp',description:'A beautifully appointed velvet lounge for your closest circle, with warm ambient lighting and a private big-screen experience.',features:['4 luxury seats','4K projection','Dolby surround','Climate control'],active:true},
 {id:'velvet',name:'Velvet Lounge',category:'Premium',capacity:6,rateMinor:420000,image:'/images/room-2.webp',description:'Unwind in rich red recliners and enjoy a cinema crafted for unforgettable evenings together.',features:['6 recliners','4K projection','Dolby surround','Snack service'],active:true},
 {id:'panorama',name:'Panorama Room',category:'Grand',capacity:10,rateMinor:600000,image:'/images/room-3.webp',description:'Our spacious private screening room with tiered premium seating, perfect for friends and celebrations.',features:['10 luxury seats','Large 4K screen','Surround sound','Group friendly'],active:true},
 {id:'midnight',name:'Midnight Duo',category:'Signature',capacity:2,rateMinor:250000,image:'/images/room-4.webp',description:'An intimate midnight-blue hideaway designed for two, with deep cushioned seats and cinematic sound.',features:['2 plush seats','Private lounge','4K projection','Ambient lighting'],active:true},
 {id:'golden',name:'Golden Hour',category:'Premium',capacity:6,rateMinor:450000,image:'/images/room-5.webp',description:'A warm art-deco suite with luxurious sofas, golden details and a relaxing private cinema atmosphere.',features:['6 sofa seats','4K projection','Premium décor','Climate control'],active:true},
 {id:'onyx',name:'Onyx Theatre',category:'Grand',capacity:8,rateMinor:520000,image:'/images/room-6.webp',description:'A modern private cinema for small groups with charcoal seating and sleek architectural lighting.',features:['8 luxury seats','4K projection','Surround sound','LED mood lighting'],active:true}
];
export const services:Service[]=[
 {id:'snacks',name:'Cinema snack platter',description:'Popcorn, nachos and refreshments for two.',priceMinor:120000,active:true},
 {id:'drinks',name:'Premium drinks',description:'A selection of non-alcoholic refreshments.',priceMinor:75000,active:true},
 {id:'celebrate',name:'Celebration décor',description:'A tasteful arrangement for your special occasion.',priceMinor:180000,active:true},
 {id:'comfort',name:'Comfort package',description:'Extra cushions, blankets and a chilled drink.',priceMinor:65000,active:true}
];
const examples:Record<string,[string,string,string,string,string?][]> = {
 A03:[['Signature','Room category','Active','Intimate private lounges'],['Premium','Room category','Active','Enhanced amenities and seating'],['Grand','Room category','Active','Spacious shared private rooms']],
 A07:[['Weekday standard','10:00–23:00','Active','30-minute starts, 1–4 hours'],['Weekend standard','10:00–23:00','Active','30-minute starts, 1–4 hours'],['Maintenance window','Custom','Inactive','Operations block']],
 A08:[['Signature hourly','Room rate','Active','Aurora Suite','LKR 3,000/h'],['Premium hourly','Room rate','Active','Velvet Lounge','LKR 4,200/h'],['Grand hourly','Room rate','Active','Panorama Room','LKR 6,000/h']],
 A09:[['Booking service fee','Fixed','Active','Fictional booking fee','LKR 300'],['Weekend surcharge example','Percentage','Inactive','Illustrative configuration','5%']],
 A10:[['Extended comfort example','Optional','Active','Synthetic charge','LKR 750'],['Special décor example','Fixed','Active','Synthetic charge','LKR 1,800']],
 A13:[['Asha Demo','Booking history','Completed','Prior demo screening'],['Nimal Demo','Customer contact','Active','Sample support request']],
 A17:[['INV-DEMO-0001','Sample invoice','Issued','Illustrative confirmed booking','LKR 6,300']],
 A18:[['TX-DEMO-0001','Booking income','Approved','Seeded illustrative payment','LKR 6,300'],['TX-DEMO-0002','Expense','Recorded','Fixture maintenance','LKR 2,000']],
 A19:[['Private cinema evenings','Homepage banner','Active','Original fictional room photo'],['Weekend escape','Promotion banner','Draft','Scheduled preview']],
 A20:[['Welcome offer','New customer','Active','Sample 10% off base rate'],['Celebration package','Room offer','Draft','Premium suite promotion']],
 A21:[['Cinema weekend','Seasonal campaign','Active','Illustrative campaign'],['Golden Hour launch','Room campaign','Draft','Preview of upcoming offer']],
 A22:[['Welcome discount','Percentage','Active','Demo base-rate discount','10%'],['Celebration saving','Fixed amount','Inactive','Illustrative example','LKR 500']],
 A23:[['WELCOME10','Promo code','Active','10% base-room demo discount'],['WEEKEND5','Promo code','Inactive','Sample disabled code']],
 A24:[['Bronze','Membership tier','Active','Sample introductory tier'],['Silver','Membership tier','Active','Illustrative points threshold'],['Gold','Membership tier','Active','Illustrative benefits']],
 A25:[['Free snack upgrade','Reward','Active','Sample redemption','100 points'],['Comfort package reward','Reward','Active','Illustrative redemption','200 points']],
 A26:[['REF-ASHA','Referral code','Qualified','Seeded example'],['REF-NIMAL','Referral code','Pending','Awaiting qualifying booking']],
 A27:[['Booking revenue','Room income','Recorded','Seeded confirmed room reservation','LKR 6,300'],['Snack service','Additional service','Recorded','Illustrative add-on income','LKR 1,200']],
 A28:[['Room cleaning','Maintenance','Recorded','Sample expense','LKR 2,000'],['Amenities restock','Operations','Recorded','Sample expense','LKR 1,500']],
 A29:[['December demo income','Monthly','Recorded','Illustrative operational total','LKR 7,500'],['December demo expenses','Monthly','Recorded','Illustrative operational total','LKR 3,500']],
 A30:[['Booking status report','Operations','Available','Room and period filters planned'],['Room occupancy report','Analytics','Available','Illustrative available hours'],['Revenue summary','Financial','Available','Approved demo income only']],
 A31:[['Reservation held','Booking event','Enabled','In-app demo notification'],['Payment submitted','Payment event','Enabled','Local review queue alert']],
 A32:[['Booking confirmation','Email template','Active','Simulated outbox only'],['Payment action required','Email template','Active','No actual email delivery']],
 A33:[['Home hero','Homepage','Published','Original room imagery'],['About our rooms','About page','Published','Sample venue description'],['FAQ','Help page','Published','Demo booking guidance']],
 A34:[['Aurora Suite image','Room media','Active','Original generated image'],['Velvet Lounge image','Room media','Active','Original generated image'],['Panorama Room image','Room media','Active','Original generated image']],
 A35:[['Demo Administrator','Super Administrator','Active','Fictional role persona'],['Demo Reviewer','Payment Verification Officer','Active','Fictional role persona']],
 A36:[['Super administrator','Role','Active','All demonstration modules'],['Payment reviewer','Role','Active','Assigned review queue'],['Customer','Role','Active','Own demo bookings']],
 A37:[['Venue timezone','General','Active','Asia/Colombo'],['Hold duration','Booking','Active','30 minutes'],['Currency','Commercial','Active','LKR']],
 A38:[['Fixture initialization','Audit event','Recorded','No real personal data'],['Sample booking created','Audit event','Recorded','Synthetic history']],
 A39:[['SUP-DEMO-001','Payment question','Open','Sample customer asks about review'],['SUP-DEMO-002','Room availability','Resolved','Sample assistance']]
};
export function seed(realNow=Date.now()):Database{
 const today=venueDate(realNow),tomorrow=nextDate(today,1);
 const records:Database['records']={};
 for(const m of modules){records[m.id]=(examples[m.id]||[[m.name,'Demonstration record','Active','Fictional operational record']]).map((v,i):ModuleRecord=>({id:m.id+'-'+String(i+1).padStart(3,'0'),name:v[0],category:v[1],status:v[2],detail:v[3],value:v[4],date:today}));}
 records.A09[0].amountMinor=30000;
 records.A23[0].discountType='percentage';records.A23[0].discountValue=10;
 records.A23[1].discountType='percentage';records.A23[1].discountValue=5;
 records.A25[0].points=100;records.A25[1].points=200;
 records.A28[0].amountMinor=200000;records.A28[1].amountMinor=150000;
 records.A27=[{id:'A27-OTHER-001',name:'Fictional venue merchandising',category:'Other income',status:'Recorded',detail:'Illustrative non-booking income',value:'LKR 1,200',amountMinor:120000,date:today}];
 const db:Database={schema:1,clockOffset:0,rooms:structuredClone(rooms),services:structuredClone(services),customers:[{id:'customer-demo',name:'Asha Demo',email:'asha@example.test',createdAt:iso(realNow-86400000),verifiedEmail:true,status:'Active'},{id:'customer-other',name:'Nimal Demo',email:'nimal@example.test',createdAt:iso(realNow-172800000),verifiedEmail:true,status:'Active'},{id:'customer-sample',name:'Maya Demo',email:'maya@example.test',createdAt:iso(realNow-259200000),verifiedEmail:true,status:'Active'}],bookings:[],blocks:[{id:'maintenance-1',roomId:'panorama',startAt:iso(venueInstant(tomorrow,'10:00')),endAt:iso(venueInstant(tomorrow,'12:00')),reason:'Demo maintenance'}],records,audit:[]};
 const make=(id:string,roomId:string,customerId:string,date:string,start:string,status:Booking['status']):Booking=>{
  const sel={roomId,date,start,duration:2,guests:2,extras:[]};
  const q=quote(db,sel);
  const b:Booking={...sel,id,reference:'TN-'+id.toUpperCase(),customerId,status,nicStatus:'VERIFIED',paymentStatus:status==='PENDING_PAYMENT_VERIFICATION'?'SUBMITTED':'APPROVED',quote:q,startAt:iso(venueInstant(date,start)),endAt:iso(venueInstant(date,start)+7200000),heldAt:iso(realNow-100000),expiresAt:iso(realNow+1700000)};
  b.proof={fileName:'fictional-bank-slip.pdf',type:'application/pdf',size:1024,reference:b.reference,amountMinor:q.totalMinor,submittedAt:iso(realNow-60000),sample:true};
  if(status==='CONFIRMED')b.confirmedAt=iso(realNow-50000);
  return b;
 };
 db.bookings=[make('demo-pending','velvet','customer-other',tomorrow,'14:00','PENDING_PAYMENT_VERIFICATION'),make('demo-confirmed','aurora','customer-demo',tomorrow,'12:00','CONFIRMED'),make('demo-second','panorama','customer-sample',tomorrow,'16:00','CONFIRMED')];
 const later=nextDate(today,2);
 const held=make('demo-held','midnight','customer-demo',later,'14:00','HELD');held.nicStatus='NOT_STARTED';held.paymentStatus='NOT_SUBMITTED';delete held.proof;held.heldAt=iso(realNow);held.expiresAt=iso(realNow+1800000);
 const expired=make('demo-expired','aurora','customer-demo',later,'16:00','EXPIRED');expired.nicStatus='NOT_STARTED';expired.paymentStatus='NOT_SUBMITTED';delete expired.proof;expired.heldAt=iso(realNow-3600000);expired.expiresAt=iso(realNow-1800000);
 const rejected=make('demo-rejected','velvet','customer-demo',later,'18:00','PENDING_PAYMENT_VERIFICATION');
 db.bookings.push(held,expired,rejected);
 db.audit=[{id:'seed-event',actor:'Demo system',at:iso(realNow),action:'Fictional scenario initialized',reference:'DEMO'}];
 reviewBooking(db,rejected,'REJECT','Fictional sample requires a clearer reference.','Demo reviewer',realNow);
 return db;
}
