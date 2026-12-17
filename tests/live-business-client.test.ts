import {afterEach,beforeEach,describe,expect,it,vi} from 'vitest';
import {authApi,AuthError} from '../src/features/live-auth/client';
import {businessApi,businessMessage} from '../src/features/live-business/client';

vi.mock('../src/features/live-auth/client',()=>({
 authApi:{requestBusiness:vi.fn(),businessBlob:vi.fn()},
 AuthError:class AuthError extends Error{constructor(public status:number,public code:string){super('Authentication request failed')}},
 authMessage:()=> 'The request could not be completed. Please try again.',
}));
const request=vi.mocked(authApi.requestBusiness),blob=vi.mocked(authApi.businessBlob);
const document={id:'synthetic-upload',purpose:'identity_front',status:'READY',size:8,content_type:'application/pdf',expires_at:'2026-12-17T12:00:00Z',validation:{}};
const profile={account_id:'synthetic-account',profile:{first_name:'Sample'},identity_status:'NOT VERIFIED',identity_snapshot:{},identity_expires_at:null,booking_eligible:false,identity_validation:'simulated'};
const quote={fingerprint:'synthetic-fingerprint',currency:'LKR',total_minor:300000,lines:[{name:'Room',amount_minor:300000}],policy:{hold_minutes:30}};
const booking={id:'synthetic-booking',reference:'TN-synthetic-booking',owner_id:'synthetic-account',room_id:'synthetic-room',status:'HELD',start_at:'2026-12-20T10:00:00Z',end_at:'2026-12-20T11:00:00Z',expires_at:'2026-12-17T12:30:00Z',server_now:'2026-12-17T12:00:00Z',quote,payment:{},invoice:{}};
beforeEach(()=>{vi.resetAllMocks()});
afterEach(()=>{vi.unstubAllGlobals()});

