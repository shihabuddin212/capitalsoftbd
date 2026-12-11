export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Engineering" | "AI & Cloud" | "Enterprise" | "Engagement";
  accent: "blue" | "orange";
  iconName:
    | "Code2"
    | "Smartphone"
    | "BrainCircuit"
    | "CloudCog"
    | "Building2"
    | "ShieldCheck"
    | "Users"
    | "Layers";
  summary: string;
  heroPitch: string;
  deliverables: string[];
  technologies: string[];
  outcomes: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
}

export interface EngagementModel {
  id: string;
  title: string;
  subtitle: string;
  bestFor: string;
  highlights: string[];
  timeline: string;
  accent: "blue" | "orange";
}

export interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  solutions: string[];
  impactMetric: string;
  iconName:
    | "Landmark"
    | "HeartPulse"
    | "ShoppingBag"
    | "Truck"
    | "GraduationCap"
    | "Cpu"
    | "ShieldCheck"
    | "Globe2"
    | "Building2"
    | "Code2"
    | "Users";
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  clientRegion: string;
  industry: string;
  duration: string;
  summary: string;
  challenge: string;
  solution: string;
  results: { metric: string; label: string }[];
  stack: string[];
  accent: "blue" | "orange";
}

export interface TechCategory {
  id: string;
  name: string;
  description: string;
  items: { name: string; role: string; tier: "Core" | "Enterprise" | "AI-Ready" }[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  region: string;
  rating: number;
  projectType: string;
}

export interface InsightPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  author: string;
  authorRole: string;
  content: string[];
}

export const IMPACT_METRICS = [
  { value: "250+", label: "Digital Products Shipped", sub: "Web, Mobile & Enterprise Platforms" },
  { value: "98%", label: "Client Retention Rate", sub: "Long-term Engineering Partnerships" },
  { value: "80+", label: "Engineers & Architects", sub: "Full-Stack, AI, Cloud & QA Pods" },
  { value: "14+", label: "Global Markets Served", sub: "Bangladesh, North America, EU & MENA" },
];

export const TRUST_BADGES = [
  { title: "ISO-Aligned Quality", detail: "Structured SDLC & Peer Code Reviews" },
  { title: "OWASP Security First", detail: "Zero-Trust API & Automated Vulnerability Gates" },
  { title: "99.98% Cloud Uptime", detail: "High-Availability Node.js & Container Orchestration" },
  { title: "AI-Accelerated Delivery", detail: "Rapid Prototyping Without Compromising Stability" },
];

