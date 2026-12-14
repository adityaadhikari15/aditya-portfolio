// One box at the edge of a project's flow diagram.
export type FlowNode = {
  name: string;
  detail?: string;
  // A brand logo from Simple Icons (cdn.simpleicons.org/<logo>), or else
  // a PrimeIcons name such as "calendar".
  logo?: string;
  icon?: string;
};

// The animated diagram on a project's page: who uses it or what feeds it
// on the left, what I built and the tech behind each part in the middle,
// and the services I integrated on the right.
export type Flow = {
  // What I did, shown above the diagram.
  text: string;
  core: string;
  // My role, under the product's name.
  role: string;
  built: { name: string; techs: string[] }[];
  left: { label: string; nodes: FlowNode[] };
  right: { label: string; nodes: FlowNode[] };
};

export type Project = {
  // Address of the project's own page: /projects/<slug>
  slug: string;
  flow?: Flow;
  // Only set for a site visitors can safely be sent to.
  link?: string;
  // Show `link` itself, live, in place of the image.
  livePreview?: boolean;
  // My part in it, the pieces of the product, and the stack behind it.
  role?: string;
  myPart?: string[];
  parts?: { name: string; what: string; techs: string[] }[];
  stack?: { group: string; items: string[] }[];
  company: string;
  image: string;
  name: string;
  description: string;
  techs: string[];
  // Shown large, above the other projects.
  featured?: boolean;
  // Logos are fitted inside the card, screenshots fill it.
  logo?: boolean;
  // More screens of a featured project, shown as thumbnails.
  gallery?: { src: string; label: string }[];
};