describe('Live business API boundary',()=>{
 it('passes refund and catalogue filters to the paginated backend',async()=>{
  request.mockResolvedValueOnce([]);
  await businessApi.refunds(true,20,{status:'APPROVED',booking_reference:'TN-fixture'});
  expect(request).toHaveBeenLastCalledWith('/refunds?admin_view=true&limit=20&offset=20&status=APPROVED&booking_reference=TN-fixture','GET',undefined);
  request.mockResolvedValueOnce({coverage:'REPRESENTATIVE',operational_engine_connected:false,records:[]});
  await businessApi.catalogue('offers',20,'Summer offer');
  expect(request).toHaveBeenLastCalledWith('/admin/catalogues/offers?limit=20&offset=20&q=Summer+offer','GET',undefined);
 });
 it('reads the published catalogue independently from draft records',async()=>{
  request.mockResolvedValueOnce([{id:'offer',name:'Published offer',description:'Plain text',active:true}]);
  expect(await businessApi.publishedCatalogue('offers',20)).toEqual([{id:'offer',name:'Published offer',description:'Plain text'}]);
  expect(request).toHaveBeenLastCalledWith('/catalogues/offers/published?limit=20&offset=20','GET',undefined);
 });
 it('reads offer labels for the user’s selected session conditions',async()=>{
  const selection={room_id:'room',start_at:'2026-12-17T07:30:00Z',duration_minutes:60,guests:2,services:[],discount_code:'',idempotency_key:'offer-test'};
  const slots=[{start_at:selection.start_at,offer:{id:'gold',name:'Gold offer'}}];
  request.mockResolvedValueOnce(slots);
  expect(await businessApi.offerSlots(selection)).toEqual(slots);
  expect(request).toHaveBeenLastCalledWith('/availability/offer-slots','POST',selection);
 });
 it('uses a staff-only preview and an explicit expected room category',async()=>{
  const selection={room_id:'room',start_at:'2026-12-17T07:30:00Z',duration_minutes:60,guests:2,services:[],discount_code:'SAVE',idempotency_key:'staff-quote'};
  request.mockResolvedValueOnce({available:true,quote,server_now:booking.server_now});
  await businessApi.staffQuotePreview(selection,'fixture-customer');
  expect(request).toHaveBeenLastCalledWith('/admin/quote-preview','POST',{selection,customer_id:'fixture-customer'});
  request.mockResolvedValueOnce({id:'room',category_id:'category'});
  await businessApi.assignRoomCategory('room','category',null);
  expect(request).toHaveBeenLastCalledWith('/admin/room-category-assignments/room','POST',{category_id:'category',expected_category_id:null});
 });
 it('keeps room revision checks in bulk duration and commercial changes',async()=>{
  const change={rooms:[{id:'room-a',revision:'a'.repeat(64)}],duration_template_id:'template'};
  request.mockResolvedValueOnce([]);
  await businessApi.applyCommercialChange(change);
  expect(request).toHaveBeenLastCalledWith('/admin/commercial-rooms/bulk','POST',change);
 });
 it('parses canonical profile and rejects malformed authority/booking responses',async()=>{
  request.mockResolvedValueOnce(profile);
  expect((await businessApi.profile()).booking_eligible).toBe(false);
  expect(request).toHaveBeenLastCalledWith('/profile','GET',undefined);
  request.mockResolvedValueOnce({...profile,booking_eligible:'yes'});
  await expect(businessApi.profile()).rejects.toThrow();
  request.mockResolvedValueOnce({id:'missing-required-booking-fields'});
  await expect(businessApi.bookings()).rejects.toThrow();
 });
 it('uses the exact customer and administrator booking paths with bounded pagination',async()=>{
  request.mockResolvedValue([booking]);
  expect((await businessApi.bookings(false,20))[0].id).toBe(booking.id);
  expect(request).toHaveBeenLastCalledWith('/bookings?limit=20&offset=20','GET',undefined);
  await businessApi.bookings(true,40);
  expect(request).toHaveBeenLastCalledWith('/admin/bookings?limit=20&offset=40','GET',undefined);
 });
 it('passes reservation idempotency and obtains server quote/availability',async()=>{
  const input={room_id:'synthetic-room',start_at:'2026-12-20T10:00:00Z',duration_minutes:60,guests:2,services:[],discount_code:'',idempotency_key:'stable-synthetic-key'};
  request.mockResolvedValueOnce({available:true,quote,server_now:booking.server_now});
  expect((await businessApi.availability(input)).quote.total_minor).toBe(300000);
  expect(request).toHaveBeenLastCalledWith('/availability','POST',input);
  request.mockResolvedValueOnce(booking);
  await businessApi.reserve(input);
  expect(request).toHaveBeenLastCalledWith('/bookings','POST',input);
 });
 it('uses distinct payment submission and administrator decision contracts',async()=>{
  request.mockResolvedValue(booking);
  await businessApi.submitPayment('synthetic-booking','synthetic-slip');
  expect(request).toHaveBeenLastCalledWith('/bookings/synthetic-booking/payment','POST',{upload_id:'synthetic-slip'});
  await businessApi.reviewPayment('synthetic-booking',false,'Unreadable synthetic slip');
  expect(request).toHaveBeenLastCalledWith('/admin/bookings/synthetic-booking/payment','POST',{approve:false,reason:'Unreadable synthetic slip'});
 });
 it('binds private upload to a synthetic purpose and omits app cookies during signed PUT',async()=>{
  const intent={...document,status:'INITIATED',upload_url:'https://storage.example.test/synthetic-object',method:'PUT',headers:{'Content-Type':'application/pdf','x-goog-if-generation-match':'0'}};
  request.mockResolvedValueOnce(intent).mockResolvedValueOnce(document);
  const transfer=vi.fn().mockResolvedValue(new Response('',{status:200}));vi.stubGlobal('fetch',transfer);
  const file=new File(['%PDF-1.7'],'DEMO-document.pdf',{type:'application/pdf'}),stage=vi.fn();
  expect((await businessApi.upload(file,'identity_front',stage)).status).toBe('READY');
  expect(request).toHaveBeenNthCalledWith(1,'/uploads','POST',{purpose:'identity_front',content_type:'application/pdf',size:8,synthetic_document:true});
  expect(transfer).toHaveBeenCalledWith(new URL(intent.upload_url),expect.objectContaining({method:'PUT',body:file,headers:intent.headers,credentials:'omit',referrerPolicy:'no-referrer'}));
  const options=transfer.mock.calls[0][1] as RequestInit;
  expect(options.headers).not.toHaveProperty('Authorization');
  expect(options.headers).not.toHaveProperty('X-CSRF-Token');
  expect(request).toHaveBeenLastCalledWith('/uploads/synthetic-upload/complete','POST',undefined);
 });
 it('rejects unsupported, oversized and empty files before upload intent creation',async()=>{
  await expect(businessApi.upload(new File(['html'],'DEMO.html',{type:'text/html'}),'identity_front',vi.fn())).rejects.toThrow();
  await expect(businessApi.upload(new File([],'DEMO.pdf',{type:'application/pdf'}),'identity_front',vi.fn())).rejects.toThrow();
  await expect(businessApi.upload(new File([new Uint8Array(5*1024*1024+1)],'DEMO.pdf',{type:'application/pdf'}),'identity_front',vi.fn())).rejects.toThrow();
  expect(request).not.toHaveBeenCalled();
 });
 it('allows WebP only for demonstration payment slips',async()=>{
  const file=new File(['RIFFDEMO-WEBP'],'DEMO.webp',{type:'image/webp'});
  await expect(businessApi.upload(file,'identity_back',vi.fn())).rejects.toThrow();
  expect(request).not.toHaveBeenCalled();
  request.mockResolvedValueOnce({...document,upload_url:'https://storage.example.test/upload',method:'PUT',headers:{'Content-Type':'image/webp','x-goog-if-generation-match':'0'}}).mockResolvedValueOnce({...document,purpose:'payment_slip',content_type:'image/webp'});
  vi.stubGlobal('fetch',vi.fn().mockResolvedValue(new Response('',{status:200})));
  await businessApi.upload(file,'payment_slip',vi.fn());
  expect(request.mock.calls[0][2]).toEqual(expect.objectContaining({purpose:'payment_slip',content_type:'image/webp',synthetic_document:true}));
 });
 it('does not finalize unsuccessful signed transfers or disclose their URL in errors',async()=>{
  request.mockResolvedValueOnce({...document,upload_url:'https://storage.example.test/upload?secret=synthetic',method:'PUT',headers:{'Content-Type':'application/pdf','x-goog-if-generation-match':'0'}});
  vi.stubGlobal('fetch',vi.fn().mockResolvedValue(new Response('',{status:403})));
  await expect(businessApi.upload(new File(['%PDF-1.7'],'DEMO.pdf',{type:'application/pdf'}),'identity_front',vi.fn())).rejects.toThrow('upload was interrupted or rejected');
  expect(request).toHaveBeenCalledTimes(1);
 });
 it('downloads sample invoices through the authenticated binary API boundary',async()=>{
  const pdf=new Blob(['%PDF-1.4 synthetic'],{type:'application/pdf'});blob.mockResolvedValueOnce(pdf);
  expect(await businessApi.invoice('synthetic-booking')).toBe(pdf);
  expect(blob).toHaveBeenCalledWith('/bookings/synthetic-booking/invoice');
 });
 it('never turns failed business requests into demo success',async()=>{
  request.mockRejectedValueOnce(new AuthError(409,'reservation_conflict'));
  await expect(businessApi.bookings()).rejects.toBeInstanceOf(AuthError);
  expect(businessMessage(new AuthError(409,'reservation_conflict'))).toContain('reserved');
  expect(businessMessage(new Error('secret-token=synthetic'))).not.toContain('secret-token');
 });
});