export const ECOSYSTEM_PARTNERS = [
  "FinPulse Global",
  "MedCore Health",
  "CartWave Commerce",
  "PortLink Logistics",
  "EduSphere Cloud",
  "ApexGrid Energy",
  "NordicPay Labs",
  "DhakaTrade Nexus",
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "custom-software-engineering",
    title: "Custom Software Engineering",
    shortTitle: "Custom Software",
    category: "Engineering",
    accent: "blue",
    iconName: "Code2",
    summary:
      "Tailored enterprise platforms, SaaS architectures, and high-throughput Node.js backends engineered for scale, security, and maintainability.",
    heroPitch:
      "We architect mission-critical software systems from the ground up—combining modular Node.js & TypeScript services, clean domain design, and resilient cloud databases.",
    deliverables: [
      "System architecture blueprint & API contract specifications",
      "Modular full-stack web application with role-based access control",
      "Automated unit, integration, and end-to-end test suites",
      "CI/CD deployment pipelines and technical handover documentation",
    ],
    technologies: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker"],
    outcomes: [
      { label: "Release Velocity", value: "2.5x Faster" },
      { label: "API Availability", value: "99.98% SLA" },
      { label: "Code Coverage", value: "85%+ Automated" },
    ],
    faqs: [
      {
        q: "How does Capital Soft BD structure custom software engagements?",
        a: "We start with a focused Discovery & Architecture Sprint to lock scope, data models, and milestone deliverables before launching agile two-week engineering sprints.",
      },
      {
        q: "Do we retain 100% intellectual property and source code ownership?",
        a: "Yes. Every repository, infrastructure script, design asset, and deployment artifact created for your project belongs exclusively to your organization.",
      },
    ],
  },
  {
    slug: "web-and-mobile-development",
    title: "Web & Cross-Platform Mobile Apps",
    shortTitle: "Web & Mobile Apps",
    category: "Engineering",
    accent: "orange",
    iconName: "Smartphone",
    summary:
      "SEO-first Next.js web portals and fluid iOS/Android mobile apps built for conversion, Core Web Vitals speed, and effortless user experience.",
    heroPitch:
      "From responsive B2B web portals to high-retention Flutter and React Native mobile apps, we craft interfaces that feel instantaneous across desktop, tablet, and phone.",
    deliverables: [
      "Responsive UI/UX design system across desktop, laptop, tablet & mobile",
      "Server-rendered SEO-optimized web storefront or customer portal",
      "iOS & Android builds with offline sync and push notification pipelines",
      "App Store & Google Play release management plus telemetry setup",
    ],
    technologies: ["React", "Next.js", "Flutter", "React Native", "Tailwind CSS", "GraphQL"],
    outcomes: [
      { label: "Core Web Vitals", value: "95+ Lighthouse" },
      { label: "Cross-Device Fit", value: "100% Responsive" },
      { label: "Crash-Free Sessions", value: "99.9%" },
    ],
    faqs: [
      {
        q: "Why do you build web platforms with Next.js and Node.js?",
        a: "Next.js delivers true server-side rendering for search engine indexing and sub-second first paint, while Node.js keeps APIs fast, unified in TypeScript, and lightweight on VPS or cloud servers.",
      },
      {
        q: "Can a single codebase power both iOS and Android apps?",
        a: "Yes, using Flutter or React Native we ship native-feel iOS and Android apps up to 40% faster while maintaining native hardware integrations.",
      },
    ],
  },
  {
    slug: "ai-and-data-engineering",
    title: "AI, Machine Learning & Intelligent Automation",
    shortTitle: "AI & Data Systems",
    category: "AI & Cloud",
    accent: "blue",
    iconName: "BrainCircuit",
    summary:
      "Production-grade LLM copilots, RAG knowledge assistants, predictive analytics pipelines, and workflow automation grounded in your enterprise data.",
    heroPitch:
      "Move beyond prototypes. Capital Soft BD embeds practical AI—retrieval-augmented search, document intelligence, and automated customer workflows—with strict data privacy guardrails.",
    deliverables: [
      "Private RAG pipelines connected to your internal docs and databases",
      "Custom AI support copilots and automated data extraction agents",
      "Real-time ETL data warehouses and executive BI dashboards",
      "Evaluation harnesses, prompt governance, and latency optimization",
    ],
    technologies: ["Python", "Node.js", "PostgreSQL pgvector", "PyTorch", "FastAPI", "LangGraph"],
    outcomes: [
      { label: "Manual Ops Reduction", value: "-64% Effort" },
      { label: "Query Precision", value: "Grounded RAG" },
      { label: "Workflow Speedup", value: "4x Throughput" },
    ],
    faqs: [
      {
        q: "How do you keep proprietary company data secure with AI models?",
        a: "We isolate tenant embeddings, strip sensitive PII before inference, enforce strict RBAC over retrieved chunks, and can deploy open-weight models inside your private VPC.",
      },
    ],
  },
  {
    slug: "cloud-and-devops-engineering",
    title: "Cloud Architecture, VPS & DevOps Automation",
    shortTitle: "Cloud & DevOps",
    category: "AI & Cloud",
    accent: "orange",
    iconName: "CloudCog",
    summary:
      "Zero-downtime deployments, Docker containerization, Kubernetes orchestration, and cost-efficient Linux VPS or AWS/Azure/GCP infrastructure.",
    heroPitch:
      "Whether optimizing a lean 30GB production VPS with Nginx & PM2 or scaling multi-region Kubernetes clusters, we engineer automated infrastructure that stays fast under load.",
    deliverables: [
      "Infrastructure-as-Code templates and hardened Linux/cloud setup",
      "Zero-downtime CI/CD with GitHub Actions, Docker, and rollback guards",
      "Centralized logging, uptime alerts, SSL automation, and backup drills",
      "Cloud spend optimization and database read-replica tuning",
    ],
    technologies: ["Docker", "Kubernetes", "AWS", "Nginx", "PM2", "GitHub Actions"],
    outcomes: [
      { label: "Deploy Frequency", value: "On-Demand CI/CD" },
      { label: "Infra Cost Savings", value: "Up to 38%" },
      { label: "Recovery Point", value: "< 15 Mins" },
    ],
    faqs: [
      {
        q: "Can you deploy and tune our project on a private VPS server?",
        a: "Absolutely. We configure reverse-proxy caching, TLS certificates, process clustering, automated database snapshots, and firewall hardening tailored to private VPS specs.",
      },
    ],
  },
  {
    slug: "enterprise-erp-and-modernization",
    title: "Enterprise ERP, CRM & Legacy Modernization",
    shortTitle: "Enterprise & ERP",
    category: "Enterprise",
    accent: "blue",
    iconName: "Building2",
    summary:
      "Unified operations software—custom ERP modules, inventory, HR/payroll, billing portals, and seamless migration from legacy monoliths.",
    heroPitch:
      "Replace fragmented spreadsheets and aging software with unified operational command centers built around your exact approval chains, accounting rules, and reporting KPIs.",
    deliverables: [
      "Custom admin dashboards with granular audit trails and permissions",
      "Automated invoicing, inventory tracking, and multi-branch reporting",
      "Zero-data-loss migration from legacy SQL/Excel systems",
      "Third-party payment gateway, SMS, and accounting API integrations",
    ],
    technologies: ["Node.js", "Next.js", "PostgreSQL", "Prisma", "REST & Webhooks", "Redis"],
    outcomes: [
      { label: "Reporting Speed", value: "Real-Time KPIs" },
      { label: "Audit Accuracy", value: "100% Logged" },
      { label: "Reconciliation Time", value: "-70% Faster" },
    ],
    faqs: [
      {
        q: "Can we launch the customer-facing frontend first and connect the admin dashboard later?",
        a: "Yes! That phased rollout works brilliantly: we publish the SEO-optimized frontend first so your brand goes live immediately, then layer on the Node.js API and Admin Dashboard seamlessly.",
      },
    ],
  },
  {
    slug: "qa-automation-and-security",
    title: "QA Automation & Application Security",
    shortTitle: "QA & Security",
    category: "Enterprise",
    accent: "orange",
    iconName: "ShieldCheck",
    summary:
      "End-to-end automated regression testing, load benchmarking, and OWASP security audits that catch defects before your customers ever see them.",
    heroPitch:
      "Software quality isn't a final checkbox. Our QA engineers embed Playwright suites, API contract validation, and load stress-testing right inside every release pipeline.",
    deliverables: [
      "Cross-browser Playwright E2E regression suites (Desktop, Tablet, Mobile)",
      "API performance & stress benchmarking under peak traffic simulation",
      "OWASP Top-10 security audit and dependency vulnerability remediation",
      "Release readiness sign-off dashboards for stakeholders",
    ],
    technologies: ["Playwright", "Jest", "Vitest", "k6 Load Testing", "OWASP ZAP", "SonarQube"],
    outcomes: [
      { label: "Production Bugs", value: "-82% Reduction" },
      { label: "Regression Time", value: "Under 12 Mins" },
      { label: "Security Posture", value: "Hardened" },
    ],
    faqs: [
      {
        q: "Do you provide standalone QA auditing for existing codebases?",
        a: "Yes. Our QA specialists can audit your existing web or mobile product, deliver an actionable defect & security report, and build automated regression coverage.",
      },
    ],
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "dedicated-squad",
    title: "Dedicated Engineering Squad",
    subtitle: "Full-Stack Pods Integrated With Your Roadmap",
    bestFor: "Scaling SaaS companies & continuous enterprise product roadmaps",
    highlights: [
      "Cross-functional pod (Tech Lead, Frontend, Node.js Backend, QA)",
      "Direct Slack/Jira collaboration in overlapping time zones",
      "Predictable monthly sprint velocity & transparent KPIs",
    ],
    timeline: "Onboard in 5–10 Business Days",
    accent: "blue",
  },
  {
    id: "staff-augmentation",
    title: "On-Demand Staff Augmentation",
    subtitle: "Vetted Senior Specialists Plugged Into Your Team",
    bestFor: "Closing urgent skill gaps in Next.js, Node.js, AI, or DevOps",
    highlights: [
      "Pre-vetted engineers aligned with your git & code review standards",
      "Zero recruitment overhead, payroll, or compliance friction",
      "Flexible scale-up or scale-down with 2-week notice",
    ],
    timeline: "Deploy Talent Within 72 Hours",
    accent: "orange",
  },
  {
    id: "fixed-scope-mvp",
    title: "Turnkey Product & MVP Delivery",
    subtitle: "End-to-End Scope, Design, Build & Launch",
    bestFor: "Founders & enterprises launching new platforms on fixed milestones",
    highlights: [
      "Fixed milestone roadmap with clear weekly demo checkpoints",
      "UI/UX prototyping, SEO architecture, and VPS/cloud launch included",
      "30-day post-launch warranty and optional SLA retainer",
    ],
    timeline: "MVP Live in 4–10 Weeks",
    accent: "blue",
  },
  {
    id: "managed-services",
    title: "Managed Cloud & 24/7 Support",
    subtitle: "Proactive Monitoring, Security Patching & Optimization",
    bestFor: "Mission-critical portals requiring high uptime & continuous tuning",
    highlights: [
      "24/7 server health telemetry, backups, and incident response",
      "Monthly performance audits, SEO checks, and dependency updates",
      "Dedicated support desk with guaranteed SLA response windows",
    ],
    timeline: "Continuous 99.98% Uptime SLA",
    accent: "orange",
  },
];