export const Projects: Project[] = [
  {
    slug: "yult",
    flow: {
      text: "I'm the sole developer on Yult. I built every app, the NestJS API behind them, and the integrations with AI, payments, messaging and hosting.",
      core: "Yult",
      role: "Sole developer: I built all of it",
      built: [
        { name: "Hotel and POS app", techs: ["Angular", "PrimeNG", "RxJS"] },
        { name: "Backend API", techs: ["NestJS", "MongoDB", "Vitest"] },
        { name: "AI assistant", techs: ["Gemini"] },
        { name: "Booking engine", techs: ["Next.js", "React", "PrimeReact"] },
        { name: "Admin panel", techs: ["Angular", "PrimeNG", "CoreUI"] },
        { name: "Website", techs: ["Next.js", "React", "Sass"] },
      ],
      left: {
        label: "Who uses it",
        nodes: [
          { name: "Front desk", detail: "Property management", icon: "calendar" },
          { name: "Restaurant", detail: "Point of sale", icon: "shopping-cart" },
          { name: "Guests", detail: "Booking engine", icon: "user" },
          { name: "Platform admin", detail: "Admin panel", icon: "shield" },
          { name: "Visitors", detail: "Website", icon: "globe" },
        ],
      },
      right: {
        label: "Services I integrated",
        nodes: [
          { name: "Gemini", detail: "AI assistant", logo: "googlegemini" },
          { name: "Razorpay", detail: "Payment gateway", logo: "razorpay" },
          { name: "Stripe", detail: "Payment gateway", logo: "stripe" },
          { name: "WhatsApp", detail: "Messaging", logo: "whatsapp" },
          { name: "MongoDB", detail: "Database", logo: "mongodb" },
          { name: "Cloudflare", detail: "Hosting", logo: "cloudflare" },
          { name: "Oracle Cloud", detail: "Cloud servers", icon: "cloud" },
        ],
      },
    },
    role: "Sole Developer",
    myPart: [
      "Build every app and the API behind them",
      "Design the product flows for front desk, restaurant, guests and admin",
      "Built the AI assistant, with a confirm step before anything is saved",
      "Use Claude Code throughout to build faster",
    ],
    parts: [
      {
        name: "Property management and POS",
        what: "What hotel staff use each day: reservation calendar, rooms and dorm beds, rates, guests, housekeeping, restaurant orders, payments, expenses and reports.",
        techs: ["Angular 15", "TypeScript", "PrimeNG", "RxJS"],
      },
      {
        name: "API and background jobs",
        what: "One backend for every app: bookings, inventory, billing, payouts, KYC, email, OTP and WhatsApp messages.",
        techs: ["NestJS", "MongoDB", "Vitest"],
      },
      {
        name: "AI assistant",
        what: "Turns typed, spoken or photographed input into bookings, orders and expenses. The user checks and confirms before it is saved.",
        techs: ["Gemini on Vertex AI"],
      },
      {
        name: "Booking engine",
        what: "A booking page for each property, where guests see rooms and rates and book direct. Razorpay and Stripe checkout is built; online payment is not switched on yet.",
        techs: ["Next.js", "React", "PrimeReact", "Cloudflare"],
      },
      {
        name: "Admin panel",
        what: "Onboarding, KYC review, subscriptions and billing for the platform operator.",
        techs: ["Angular 15", "PrimeNG", "CoreUI"],
      },
      {
        name: "Agent portal",
        what: "For agents who sell rooms on commission. Built, not switched on yet.",
        techs: ["Next.js", "React", "TanStack Query", "Zod"],
      },
      {
        name: "Website",
        what: "Product, pricing, blog, help and signup pages with a lead form.",
        techs: ["Next.js", "React", "Sass", "Cloudflare"],
      },
    ],
    stack: [
      {
        group: "Frontend",
        items: [
          "Angular 15",
          "Next.js",
          "React",
          "TypeScript",
          "PrimeNG",
          "Sass",
        ],
      },
      { group: "Backend", items: ["NestJS", "Node.js", "MongoDB", "Vitest"] },
      { group: "AI", items: ["Gemini on Vertex AI"] },
      {
        group: "Payments and messaging",
        items: ["Razorpay", "Stripe", "WhatsApp"],
      },
      { group: "Cloud", items: ["Cloudflare", "Oracle Cloud", "AWS S3 SDK"] },
    ],
    company: "Yult",
    image: "/assets/images/yult/calendar.png",
    gallery: [
      {
        src: "/assets/images/yult/calendar.png",
        label: "Reservation calendar",
      },
      { src: "/assets/images/yult/dashboard.png", label: "Dashboard" },
      { src: "/assets/images/yult/reports.png", label: "Reports" },
      { src: "/assets/images/yult/charts.png", label: "Revenue charts" },
      {
        src: "/assets/images/yult/booking.png",
        label: "Booking details on the calendar",
      },
      {
        src: "/assets/images/yult/reservation.png",
        label: "Reservation and payment",
      },
      { src: "/assets/images/yult/housekeeping.png", label: "Housekeeping" },
      {
        src: "/assets/images/yult/booking-page.png",
        label: "Booking page settings",
      },
    ],
    featured: true,
    name: "Yult: cloud software to run hotels and restaurants",
    description: `Hotel and restaurant software, now in pre-launch: a property management system with point of sale, a direct booking engine, admin and agent portals and a marketing website. Built the NestJS backend and an AI assistant that turns typed, spoken or photographed input into bookings, orders and expenses, saved only after the user confirms. Sole developer, working with Claude Code. Screenshots show test data.`,
    techs: [
      "Angular",
      "Next.js",
      "NestJS",
      "MongoDB",
      "Gemini",
      "Razorpay",
      "Stripe",
    ],
  },
  {
    slug: "yult-booking-engine",
    company: "Yult",
    image: "/assets/images/yult-booking/property.jpg",
    featured: true,
    gallery: [
      {
        src: "/assets/images/yult-booking/property.jpg",
        label: "Property page",
      },
      {
        src: "/assets/images/yult-booking/rooms.jpg",
        label: "Rooms and rates",
      },
      {
        src: "/assets/images/yult-booking/summary.jpg",
        label: "Booking summary",
      },
      {
        src: "/assets/images/yult-booking/room-details.jpg",
        label: "Room details",
      },
      { src: "/assets/images/yult-booking/photos.jpg", label: "Photo viewer" },
    ],
    role: "Sole Developer",
    myPart: [
      "Built the booking engine guests use: property page, photos, rooms, rates and booking summary",
      "Added booking over WhatsApp, where the guest confirms with the property",
      "Built Razorpay and Stripe checkout; online payment is not switched on yet",
      "Used Claude Code to build it",
    ],
    stack: [
      {
        group: "Frontend",
        items: ["Next.js 13", "React 18", "TypeScript", "PrimeReact"],
      },
      {
        group: "Payments and messaging",
        items: ["Razorpay", "Stripe", "WhatsApp"],
      },
      { group: "Cloud", items: ["Cloudflare"] },
    ],
    name: "Yult Booking Engine: direct hotel bookings",
    description: `A booking page for each property. Guests browse photos, rooms and rates, see the total with taxes and book directly with the hotel over WhatsApp, with no booking-site commission. Screenshots show test data.`,
    techs: [
      "Next.js",
      "React",
      "TypeScript",
      "Razorpay",
      "Stripe",
      "Cloudflare",
    ],
  },
  {
    slug: "jarvis-analytics",
    flow: {
      text: "I designed and built Jarvis on my own: the web app, the API, the data pipeline from upload to dashboard, and the AI chat and briefings, with guardrails and personal-data redaction.",
      core: "Jarvis",
      role: "Sole developer: I designed and built it",
      built: [
        {
          name: "Web app",
          techs: ["React", "TypeScript", "Tailwind", "Recharts"],
        },
        { name: "API", techs: ["Node.js", "Express"] },
        { name: "Data model", techs: ["PostgreSQL", "Prisma"] },
        { name: "Background jobs", techs: ["BullMQ", "Redis"] },
        {
          name: "Data pipeline",
          techs: ["Cloud Functions", "Pub/Sub", "BigQuery"],
        },
        { name: "AI chat and briefings", techs: ["Gemini", "Claude API"] },
      ],
      left: {
        label: "Data in",
        nodes: [
          { name: "Shopify", detail: "Store connection", logo: "shopify" },
          {
            name: "Sales files",
            detail: "CSV and Excel uploads",
            icon: "file-excel",
          },
          {
            name: "Ad data files",
            detail: "CSV and Excel uploads",
            icon: "chart-line",
          },
          { name: "Team", detail: "Google login and invites", icon: "users" },
        ],
      },
      right: {
        label: "Services I integrated",
        nodes: [
          {
            name: "BigQuery",
            detail: "Data warehouse",
            logo: "googlebigquery",
          },
          {
            name: "Google Cloud",
            detail: "File processing",
            logo: "googlecloud",
          },
          {
            name: "Gemini",
            detail: "AI chat and briefings",
            logo: "googlegemini",
          },
          {
            name: "Claude API",
            detail: "AI chat and briefings",
            logo: "anthropic",
          },
          { name: "Supabase", detail: "Database", logo: "supabase" },
          { name: "Redis", detail: "Job queue", logo: "redis" },
          { name: "Resend", detail: "Email", logo: "resend" },
        ],
      },
    },
    role: "Sole Developer",
    myPart: [
      "Designed and built the product: web app, API, data pipeline and AI chat",
      "Modelled the data and wrote the upload and processing steps",
      "Added the safety layer around the AI chat",
      "Automated the upload-to-dashboard flow and the daily and weekly briefings",
      "Wrote generators for test data, so the app can be tried without real customer data",
    ],
    parts: [
      {
        name: "Web app",
        what: "Dashboards for daily P&L, ad spend, products, cohort lifetime value and business goals, with downloadable reports.",
        techs: ["React 19", "TypeScript", "Tailwind", "Recharts"],
      },
      {
        name: "API and jobs",
        what: "Accounts, team invites, Google login, the Shopify connection and background processing.",
        techs: [
          "Node.js",
          "Express",
          "Prisma",
          "PostgreSQL",
          "BullMQ",
          "Redis",
        ],
      },
      {
        name: "Data pipeline",
        what: "CSV and Excel files are validated, checked for duplicates and loaded into the warehouse.",
        techs: ["Cloud Functions", "Pub/Sub", "Cloud Storage", "BigQuery"],
      },
      {
        name: "AI chat and briefings",
        what: "Answers questions about store data and writes daily and weekly briefings, with guardrails, personal-data redaction and usage limits.",
        techs: ["Gemini on Vertex AI", "Claude API"],
      },
    ],
    stack: [
      {
        group: "Frontend",
        items: [
          "React 19",
          "TypeScript",
          "Vite",
          "Tailwind",
          "React Router",
          "Recharts",
        ],
      },
      {
        group: "Backend",
        items: ["Node.js", "Express", "Prisma", "BullMQ", "Redis"],
      },
      { group: "Data", items: ["PostgreSQL (Supabase)", "Google BigQuery"] },
      { group: "AI", items: ["Gemini on Vertex AI", "Claude API"] },
      {
        group: "Cloud and services",
        items: [
          "Cloud Functions",
          "Pub/Sub",
          "Cloud Storage",
          "Vercel",
          "Resend",
          "Firecrawl",
          "Shopify",
        ],
      },
    ],
    company: "7Checkras",
    image: "/assets/images/jarvis/ad-spend.png",
    gallery: [
      { src: "/assets/images/jarvis/ad-spend.png", label: "Daily ad spend" },
      { src: "/assets/images/jarvis/overview.png", label: "Finance overview" },
      { src: "/assets/images/jarvis/ads.png", label: "Ads" },
      { src: "/assets/images/jarvis/daily-pnl.png", label: "Daily P&L" },
      { src: "/assets/images/jarvis/reports.png", label: "Reports" },
    ],
    featured: true,
    name: "Jarvis Analytics: profit tracking for e-commerce brands",
    description: `Analytics app for online store owners and marketing teams. Connects Shopify and ingests sales and ad data from CSV/Excel uploads through a BigQuery pipeline, then shows daily P&L, cohort lifetime value, goal planning, daily and weekly briefings and an AI chat with PII redaction and prompt-injection defences. Screenshots show demo data.`,
    techs: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "BigQuery",
      "Gemini",
      "Claude",
    ],
  },
  {
    slug: "yult-website",
    role: "Sole Developer",
    myPart: ["Built the public website for the Yult hotel platform"],
    link: "https://yult.online",
    stack: [{ group: "Frontend", items: ["Next.js", "React", "TypeScript"] }],
    company: "Yult",
    image: "/assets/images/yult-website.jpg",
    name: "Yult website",
    description: `Public website for Yult, cloud hotel software covering PMS, channel manager, point of sale and booking engine.`,
    techs: ["Next.js", "React", "TypeScript"],
  },
  {
    slug: "7checkras-website",
    role: "Developer",
    myPart: [
      "Built the pages, layout and responsive design",
      "Added the strategy-session request flow that hands over to Calendly",
      "Added structured data for search engines",
    ],
    link: "https://www.7checkras.com",
    livePreview: true,
    stack: [
      {
        group: "Frontend",
        items: ["React 19", "TypeScript", "Vite", "Tailwind", "React Router"],
      },
      { group: "Cloud and services", items: ["Vercel", "Calendly"] },
    ],
    company: "7Checkras",
    image: "/assets/images/7checkras.jpg",
    logo: true,
    name: "7Checkras agency website",
    description: `Marketing website for 7Checkras, a performance marketing agency for direct-to-consumer brands.`,
    techs: ["React", "TypeScript", "Vite", "Tailwind"],
  },
  {
    slug: "property-management-system",
    role: "Frontend Engineer",
    myPart: [
      "Architected the frontend with Angular 10, Material UI, SCSS and Angular SSR",
      "Built a custom calendar for check-in and checkout",
    ],
    company: "Teebeds Technologies",
    image: "/assets/images/pms.png",
    name: "Property Management System",
    description: `Designed a Hospitality Management software streamlining hotel operations. Created a unified login system allowing front desk managers to easily adjust live rates and availability on various OTAs. Achieved a 20% increase in reservations. Integrated Google Hotel Center for free listings, reducing OTA commissions by 25% for hotels.`,
    techs: ["Angular", "PrimeNg", "Stripe"],
  },
  {
    slug: "harman-kardon-crm",
    role: "Junior Angular Developer",
    myPart: ["Built the CRM individually, including an analytics dashboard"],
    company: "Ideationz",
    image: "/assets/images/harman-kardon.png",
    logo: true,
    name: "CRM for Harmon-Kardonn(Samsung)",
    description: `Built a CRM platform for Harman Kardon's Indian service centers managing 100k+ JBL complaints. Utilized Angular and Material UI, cut service time by 30%, and boosted satisfaction. Introduced analytics dashboard, reducing complaints 20% post-purchase via quality enhancements.`,
    techs: ["Angular 15+", "Material UI", "Redux"],
  },
  {
    slug: "invoice-autopilot",
    role: "Lead Angular Developer (freelance)",
    myPart: [
      "Led the team and mentored within engineering",
      "Designed and built the admin panel used to monitor and manage the bots",
    ],
    company: "SmartDocs",
    image: "/assets/images/smart-docs-login.png",
    name: "Auto-pilot BOT for downloading invoices from different platforms",
    description: `Engineered an invoice automation system for Pennsylvania Turnpike Commission. Led a team, created Auto-pilot bots to fetch invoices from vendors, boosting efficiency and reducing paperwork through customized asset-vendor bots.`,
    techs: ["Angular 15+", "Bootstrap", "Scss"],
  },
  {
    slug: "ecommify",
    role: "Angular Developer (freelance)",
    myPart: [
      "Built a scalable and maintainable frontend",
      "Made highly customisable tables",
      "Created the admin and manager panels",
      "Added sign-in and permissions based on user roles",
    ],
    company: "eCommify",
    image: "/assets/images/ecommify/integrations.jpg",
    gallery: [
      {
        src: "/assets/images/ecommify/integrations.jpg",
        label: "Integration status",
      },
      { src: "/assets/images/ecommify/orders.jpg", label: "Orders" },
      {
        src: "/assets/images/ecommify/order-mapping.jpg",
        label: "Order export mapping",
      },
      {
        src: "/assets/images/ecommify/shipment-mapping.jpg",
        label: "Shipment mapping",
      },
      {
        src: "/assets/images/ecommify/shipping-methods.jpg",
        label: "Shipping method mapping",
      },
      { src: "/assets/images/ecommify/sign-in.jpg", label: "Sign in" },
    ],
    name: "eCommify: channel automation and product data for eCommerce",
    description: `A SaaS product that syncs eCommerce product data to connected sales channels such as Shopify, WooCommerce and Harvey Norman.`,
    techs: ["Angular", "Material", "Bootstrap", "Scss"],
  },
  {
    slug: "bank-asset-auction",
    role: "Senior Angular Developer (freelance)",
    myPart: [
      "Restructured legacy code with interceptors and route guards for role-based access",
      "Revamped the auction interface and prepared it for production",
    ],
    parts: [
      {
        name: "Seller dashboard",
        what: "Auctions held, sale prices, outcomes and sales by month and city.",
        techs: ["Angular"],
      },
      {
        name: "Properties",
        what: "Property listings with search filters, detail tabs, documents and a public auction page.",
        techs: ["Angular"],
      },
      {
        name: "Bidder approval",
        what: "Buyer requests with documents, approved or rejected by the seller.",
        techs: ["Angular"],
      },
      {
        name: "Statutory steps",
        what: "Tracks sale notices and steps that are overdue or due soon.",
        techs: ["Angular"],
      },
      {
        name: "Sign-in and languages",
        what: "Sign-in with English, Hindi and Marathi options.",
        techs: ["Angular"],
      },
    ],
    company: "BidBetty",
    image: "/assets/images/bidbetty/dashboard.jpg",
    gallery: [
      { src: "/assets/images/bidbetty/dashboard.jpg", label: "Dashboard" },
      {
        src: "/assets/images/bidbetty/properties.jpg",
        label: "All properties",
      },
      {
        src: "/assets/images/bidbetty/property.jpg",
        label: "Property details",
      },
      { src: "/assets/images/bidbetty/bidders.jpg", label: "Bidder requests" },
      {
        src: "/assets/images/bidbetty/compliance.jpg",
        label: "Statutory steps",
      },
      { src: "/assets/images/bidbetty/login.jpg", label: "Sign in" },
    ],
    name: "Assets auction system for banks",
    description: `Build a web app facilitating debt-bound property auctions. Designed auction room, property, and buyer registration processes from the ground up, enabling live auctions for banks with authorized buyers. Screenshots show demo data.`,
    techs: ["Angular 15+", "Bootstrap", "Scss"],
  },
  {
    slug: "payments-dashboard",
    role: "Senior Angular Developer",
    myPart: [
      "Built the platform with Angular and Nx, integrating Tipalti and Stripe",
      "Built the dashboard to manage, receive and split earnings",
    ],
    parts: [
      {
        name: "Dashboard and wallet",
        what: "Balance available for transfer, active payouts, and money sent and received over time.",
        techs: ["Angular"],
      },
      {
        name: "Income splits",
        what: "Step-by-step setup: income source, funding source, collaborators, percentages and expense recoupment.",
        techs: ["Angular"],
      },
      {
        name: "Payment cycles",
        what: "Status tracking from awaiting funds to completed, with fees and amounts for each recipient.",
        techs: ["Angular"],
      },
      {
        name: "Virtual accounts and banks",
        what: "Account details for receiving payments straight into a split, and adding bank accounts.",
        techs: ["Angular", "Stripe"],
      },
    ],
    company: "Mozaic Payments",
    image: "/assets/images/mozaic/home.jpg",
    gallery: [
      { src: "/assets/images/mozaic/home.jpg", label: "Dashboard" },
      { src: "/assets/images/mozaic/summary.jpg", label: "Split summary" },
      {
        src: "/assets/images/mozaic/payment-cycle.jpg",
        label: "Payment cycle",
      },
      {
        src: "/assets/images/mozaic/virtual-account.jpg",
        label: "Virtual account",
      },
      { src: "/assets/images/mozaic/banks.jpg", label: "Banks and cards" },
    ],
    name: "Payments dashboard for payment facilitators",
    description: `A web app for receiving earnings and splitting them between collaborators: wallet and payouts, income splits, payment cycles and bank accounts. Screenshots show test data.`,
    techs: ["Angular 18", "Material", "Scss", "Tailwind"],
  },
];
