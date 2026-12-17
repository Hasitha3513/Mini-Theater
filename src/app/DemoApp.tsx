import {LoyaltyAdmin} from '../features/business/loyalty-admin';
import {IdentityGate} from '../features/identity/centre';
import {IdentityAdmin} from '../features/identity/admin';
import {OperationsHome} from '../features/enhancements/operations';
import {BrowserRouter,Routes,Route,Navigate,Link} from 'react-router-dom';
import {QueryClientProvider} from '@tanstack/react-query';
import {useEffect,lazy,Suspense} from 'react';
import {queryClient,refresh} from '../lib/api';
import {modules} from '../domain/modules';
import {RouteAccessibility} from './RouteAccessibility';
import {PublicLayout,CustomerGuard,AdminGuard,AccountLayout,AdminLayout} from './layouts';
import {ThemeProvider,Toast,PageTitle,Loading} from '../components/shared';
import {Button} from '../components/ui/primitives';
import {Home,Rooms,RoomDetail,PublicInfo} from '../features/public';
import {LoginPage,RegisterPage,VerifyPage,RecoveryPage,AdminLogin} from '../features/auth';
import {BookingWizard,PublicAvailability} from '../features/booking';
import {Checkout,StatusPage,CorrectionPage} from '../features/checkout';
const AccountHome=lazy(()=>import('../features/account').then(m=>({default:m.AccountHome})));
const AccountBookings=lazy(()=>import('../features/account').then(m=>({default:m.AccountBookings})));
const AccountPayments=lazy(()=>import('../features/account').then(m=>({default:m.AccountPayments})));
const AccountExtra=lazy(()=>import('../features/account').then(m=>({default:m.AccountExtra})));
const AdminDashboard=lazy(()=>import('../features/admin').then(m=>({default:m.AdminDashboard})));
const AdminReviewQueue=lazy(()=>import('../features/admin').then(m=>({default:m.AdminReviewQueue})));
const AdminReviewDetail=lazy(()=>import('../features/admin').then(m=>({default:m.AdminReviewDetail})));
const ModulePage=lazy(()=>import('../features/admin').then(m=>({default:m.ModulePage})));
const InvoiceDetail=lazy(()=>import('../features/invoice').then(m=>({default:m.InvoiceDetail})));
const InvoiceList=lazy(()=>import('../features/invoice').then(m=>({default:m.InvoiceList})));
function StorageSync(){useEffect(()=>{const f=(e:StorageEvent)=>{if(e.key==='theater-new:demo-data:v1')refresh()};window.addEventListener('storage',f);return()=>window.removeEventListener('storage',f)},[]);return null}
export default function DemoApp(){return <QueryClientProvider client={queryClient}><BrowserRouter><ThemeProvider/><RouteAccessibility/><StorageSync/><Toast/><Suspense fallback={<Loading label="Loading screen…"/>}><Routes><Route element={<PublicLayout/>}><Route index element={<Home/>}/><Route path="/rooms" element={<Rooms/>}/><Route path="/rooms/:roomId" element={<RoomDetail/>}/><Route path="/rooms/:roomId/availability" element={<PublicAvailability/>}/><Route path="/login" element={<LoginPage/>}/><Route path="/register" element={<RegisterPage/>}/><Route path="/verify-email" element={<VerifyPage/>}/><Route path="/forgot-password" element={<RecoveryPage/>}/><Route path="/reset-password" element={<RecoveryPage/>}/><Route element={<CustomerGuard/>}><Route path="/book/:roomId/:step" element={<IdentityGate><BookingWizard/></IdentityGate>}/><Route path="/checkout/:bookingId/:stage?" element={<IdentityGate><Checkout/></IdentityGate>}/><Route path="/booking/:bookingId/correction" element={<IdentityGate><CorrectionPage/></IdentityGate>}/><Route path="/booking/:bookingId/status" element={<StatusPage/>}/><Route path="/booking/:bookingId/confirmation" element={<StatusPage/>}/><Route path="/account" element={<AccountLayout/>}><Route index element={<AccountHome/>}/><Route path="bookings" element={<AccountBookings/>}/><Route path="bookings/:bookingId" element={<StatusPage/>}/><Route path="payments" element={<AccountPayments kind="payments"/>}/><Route path="transactions" element={<AccountPayments kind="transactions"/>}/><Route path="invoices" element={<InvoiceList/>}/><Route path="invoices/:invoiceId" element={<InvoiceDetail/>}/><Route path=":page" element={<AccountExtra/>}/></Route></Route><Route path="/:page" element={<PublicInfo/>}/></Route><Route path="/admin/login" element={<AdminLogin/>}/><Route element={<AdminGuard/>}><Route path="/admin" element={<AdminLayout/>}><Route index element={<Navigate to="/admin/dashboard" replace/>}/><Route path="dashboard" element={<AdminDashboard/>}/><Route path="loyalty/:section?" element={<LoyaltyAdmin/>}/><Route path="rewards" element={<LoyaltyAdmin/>}/><Route path="nic-verifications" element={<IdentityAdmin/>}/><Route path="operations/:section?" element={<OperationsHome/>}/><Route path="payment-verification" element={<AdminReviewQueue/>}/><Route path="invoices" element={<InvoiceList admin/>}/><Route path="invoices/:invoiceId" element={<InvoiceDetail admin/>}/><Route path="payment-verification/:bookingId" element={<AdminReviewDetail/>}/>{modules.filter(x=>x.id!=='A01'&&x.id!=='A16'&&x.id!=='A17'&&x.id!=='A14'&&x.id!=='A24'&&x.id!=='A25').map(m=><Route key={m.id} path={m.path.replace('/admin/','')} element={<ModulePage key={m.id} module={m}/>}/>)}</Route></Route><Route path="*" element={<main id="not-found-main" tabIndex={-1} className="container page-pad"><PageTitle title="Page not found" description="Return to the demo homepage."/><Button asChild><Link to="/">Go home</Link></Button></main>}/></Routes></Suspense></BrowserRouter></QueryClientProvider>}