export const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Discovery & Architecture Blueprint",
    description:
      "We map business goals, user journeys, SEO priorities, and technical constraints into a crystal-clear system blueprint and sprint roadmap.",
  },
  {
    step: "02",
    title: "Design System & Rapid Squad Setup",
    description:
      "UI/UX prototypes across desktop, tablet, and mobile are validated early while our dedicated engineers spin up clean CI/CD repositories.",
  },
  {
    step: "03",
    title: "Agile Sprints & Automated QA",
    description:
      "Every two-week sprint ships testable builds backed by TypeScript type safety, code reviews, automated Playwright checks, and security scans.",
  },
  {
    step: "04",
    title: "Production Launch & Growth Support",
    description:
      "Zero-downtime deployment to your VPS or cloud cluster, full SEO indexing verification, team training, and continuous performance monitoring.",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "fintech",
    name: "Fintech & Digital Banking",
    tagline: "Compliant ledgers, payment orchestration & fraud telemetry",
    description:
      "We build high-integrity financial portals, wallet integrations, automated reconciliation engines, and real-time KYC onboarding flows.",
    solutions: ["Payment Gateway Orchestration", "Merchant Portals", "Audit-Ready Ledger APIs"],
    impactMetric: "99.99% Transaction Reliability",
    iconName: "Landmark",
  },
  {
    id: "healthcare",
    name: "Healthcare & Life Sciences",
    tagline: "Patient portals, telehealth & clinical workflow automation",
    description:
      "HIPAA-conscious appointment platforms, lab report distribution portals, pharmacy inventory systems, and diagnostic scheduling tools.",
    solutions: ["Telemedicine Platforms", "Lab & Clinic ERPs", "Encrypted Patient Records"],
    impactMetric: "55% Faster Patient Intake",
    iconName: "HeartPulse",
  },
  {
    id: "ecommerce",
    name: "eCommerce & Omnichannel Retail",
    tagline: "High-converting storefronts, multi-vendor & POS sync",
    description:
      "Lightning-fast Next.js storefronts engineered for Google Shopping & organic SEO, synced live with warehouse stock and courier APIs.",
    solutions: ["Headless Commerce", "Multi-Vendor Marketplaces", "Real-Time Inventory Sync"],
    impactMetric: "+44% Organic Conversion Lift",
    iconName: "ShoppingBag",
  },
  {
    id: "logistics",
    name: "Logistics & Supply Chain",
    tagline: "Fleet visibility, route dispatch & warehouse automation",
    description:
      "End-to-end shipment tracking dashboards, barcode scanning mobile apps, automated billing, and live delivery status webhooks.",
    solutions: ["Fleet Dispatch Portals", "Last-Mile Driver Apps", "Automated Waybill Billing"],
    impactMetric: "32% Lower Dispatch Overhead",
    iconName: "Truck",
  },
  {
    id: "edtech",
    name: "EdTech & Corporate Learning",
    tagline: "Interactive LMS platforms, assessments & certification portals",
    description:
      "Scalable video learning portals, automated quiz grading, cohort analytics, and institutional management dashboards.",
    solutions: ["Custom LMS Engines", "Live Classroom Portals", "Student Analytics Dashboards"],
    impactMetric: "100k+ Concurrent Learners",
    iconName: "GraduationCap",
  },
  {
    id: "saas",
    name: "SaaS, Startups & Tech Ventures",
    tagline: "Zero-to-one MVPs & multi-tenant cloud platforms",
    description:
      "Partnering with ambitious founders to validate products fast, architect multi-tenant billing, and scale cleanly from seed to Series B.",
    solutions: ["Multi-Tenant SaaS Cores", "Subscription & Usage Billing", "AI Feature Integration"],
    impactMetric: "6-Week Average MVP Launch",
    iconName: "Cpu",
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    name: "Frontend & Mobile",
    description: "SEO-ready web interfaces and fluid native-feel mobile applications.",
    items: [
      { name: "Next.js 16", role: "SSR, SSG & Edge Routing", tier: "Core" },
      { name: "React 19", role: "Interactive Component Systems", tier: "Core" },
      { name: "TypeScript", role: "End-to-End Type Safety", tier: "Core" },
      { name: "Tailwind CSS", role: "Pixel-Perfect Responsive UI", tier: "Core" },
      { name: "Flutter", role: "iOS & Android Cross-Platform", tier: "Enterprise" },
      { name: "React Native", role: "Mobile Product Acceleration", tier: "Enterprise" },
    ],
  },
  {
    id: "backend",
    name: "Backend & APIs",
    description: "High-concurrency Node.js services, microservices, and resilient databases.",
    items: [
      { name: "Node.js 24", role: "Event-Driven API Runtimes", tier: "Core" },
      { name: "NestJS / Express", role: "Modular Enterprise Backends", tier: "Core" },
      { name: "PostgreSQL", role: "ACID Relational Data Store", tier: "Core" },
      { name: "Redis", role: "Caching, Queues & Rate Limits", tier: "Enterprise" },
      { name: "Python / FastAPI", role: "ML Serving & Data Pipelines", tier: "AI-Ready" },
      { name: "GraphQL / REST", role: "Typed API Gateways", tier: "Enterprise" },
    ],
  },
  {
    id: "ai",
    name: "AI & Data Engineering",
    description: "Practical LLM copilots, vector search, and real-time business intelligence.",
    items: [
      { name: "Gemini & OpenAI APIs", role: "Multimodal & Reasoning Workflows", tier: "AI-Ready" },
      { name: "pgvector / Qdrant", role: "Semantic Knowledge Retrieval", tier: "AI-Ready" },
      { name: "LangGraph", role: "Stateful Multi-Step Agents", tier: "AI-Ready" },
      { name: "PyTorch", role: "Custom Predictive Modeling", tier: "AI-Ready" },
      { name: "Apache Kafka", role: "High-Volume Event Streaming", tier: "Enterprise" },
      { name: "Metabase / BI", role: "Executive Analytics Portals", tier: "Enterprise" },
    ],
  },
  {
    id: "cloud",
    name: "Cloud, VPS & DevOps",
    description: "Reliable infrastructure built for lean VPS nodes or global cloud clusters.",
    items: [
      { name: "Docker & Compose", role: "Reproducible Containers", tier: "Core" },
      { name: "Nginx & PM2", role: "High-Speed VPS Process Routing", tier: "Core" },
      { name: "AWS & GCP", role: "Managed Cloud Infrastructure", tier: "Enterprise" },
      { name: "Kubernetes", role: "Auto-Scaling Orchestration", tier: "Enterprise" },
      { name: "GitHub Actions", role: "Automated CI/CD & Testing", tier: "Core" },
      { name: "Playwright", role: "Cross-Device E2E Verification", tier: "Core" },
    ],
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "finpulse-merchant-settlement-platform",
    title: "Real-Time Merchant Settlement & Treasury Portal",
    clientRegion: "Singapore & Bangladesh",
    industry: "Fintech & Payments",
    duration: "14 Weeks",
    summary:
      "Re-architected a fragmented settlement workflow into a high-throughput Node.js & Next.js merchant portal processing 120,000+ daily reconciliations.",
    challenge:
      "Manual CSV reconciliation across regional payment channels caused 48-hour payout delays, opaque fee tracking, and mounting support tickets.",
    solution:
      "Capital Soft BD engineered an event-driven Node.js reconciliation core backed by PostgreSQL transactions, Redis job queues, and a responsive Next.js merchant dashboard with instant exportable audit logs.",
    results: [
      { metric: "92%", label: "Faster Payout Settlement" },
      { metric: "99.99%", label: "Ledger Processing Uptime" },
      { metric: "120k+", label: "Daily Automated Checks" },
    ],
    stack: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker"],
    accent: "blue",
  },
  {
    slug: "cartwave-omnichannel-commerce-engine",
    title: "SEO-First Omnichannel Commerce & Inventory Core",
    clientRegion: "United Kingdom & MENA",
    industry: "eCommerce & Retail",
    duration: "12 Weeks",
    summary:
      "Built a sub-second headless storefront and multi-warehouse admin hub that lifted organic search traffic and unified POS stock.",
    challenge:
      "Legacy monolithic templates suffered 4.8-second mobile load times, dropping search rankings and causing overselling across 18 retail outlets.",
    solution:
      "We launched a server-rendered Next.js storefront tuned for Core Web Vitals, structured product JSON-LD schemas, and real-time webhook inventory syncing across outlets and couriers.",
    results: [
      { metric: "+64%", label: "Organic Search Traffic" },
      { metric: "0.7s", label: "Median Mobile LCP" },
      { metric: "99.4%", label: "Inventory Sync Accuracy" },
    ],
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Stripe & SSLCommerz", "Nginx"],
    accent: "orange",
  },
  {
    slug: "medcore-ai-clinical-triage-suite",
    title: "AI-Assisted Diagnostic Routing & Clinic ERP",
    clientRegion: "Dhaka, Bangladesh",
    industry: "Healthcare & Life Sciences",
    duration: "16 Weeks",
    summary:
      "Unified multi-branch appointment scheduling, lab report portals, and an intelligent patient intake assistant across 14 diagnostic centers.",
    challenge:
      "Disconnected branch databases forced patients to wait in long queues for physical reports while staff struggled with manual doctor roster conflicts.",
    solution:
      "Our squad delivered a centralized Node.js cloud platform with QR-verified digital lab reports, role-based doctor dashboards, and an automated triage routing assistant.",
    results: [
      { metric: "-58%", label: "Patient Wait Time" },
      { metric: "14", label: "Connected Clinic Branches" },
      { metric: "45k+", label: "Monthly Digital Reports" },
    ],
    stack: ["Next.js", "Node.js", "Flutter", "PostgreSQL", "AI RAG", "Docker"],
    accent: "blue",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Capital Soft BD transformed our settlement bottleneck into a rock-solid real-time portal. Their Node.js architecture held steady through our peak holiday transaction surge without a single dropped webhook.",
    author: "Tariq Rahman",
    role: "VP of Engineering",
    company: "FinPulse Regional",
    region: "Singapore",
    rating: 5,
    projectType: "Custom Fintech Platform",
  },
  {
    id: "t2",
    quote:
      "What sets Capital Soft BD apart is their ownership mindset. They didn't just write React components—they rethought our technical SEO, Core Web Vitals, and mobile checkout flow from day one.",
    author: "Elena Vance",
    role: "Head of Digital Commerce",
    company: "CartWave Retail Group",
    region: "London, UK",
    rating: 5,
    projectType: "Headless eCommerce",
  },
  {
    id: "t3",
    quote:
      "Onboarding a dedicated four-engineer pod from Capital Soft BD gave us senior velocity within two weeks. Daily standups, clean TypeScript PRs, and predictable sprint demos made them feel completely in-house.",
    author: "Dr. Nafis Chowdhury",
    role: "Director of Operations",
    company: "MedCore Diagnostics",
    region: "Dhaka, BD",
    rating: 5,
    projectType: "Enterprise Health ERP",
  },
];

