/**
 * Products shown under the "Products" menu.
 *
 * HOW TO EDIT
 * - Add, remove or reorder items in the `items` arrays below.
 * - Images: put the file in `public/images/products/` and set
 *   `image: "/images/products/your-file.png"`. Leave `image` out to show the
 *   built-in placeholder (an icon on a gradient). Landscape images around
 *   1600×900 (16:9) look best.
 * - `icon` must be one of the names in ICONS in src/pages/products.tsx.
 */

export type ProductIcon =
  | "sales"
  | "inventory"
  | "purchasing"
  | "accounting"
  | "hr"
  | "manufacturing"
  | "attendance"
  | "field"
  | "selfservice"
  | "warehouse"
  | "customer"
  | "delivery";

export type Product = {
  name: string;
  /** One short line under the name. */
  tagline: string;
  /** A paragraph explaining what it does. */
  description: string;
  /** Key features, shown as a checklist. */
  features: string[];
  /** Who it is for. */
  bestFor: string;
  icon: ProductIcon;
  image?: string;
};

export type ProductCategory = {
  slug: "systems" | "mobile";
  navLabel: string;
  navDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  items: Product[];
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "systems",
    navLabel: "Systems",
    navDescription: "ERP modules for sales, inventory, accounting, HR and more.",
    eyebrow: "Products · Systems",
    title: "Business systems that run your operations",
    intro:
      "Every module is tailored to how your company works and connected to the rest of your business — one system, one source of truth.",
    items: [
      {
        name: "Sales & CRM",
        tagline: "From first contact to paid invoice.",
        description:
          "Track leads and opportunities, send quotations, confirm orders and follow every customer in one place. Your pipeline, pricing and sales team performance — always up to date.",
        features: [
          "Leads, pipeline and follow-ups",
          "Quotations and sales orders",
          "Price lists, discounts and approvals",
          "Sales dashboards and targets",
        ],
        bestFor: "Sales teams, distributors and B2B companies",
        icon: "sales",
        image: "/images/products/crm.jpg",
      },
      {
        name: "Inventory & Warehouse",
        tagline: "Know what you have, and where it is.",
        description:
          "Real-time stock across warehouses and locations. Requests are checked against stock and routed automatically — to delivery, an internal transfer, or a purchase request.",
        features: [
          "Multi-warehouse stock levels",
          "Transfers, receipts and deliveries",
          "Automated stock request workflows",
          "Barcode scanning and stock counts",
        ],
        bestFor: "Distribution, retail and manufacturing companies",
        icon: "inventory",
        image: "/images/products/inventory.jpg",
      },
      {
        name: "Purchasing",
        tagline: "Buy the right things, at the right time.",
        description:
          "Purchase requests, approvals, vendor quotations and purchase orders in one flow, with reordering rules that keep stock healthy without over-buying.",
        features: [
          "Purchase requests and approval chains",
          "Vendor quotations and comparisons",
          "Automatic reordering rules",
          "Vendor bills matched to orders",
        ],
        bestFor: "Procurement teams and operations managers",
        icon: "purchasing",
        image: "/images/products/purchase.jpg",
      },
      {
        name: "Accounting & E-Invoicing",
        tagline: "Finance that closes itself.",
        description:
          "Invoices, payments, bank reconciliation and financial reports, connected to sales, purchasing and inventory. Includes e-invoicing integration with the tax authority.",
        features: [
          "Invoicing, payments and reconciliation",
          "Tax authority e-invoicing integration",
          "Multi-currency and cost centers",
          "Financial statements and reports",
        ],
        bestFor: "Finance teams and accountants",
        icon: "accounting",
        image: "/images/products/accounting.jpg",
      },
      {
        name: "HR & Payroll",
        tagline: "Your people, organized.",
        description:
          "Employee records, contracts, attendance, leave and payroll in one system — connected to the mobile attendance app so hours flow straight into payroll.",
        features: [
          "Employee records and contracts",
          "Attendance and leave management",
          "Payroll rules and payslips",
          "Connected to mobile check-in",
        ],
        bestFor: "HR teams and growing companies",
        icon: "hr",
        image: "/images/products/hr.jpg",
      },
      {
        name: "Manufacturing",
        tagline: "Plan, produce and track every batch.",
        description:
          "Bills of materials, work orders and production planning linked to inventory and purchasing, so materials are ready when production needs them.",
        features: [
          "Bills of materials and routings",
          "Work orders and production planning",
          "Material consumption tracking",
          "Production cost analysis",
        ],
        bestFor: "Factories and production workshops",
        icon: "manufacturing",
        image: "/images/products/manufacturing.jpg",
      },
    ],
  },
  {
    slug: "mobile",
    navLabel: "Mobile Applications",
    navDescription: "iOS & Android apps connected live to your business systems.",
    eyebrow: "Products · Mobile Applications",
    title: "Mobile apps connected to your business",
    intro:
      "iOS and Android apps for your employees, field teams and customers — working with the same live data as your office.",
    items: [
      {
        name: "Attendance & GPS Check-In",
        tagline: "Check in from the phone, only from approved places.",
        description:
          "Employees check in and out from their phones using GPS geolocation. Check-in is only allowed from approved locations, and attendance flows straight into HR and payroll.",
        features: [
          "GPS check-in and check-out",
          "Approved locations (geofencing)",
          "Shifts, late arrivals and overtime",
          "Synced with HR and payroll",
        ],
        bestFor: "Companies with multiple sites or field staff",
        icon: "attendance",
      },
      {
        name: "Field Sales",
        tagline: "Your sales team's office, on the road.",
        description:
          "Sales reps see customers, prices and stock, take orders on the spot and log visits — even with weak signal. Orders land in the system instantly.",
        features: [
          "Customer list and visit planning",
          "Orders with live prices and stock",
          "Works offline, syncs when online",
          "Visit reports with location",
        ],
        bestFor: "Distribution and FMCG sales teams",
        icon: "field",
      },
      {
        name: "Employee Self-Service",
        tagline: "HR in every employee's pocket.",
        description:
          "Employees request leave, view payslips, submit expenses and get approvals from their phones — managers approve with one tap.",
        features: [
          "Leave and permission requests",
          "Payslips and balances",
          "Expense claims with photos",
          "One-tap manager approvals",
        ],
        bestFor: "Companies of any size",
        icon: "selfservice",
      },
      {
        name: "Warehouse & Inventory",
        tagline: "Scan, count and move stock from the floor.",
        description:
          "Warehouse staff receive, pick, transfer and count stock with the phone camera or a scanner, so stock in the system always matches the shelves.",
        features: [
          "Barcode and QR scanning",
          "Receiving, picking and transfers",
          "Stock counts and adjustments",
          "Real-time stock updates",
        ],
        bestFor: "Warehouses and retail stores",
        icon: "warehouse",
      },
      {
        name: "Delivery & Drivers",
        tagline: "Every delivery, tracked to the door.",
        description:
          "Drivers get their routes and orders, capture proof of delivery and collect payments, while the office tracks every delivery live.",
        features: [
          "Daily routes and delivery lists",
          "Proof of delivery (photo and signature)",
          "Cash collection tracking",
          "Live delivery status",
        ],
        bestFor: "Companies with their own delivery fleet",
        icon: "delivery",
      },
      {
        name: "Customer App",
        tagline: "Your brand, on your customers' phones.",
        description:
          "A branded app where customers place orders, track deliveries, view invoices and contact you — connected directly to your system.",
        features: [
          "Ordering and re-ordering",
          "Order and delivery tracking",
          "Invoices and statements",
          "Notifications and offers",
        ],
        bestFor: "B2B and B2C companies with repeat customers",
        icon: "customer",
      },
    ],
  },
];

export function getCategory(slug: string) {
  return PRODUCT_CATEGORIES.find((c) => c.slug === slug);
}
