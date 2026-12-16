export type ModuleDefinition={id:string;name:string;path:string;group:string;priority:string;description:string};
export const modules:ModuleDefinition[] = [
  {
    "id": "A01",
    "name": "Administrative Dashboard",
    "path": "/admin/dashboard",
    "group": "Overview",
    "priority": "P0",
    "description": "KPI/date/room filters; pending review queue, recent bookings/payments, alerts; charts and drill-through; live totals"
  },
  {
    "id": "A02",
    "name": "Cinema Room Management",
    "path": "/admin/rooms",
    "group": "Operations",
    "priority": "P0",
    "description": "Room list/detail/edit; images, facilities, seating/max guests, hours, duration, rate, associated services, active/block status; history/occupancy"
  },
  {
    "id": "A03",
    "name": "Room Category Management",
    "path": "/admin/room-categories",
    "group": "Operations",
    "priority": "P1",
    "description": "Categories list + create/edit/activate; room count and filter"
  },
  {
    "id": "A04",
    "name": "Room Availability Management",
    "path": "/admin/availability",
    "group": "Operations",
    "priority": "P0",
    "description": "Availability grid/filter, maintenance/date blocks, block/unblock dialog; changes affect customer slot availability"
  },
  {
    "id": "A05",
    "name": "Booking Management",
    "path": "/admin/bookings",
    "group": "Operations",
    "priority": "P0",
    "description": "Booking list/status filters, detail timeline/quote/customer/proof/status; action links to review and invoice; no staff create"
  },
  {
    "id": "A06",
    "name": "Booking Calendar Management",
    "path": "/admin/booking-calendar",
    "group": "Operations",
    "priority": "P0",
    "description": "Day/week/month or agenda, room filter, held/pending/confirmed/blocked chips, booking detail click"
  },
  {
    "id": "A07",
    "name": "Time Slot Management",
    "path": "/admin/time-slots",
    "group": "Operations",
    "priority": "P0",
    "description": "Hours/start increments/duration templates; edit enable/disable; used by availability"
  },
  {
    "id": "A08",
    "name": "Pricing Management",
    "path": "/admin/pricing",
    "group": "Commercial",
    "priority": "P0",
    "description": "Room/hour/duration, weekday/weekend/holiday/peak/off-peak/event/season rate rows; edit effective rules; quote preview"
  },
  {
    "id": "A09",
    "name": "Additional Fee Management",
    "path": "/admin/fees",
    "group": "Commercial",
    "priority": "P0",
    "description": "Flat/percentage/conditional fee rows; add/edit/activate; quote line"
  },
  {
    "id": "A10",
    "name": "Additional Charge Management",
    "path": "/admin/charges",
    "group": "Commercial",
    "priority": "P1",
    "description": "Charge catalog with amount/type/conditions; edit/activate and sample history"
  },
  {
    "id": "A11",
    "name": "Additional Service Management",
    "path": "/admin/services",
    "group": "Commercial",
    "priority": "P0",
    "description": "Services/add-ons, quantity, price, room mapping; CRUD/activation reflected in quote"
  },
  {
    "id": "A12",
    "name": "Customer Account Management",
    "path": "/admin/customers",
    "group": "Customers",
    "priority": "P0",
    "description": "List/search/status filter; Customer 360 detail tabs (profile/identity/bookings/payments/invoices/loyalty/referrals/communications); activate/suspend demo"
  },
  {
    "id": "A13",
    "name": "Customer History Management",
    "path": "/admin/customer-history",
    "group": "Customers",
    "priority": "P1",
    "description": "Activity chronology with customer/date/type filters and detail links"
  },
  {
    "id": "A14",
    "name": "NIC Verification Management",
    "path": "/admin/nic-verifications",
    "group": "Customers",
    "priority": "P0",
    "description": "Masked queue/detail/progress/example doc; verify/fail/request resubmission (simulated), audit"
  },
  {
    "id": "A15",
    "name": "Payment Management",
    "path": "/admin/payments",
    "group": "Payments & finance",
    "priority": "P0",
    "description": "Payment list/status, amount/reference detail and linked booking/verification"
  },
  {
    "id": "A16",
    "name": "Payment Verification Management",
    "path": "/admin/payment-verification",
    "group": "Payments & finance",
    "priority": "P0",
    "description": "Pending/rejected/history tabs; proof preview, reference/amount compare, approve/reject with reason/request info; receipt/timeline"
  },
  {
    "id": "A17",
    "name": "Invoice Management",
    "path": "/admin/invoices",
    "group": "Payments & finance",
    "priority": "P0",
    "description": "Generated invoice list/detail/print/PDF; one per approved booking"
  },
  {
    "id": "A18",
    "name": "Transaction Management",
    "path": "/admin/transactions",
    "group": "Payments & finance",
    "priority": "P0",
    "description": "Linked approved/rejected/pending/refund example history with reference/date filters and details; distinguish ledger"
  },
  {
    "id": "A19",
    "name": "Advertisement Management",
    "path": "/admin/advertisements",
    "group": "Marketing",
    "priority": "P1",
    "description": "Banner/video sample/popup, placement, priority, dates, preview, edit/activate; sample impressions/interactions"
  },
  {
    "id": "A20",
    "name": "Offer Management",
    "path": "/admin/offers",
    "group": "Marketing",
    "priority": "P1",
    "description": "Offers list/editor; applicable rooms/customers, image, eligible dates, amount, status; shown on public site"
  },
  {
    "id": "A21",
    "name": "Promotion Management",
    "path": "/admin/promotions",
    "group": "Marketing",
    "priority": "P1",
    "description": "Campaign list/detail, timing/eligibility and sample performance, edit/activate"
  },
  {
    "id": "A22",
    "name": "Discount Management",
    "path": "/admin/discounts",
    "group": "Marketing",
    "priority": "P1",
    "description": "Fixed/percent, room/time/customer/season eligibility/minimum/limits; edit, validate simple quote"
  },
  {
    "id": "A23",
    "name": "Promotional Code Management",
    "path": "/admin/promo-codes",
    "group": "Marketing",
    "priority": "P1",
    "description": "Code/coupon list, create/edit, status/usage/validity, validate against mock booking"
  },
  {
    "id": "A24",
    "name": "Customer Loyalty Management",
    "path": "/admin/loyalty",
    "group": "Engagement",
    "priority": "P1",
    "description": "Members/tiers/balances/ledger tabs, earning/redeem/expiry/bonus sample configs; adjust with reason"
  },
  {
    "id": "A25",
    "name": "Rewards Management",
    "path": "/admin/rewards",
    "group": "Engagement",
    "priority": "P1",
    "description": "Reward catalogue, points cost, eligible tier/date/status; edit and show redemption"
  },
  {
    "id": "A26",
    "name": "Referral Programme Management",
    "path": "/admin/referrals",
    "group": "Engagement",
    "priority": "P1",
    "description": "Referral list/history, statuses, code/link, campaign/rules/rewards/limits, sample approval"
  },
  {
    "id": "A27",
    "name": "Income Management",
    "path": "/admin/income",
    "group": "Payments & finance",
    "priority": "P1",
    "description": "Booking/add-on/charge/other income by period; linked approval revenue + other demo entries; filter/add"
  },
  {
    "id": "A28",
    "name": "Expense Management",
    "path": "/admin/expenses",
    "group": "Payments & finance",
    "priority": "P1",
    "description": "Expense category, amount/date, vendor/sample receipt; create/edit/categorize and filter"
  },
  {
    "id": "A29",
    "name": "Financial Management",
    "path": "/admin/finance",
    "group": "Payments & finance",
    "priority": "P1",
    "description": "Revenue, expense, profit/cash flow, pending/outstanding, refunds, room breakdown and date filters"
  },
  {
    "id": "A30",
    "name": "Reports and Analytics",
    "path": "/admin/reports",
    "group": "Overview",
    "priority": "P1",
    "description": "Report picker booking/revenue/occupancy/customers/marketing, interactive charts/date/room filters, download sample CSV"
  },
  {
    "id": "A31",
    "name": "Notification Management",
    "path": "/admin/notifications",
    "group": "Communications",
    "priority": "P1",
    "description": "Notifications feed/read state, type/date filters, template preview, mock log"
  },
  {
    "id": "A32",
    "name": "Email Template Management",
    "path": "/admin/email-templates",
    "group": "Communications",
    "priority": "P1",
    "description": "Template list/edit/variables/preview, enabled switch, simulated outbox only"
  },
  {
    "id": "A33",
    "name": "Website Content Management",
    "path": "/admin/website-content",
    "group": "Website",
    "priority": "P1",
    "description": "Home/About/FAQ/legal/contact sections, edit/preview/publish locally; NOT movie content"
  },
  {
    "id": "A34",
    "name": "Media Management",
    "path": "/admin/media",
    "group": "Website",
    "priority": "P1",
    "description": "Fictional media library with gallery, category/filter/add sample/replace/delete unreferenced; preview"
  },
  {
    "id": "A35",
    "name": "Administrative User Management",
    "path": "/admin/users",
    "group": "Governance",
    "priority": "P1",
    "description": "User list/detail/create/edit demo role/status; no real authentication"
  },
  {
    "id": "A36",
    "name": "Role and Permission Management",
    "path": "/admin/roles",
    "group": "Governance",
    "priority": "P1",
    "description": "Roles list, module/action permission matrix; edit toggles and preview scope"
  },
  {
    "id": "A37",
    "name": "System Settings",
    "path": "/admin/settings",
    "group": "Governance",
    "priority": "P1",
    "description": "General/demo company, theme, hours/defaults, fictional bank, template/notification prefs; save and reset with confirmation"
  },
  {
    "id": "A38",
    "name": "Audit Log Management",
    "path": "/admin/audit-logs",
    "group": "Governance",
    "priority": "P1",
    "description": "Append-only actor/action/entity/timestamp/outcome; search/filter/detail; no sensitive values"
  },
  {
    "id": "A39",
    "name": "Help and Support Management",
    "path": "/admin/support",
    "group": "Governance",
    "priority": "P1",
    "description": "Ticket list/detail/status, sample replies and FAQ/help management; customer support linked"
  }
];