export const INSIGHTS: InsightPost[] = [
  {
    slug: "seo-first-nextjs-architecture-for-enterprise-it",
    title: "Designing SEO-First Next.js Architectures That Win Core Web Vitals",
    category: "Web Architecture",
    readTime: "6 min read",
    publishedAt: "2026-11-18",
    excerpt:
      "How server-side rendering, semantic HTML hierarchies, dynamic XML sitemaps, and structured JSON-LD turn B2B engineering sites into organic growth engines.",
    author: "Capital Soft BD Engineering",
    authorRole: "Frontend Architecture Practice",
    content: [
      "Enterprise buyers evaluate software partners long before filling out a contact form. When technical decision-makers search for custom software or Node.js engineering partners, your site's crawlability, semantic markup, and page speed determine whether you earn that first impression.",
      "At Capital Soft BD, we pair Next.js App Router server rendering with strict asset budgeting, preloaded Google Fonts, and automated JSON-LD organization and service schemas. Every route emits clean canonical links and OpenGraph previews.",
      "The result is a platform that satisfies Google's Core Web Vitals thresholds while remaining effortless to extend when backend APIs and admin dashboards roll out in subsequent phases.",
    ],
  },
  {
    slug: "running-production-nodejs-stacks-on-lean-vps",
    title: "Running High-Throughput Node.js & Next.js Stacks on a 30GB VPS",
    category: "DevOps & VPS",
    readTime: "5 min read",
    publishedAt: "2026-11-04",
    excerpt:
      "Practical architecture patterns—Next.js standalone builds, Nginx reverse-proxy caching, PM2 clustering, and connection pooling—to get enterprise speed on a lean VPS.",
    author: "Capital Soft BD Cloud Team",
    authorRole: "Infrastructure & DevOps",
    content: [
      "You don't need bloated cloud bills to deliver sub-200ms responses worldwide. A well-tuned Linux VPS with 30GB storage and clean Node.js isolation can effortlessly serve tens of thousands of daily visits.",
      "By enabling Next.js standalone output, stripping unused build artifacts, terminating TLS cleanly at Nginx with gzip/brotli compression, and running clustered Node.js workers, memory footprint stays predictable and deployments complete in seconds.",
      "When you later attach an Express or NestJS backend API and PostgreSQL database onto the same node or adjacent container, strict process limits keep both customer traffic and admin workflows smooth.",
    ],
  },
  {
    slug: "phased-delivery-frontend-first-backend-second",
    title: "Why Phased Rollout—Frontend Live First, Backend & Admin Second—Reduces Launch Risk",
    category: "Delivery Strategy",
    readTime: "4 min read",
    publishedAt: "2026-10-22",
    excerpt:
      "Going live early with an SEO-optimized frontend builds search authority and stakeholder alignment while backend APIs and admin portals mature cleanly.",
    author: "Capital Soft BD Advisory",
    authorRole: "Solution Architecture",
    content: [
      "Waiting months for every internal admin screen before launching your public web presence delays brand visibility and Google indexing. Search engines reward domain age and clean crawl history early.",
      "Structuring typed TypeScript data contracts in the frontend allows marketing, service pages, and lead capture forms to go live immediately—then swap seamlessly to live Node.js REST/GraphQL endpoints and a role-based Admin Dashboard without redesigning a single pixel.",
    ],
  },
];

export interface MegaMenuLink {
  label: string;
  href: string;
}

export interface MegaMenuGroup {
  title: string;
  columns: MegaMenuLink[][];
}

export interface SpecializedServiceItem {
  id: string;
  name: string;
  category: "Top Services" | "Enterprise Focused";
  summary: string;
  href: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: "Fintech" | "Healthcare" | "LMS" | "AI Solution" | "Cyber Security";
  tagline: string;
  description: string;
  highlights: string[];
  accent: "blue" | "orange";
}

export const SERVICE_COLLABORATION_MODELS: MegaMenuLink[] = [
  { label: "Staff Augmentation", href: "/services#staff-augmentation" },
  { label: "Managed Service", href: "/services#managed-services" },
  { label: "Digital Transformation", href: "/services/custom-software-engineering" },
  { label: "Technology Consulting", href: "/services" },
  { label: "MVP Development", href: "/services#fixed-scope-mvp" },
  { label: "Forward Deployed Unit", href: "/services#dedicated-squad" },
];

export const HEADER_SERVICES_MENU = {
  topServicesCol1: [
    { label: "AI-DLC", href: "/services#ai-dlc" },
    { label: "ML & AI Development", href: "/services/ai-and-data-engineering" },
    { label: "Data Engineering", href: "/services/ai-and-data-engineering" },
    { label: "Data Migration", href: "/services#data-migration" },
    { label: "Business Intelligence", href: "/services#business-intelligence" },
    { label: "3D Modeling Services", href: "/services#3d-modeling-services" },
    { label: "Game Studio", href: "/services#game-studio" },
  ] as MegaMenuLink[],
  topServicesCol2: [
    { label: "LMS Development", href: "/services#lms-development" },
    { label: "Web & Mobile App Development", href: "/services/web-and-mobile-development" },
    { label: "eCommerce Development", href: "/services/web-and-mobile-development" },
    { label: "Adobe Experience Manager", href: "/services#adobe-experience-manager" },
    { label: "SharePoint Services", href: "/services#sharepoint-services" },
    { label: "Blockchain Development", href: "/services#blockchain-development" },
    { label: "Shopify Services", href: "/services#shopify-services" },
    { label: "QA Testing & Automation", href: "/services/qa-automation-and-security" },
  ] as MegaMenuLink[],
  enterpriseFocused: [
    { label: "Field Force Automation", href: "/services#field-force-automation" },
    { label: "Banking Solutions", href: "/services#banking-solutions" },
    { label: "Cloud Solutions", href: "/services/cloud-and-devops-engineering" },
    { label: "Cyber Security", href: "/services/qa-automation-and-security" },
    { label: "ERP Development", href: "/services/enterprise-erp-and-modernization" },
    { label: "Data Science & Business Intelligence", href: "/services/ai-and-data-engineering" },
  ] as MegaMenuLink[],
};

export const SPECIALIZED_SERVICES: SpecializedServiceItem[] = [
  {
    id: "ai-dlc",
    name: "AI-DLC",
    category: "Top Services",
    summary: "AI-native software development lifecycle accelerating architecture, coding, and QA velocity.",
    href: "/services/ai-and-data-engineering",
  },
  {
    id: "data-migration",
    name: "Data Migration",
    category: "Top Services",
    summary: "Zero-downtime schema transformation, ETL validation, and legacy database modernization.",
    href: "/services/enterprise-erp-and-modernization",
  },
  {
    id: "business-intelligence",
    name: "Business Intelligence",
    category: "Top Services",
    summary: "Executive KPI dashboards, automated reporting warehouses, and self-serve analytics.",
    href: "/services/ai-and-data-engineering",
  },
  {
    id: "3d-modeling-services",
    name: "3D Modeling Services",
    category: "Top Services",
    summary: "Interactive WebGL assets, product configurators, and real-time 3D visualization pipelines.",
    href: "/services/web-and-mobile-development",
  },
  {
    id: "game-studio",
    name: "Game Studio",
    category: "Top Services",
    summary: "Cross-platform interactive experiences, gamified learning apps, and multiplayer backends.",
    href: "/services/web-and-mobile-development",
  },
  {
    id: "lms-development",
    name: "LMS Development",
    category: "Top Services",
    summary: "Custom learning management portals with live cohorts, proctoring, and certification.",
    href: "/services/custom-software-engineering",
  },
  {
    id: "adobe-experience-manager",
    name: "Adobe Experience Manager",
    category: "Top Services",
    summary: "Enterprise content workflows, headless CMS integrations, and digital asset management.",
    href: "/services/custom-software-engineering",
  },
  {
    id: "sharepoint-services",
    name: "SharePoint Services",
    category: "Top Services",
    summary: "Intranet portals, document governance, and Microsoft 365 workflow automation.",
    href: "/services/enterprise-erp-and-modernization",
  },
  {
    id: "blockchain-development",
    name: "Blockchain Development",
    category: "Top Services",
    summary: "Audited smart contracts, verifiable audit trails, and decentralized settlement rails.",
    href: "/services/custom-software-engineering",
  },
  {
    id: "shopify-services",
    name: "Shopify Services",
    category: "Top Services",
    summary: "Headless Shopify Hydrogen storefronts, custom apps, and ERP/POS inventory sync.",
    href: "/services/web-and-mobile-development",
  },
  {
    id: "field-force-automation",
    name: "Field Force Automation",
    category: "Enterprise Focused",
    summary: "Offline-ready mobile field tracking, route dispatch, and instant order capture.",
    href: "/services/enterprise-erp-and-modernization",
  },
  {
    id: "banking-solutions",
    name: "Banking Solutions",
    category: "Enterprise Focused",
    summary: "Core banking portals, KYC onboarding, digital wallets, and real-time reconciliation.",
    href: "/services/custom-software-engineering",
  },
];

export const HEADER_INDUSTRIES_MENU = {
  col1: [
    { label: "Fintech", href: "/industries#fintech" },
    { label: "Insurtech", href: "/industries#insurtech" },
    { label: "Pharma", href: "/industries#pharma" },
    { label: "Telecom", href: "/industries#telecom" },
    { label: "Real Estate", href: "/industries#real-estate" },
    { label: "Software/ITES", href: "/industries#software-ites" },
    { label: "e-Commerce", href: "/industries#ecommerce" },
  ] as MegaMenuLink[],
  col2: [
    { label: "Education", href: "/industries#edtech" },
    { label: "Retail", href: "/industries#retail" },
    { label: "Automotive", href: "/industries#automotive" },
    { label: "Startup", href: "/industries#saas" },
    { label: "Non-Profit", href: "/industries#non-profit" },
  ] as MegaMenuLink[],
};

export const ADDITIONAL_INDUSTRIES: IndustryItem[] = [
  {
    id: "insurtech",
    name: "Insurtech & Policy Systems",
    tagline: "Digital underwriting, claims automation & policyholder portals",
    description:
      "Streamlined policy issuance, AI-assisted claims triage, broker dashboards, and regulatory audit reporting.",
    solutions: ["Digital Claims Portals", "Underwriting Rules Engines", "Broker & Agent Apps"],
    impactMetric: "3x Faster Claims Turnaround",
    iconName: "ShieldCheck",
  },
  {
    id: "pharma",
    name: "Pharma & Life Sciences",
    tagline: "Batch traceability, field rep automation & compliance workflows",
    description:
      "GxP-conscious supply tracking, medical rep field force apps, distributor ordering portals, and pharmacovigilance systems.",
    solutions: ["Field Force Apps", "Batch & Cold-Chain Tracking", "Distributor Portals"],
    impactMetric: "100% Lot Traceability",
    iconName: "HeartPulse",
  },
  {
    id: "telecom",
    name: "Telecom & Connectivity",
    tagline: "High-concurrency self-care portals, billing & BSS integrations",
    description:
      "Scalable subscriber portals, recharge orchestration, SIM lifecycle management, and real-time network telemetry.",
    solutions: ["Subscriber Self-Care", "BSS/OSS API Gateways", "Partner Dealer Portals"],
    impactMetric: "1M+ Active Subscribers",
    iconName: "Globe2",
  },
  {
    id: "real-estate",
    name: "Real Estate & PropTech",
    tagline: "Property marketplaces, tenant portals & smart facility management",
    description:
      "Interactive listing platforms, automated rent & lease billing, CRM lead pipelines, and maintenance workflows.",
    solutions: ["Property Portals", "Tenant & Lease ERP", "3D Virtual Tours"],
    impactMetric: "+52% Qualified Inquiries",
    iconName: "Building2",
  },
  {
    id: "software-ites",
    name: "Software / ITES",
    tagline: "Dedicated engineering pods, product co-engineering & DevOps scale",
    description:
      "Partnering with global software houses and ITES firms to expand engineering velocity across Next.js, Node.js, and AI.",
    solutions: ["Dedicated Engineering Pods", "Legacy Modernization", "Automated QA Suites"],
    impactMetric: "2.5x Release Cadence",
    iconName: "Code2",
  },
  {
    id: "retail",
    name: "Omnichannel Retail",
    tagline: "Unified POS, loyalty engines & store-to-warehouse sync",
    description:
      "Connecting brick-and-mortar outlets with digital storefronts, loyalty rewards, and automated supplier replenishment.",
    solutions: ["Cloud POS Sync", "Loyalty & CRM Apps", "Multi-Branch Analytics"],
    impactMetric: "99.4% Stock Accuracy",
    iconName: "ShoppingBag",
  },
  {
    id: "automotive",
    name: "Automotive & Mobility",
    tagline: "Dealer networks, fleet telemetry & connected service booking",
    description:
      "Digital showroom experiences, spare-parts inventory hubs, vehicle service scheduling, and GPS fleet dashboards.",
    solutions: ["Dealer Management Systems", "Connected Fleet Telemetry", "Service Booking Portals"],
    impactMetric: "38% Higher Service Retention",
    iconName: "Truck",
  },
  {
    id: "non-profit",
    name: "Non-Profit & Development",
    tagline: "Donor transparency, grant management & field impact tracking",
    description:
      "Accessible donation portals, beneficiary data collection apps, grant disbursement tracking, and impact dashboards.",
    solutions: ["Donor Management Portals", "Offline Field Surveys", "Grant & Impact Reporting"],
    impactMetric: "100% Grant Audit Clarity",
    iconName: "Users",
  },
];

export const HEADER_PRODUCTS_MENU = {
  fintech: [
    { label: "Digital Banking Software", href: "/products#digital-banking-software" },
    { label: "E-wallet Software", href: "/products#e-wallet-software" },
    { label: "Digital Lending & Credit", href: "/products#digital-lending-credit" },
    { label: "Insurance 360", href: "/products#insurance-360" },
    { label: "Cross Border Payments Solution", href: "/products#cross-border-payments" },
  ] as MegaMenuLink[],
  healthcare: [
    { label: "Omnizia", href: "/products#omnizia" },
    { label: "Time2Publish", href: "/products#time2publish" },
  ] as MegaMenuLink[],
  lms: [
    { label: "Proctoring Pro", href: "/products#proctoring-pro" },
  ] as MegaMenuLink[],
  aiSolution: [
    { label: "NeuraFlow – Conversational AI Agent", href: "/products#neuraflow" },
  ] as MegaMenuLink[],
  cyberSecurity: [
    { label: "DarkWatch", href: "/products#darkwatch" },
  ] as MegaMenuLink[],
};

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    id: "digital-banking-software",
    name: "Digital Banking Software",
    category: "Fintech",
    tagline: "Core omnichannel retail & corporate banking suite",
    description:
      "White-label web and mobile banking platform featuring eKYC onboarding, multi-currency accounts, instant fund transfers, and maker-checker governance.",
    highlights: ["ISO-20022 & REST APIs", "Biometric Mobile Banking", "Real-Time Fraud Rules"],
    accent: "blue",
  },
  {
    id: "e-wallet-software",
    name: "E-wallet Software",
    category: "Fintech",
    tagline: "High-throughput mobile wallet & merchant QR ecosystem",
    description:
      "Complete digital wallet engine supporting P2P transfers, QR merchant payments, utility billers, agent cash-in/cash-out, and instant settlement ledgers.",
    highlights: ["Sub-Second Ledger Commits", "Agent & Merchant Portals", "Automated KYC Tiers"],
    accent: "orange",
  },
  {
    id: "digital-lending-credit",
    name: "Digital Lending & Credit",
    category: "Fintech",
    tagline: "Automated loan origination, scoring & repayment engine",
    description:
      "End-to-end credit lifecycle platform covering digital applications, alternative credit scoring, automated disbursement, and EMI collection workflows.",
    highlights: ["Configurable Risk Scoring", "Instant Disbursement", "Automated Repayment Alerts"],
    accent: "blue",
  },
  {
    id: "insurance-360",
    name: "Insurance 360",
    category: "Fintech",
    tagline: "Unified policy administration & digital claims platform",
    description:
      "Modular insurance core enabling rapid product launches, agent commission tracking, digital policy issuance, and AI-assisted claims settlement.",
    highlights: ["Multi-Line Policy Core", "Self-Service Claims App", "Broker Portal"],
    accent: "orange",
  },
  {
    id: "cross-border-payments",
    name: "Cross Border Payments Solution",
    category: "Fintech",
    tagline: "Compliant international remittance & FX treasury rails",
    description:
      "Global remittance hub with multi-corridor FX rate management, sanctions/AML screening, partner payout routing, and automated settlement reconciliation.",
    highlights: ["Live FX Treasury Engine", "AML & Sanctions Screening", "Multi-Corridor Routing"],
    accent: "blue",
  },
  {
    id: "omnizia",
    name: "Omnizia",
    category: "Healthcare",
    tagline: "Connected hospital, clinic & diagnostic operations suite",
    description:
      "Unified clinical workflow platform linking appointment scheduling, EMR/EHR records, diagnostic lab reporting, and pharmacy inventory.",
    highlights: ["Multi-Branch Clinic Sync", "QR Digital Lab Reports", "Doctor & Patient Apps"],
    accent: "blue",
  },
  {
    id: "time2publish",
    name: "Time2Publish",
    category: "Healthcare",
    tagline: "Scientific & clinical research publishing workflow",
    description:
      "Structured editorial, peer-review, and compliance publishing platform built for medical journals, pharma documentation, and research teams.",
    highlights: ["Peer-Review Pipelines", "Versioned Compliance Audit", "Automated Formatting"],
    accent: "orange",
  },
  {
    id: "proctoring-pro",
    name: "Proctoring Pro",
    category: "LMS",
    tagline: "AI-monitored online assessment & exam integrity suite",
    description:
      "Secure remote examination platform featuring browser lockdown, AI anomaly detection, live invigilator dashboards, and seamless LMS integration.",
    highlights: ["AI Behavior Telemetry", "LMS LTI Integration", "Scalable Concurrent Exams"],
    accent: "blue",
  },
  {
    id: "neuraflow",
    name: "NeuraFlow – Conversational AI Agent",
    category: "AI Solution",
    tagline: "Enterprise RAG copilot & omnichannel support automation",
    description:
      "Deployable conversational AI agent grounded in your company knowledge base, executing customer support, lead qualification, and internal ops workflows.",
    highlights: ["Private Enterprise RAG", "CRM & Ticketing Actions", "Human Handoff Console"],
    accent: "orange",
  },
  {
    id: "darkwatch",
    name: "DarkWatch",
    category: "Cyber Security",
    tagline: "Continuous threat telemetry & attack-surface monitoring",
    description:
      "Proactive cybersecurity monitoring suite providing exposed credential detection, API vulnerability scanning, and automated incident alerting.",
    highlights: ["24/7 Attack Surface Scan", "Credential Leak Alerts", "OWASP Compliance Reports"],
    accent: "blue",
  },
];

export const HEADER_RESOURCES_MENU = {
  insideCompany: [
    { label: "About Us", href: "/about" },
    { label: "Insights & Blog", href: "/insights" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Testimonial", href: "/#testimonials" },
    { label: "Career", href: "/about#careers" },
    { label: "Contact", href: "/contact" },
    { label: "Our Resources", href: "/insights" },
    { label: "Investor Relations", href: "/about#investor-relations" },
  ] as MegaMenuLink[],
  recognitions: [
    { label: "Partners", href: "/about#partners" },
    { label: "Enterprise-Grade Security", href: "/services/qa-automation-and-security" },
    { label: "Sustainability", href: "/about#sustainability" },
    { label: "Media", href: "/insights" },
    { label: "Join as Partner", href: "/contact?topic=partnership" },
  ] as MegaMenuLink[],
};
