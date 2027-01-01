import type { CurrencyCode } from "@/lib/pricing";

export type ServiceRouteSlug =
  | "/services/website-development"
  | "/services/digital-marketing"
  | "/services/business-automation"
  | "/services/seo"
  | "/services/social-media-marketing"
  | "/amplifyflow";

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDeliverableItem {
  title: string;
  detail: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServicePageConfig {
  slug: ServiceRouteSlug;
  badge: string;
  breadcrumbLabel: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  ogAlt: string;
  serviceType: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  regionalNote: string;
  primaryCtaLabel: string;
  recommendedPackageId: string;
  heroVisual: {
    src: string;
    alt: string;
    caption: string;
  };
  secondaryVisual?: {
    src: string;
    alt: string;
    caption: string;
  };
  overviewHeading: string;
  overviewParagraphs: string[];
  deliverablesHeading: string;
  deliverables: ServiceDeliverableItem[];
  benefitsHeading: string;
  benefits: {
    title: string;
    description: string;
  }[];
  industriesHeading: string;
  industries: string[];
  process: ServiceProcessStep[];
  featuredProjectIds: string[];
  pricingCategory?: "web" | "social" | "onetime";
  faqs: ServiceFaqItem[];
  relatedRoutes: {
    href: ServiceRouteSlug;
    label: string;
    summary: string;
  }[];
  isAmplifyFlow?: boolean;
}

export const SERVICE_LINK_DIRECTORY: {
  href: ServiceRouteSlug;
  label: string;
  shortLabel: string;
}[] = [
  {
    href: "/services/website-development",
    label: "Website Development",
    shortLabel: "Website Development",
  },
  {
    href: "/services/digital-marketing",
    label: "Digital Marketing",
    shortLabel: "Digital Marketing",
  },
  {
    href: "/services/business-automation",
    label: "Business Automation",
    shortLabel: "Business Automation",
  },
  {
    href: "/services/seo",
    label: "Search Engine Optimization (SEO)",
    shortLabel: "SEO Services",
  },
  {
    href: "/services/social-media-marketing",
    label: "Social Media Marketing",
    shortLabel: "Social Media Marketing",
  },
  {
    href: "/amplifyflow",
    label: "AmplifyFlow Platform",
    shortLabel: "AmplifyFlow",
  },
];

export const SERVICE_PAGES: Record<ServiceRouteSlug, ServicePageConfig> = {
  "/services/website-development": {
    slug: "/services/website-development",
    badge: "SERVICE 01 · CUSTOM WEB ENGINEERING",
    breadcrumbLabel: "Website Development",
    seoTitle: "Website Development Agency in Odisha & India",
    seoDescription:
      "Custom Next.js websites engineered for businesses in Jajpur Road, Cuttack, Bhubaneswar, Odisha, across India, and remote international teams. Fast, mobile-first, SEO-ready.",
    ogImage: "/clients/cuttack-desktop.webp",
    ogAlt: "Custom responsive website crafted by AmplifyCO.digital",
    serviceType: "Custom Website Design and Next.js Web Development",
    headline: "Custom Website Development",
    headlineAccent: "Built to Earn Trust.",
    intro:
      "We design and engineer fast, conversion-focused Next.js websites that help businesses communicate clearly, stand out from templates, and turn visitors into genuine enquiries.",
    regionalNote:
      "Partnering closely with founders across Jajpur Road, Cuttack, Bhubaneswar, Odisha, and pan-India—as well as remote international clients worldwide.",
    primaryCtaLabel: "Start Your Website Project",
    recommendedPackageId: "business-website",
    heroVisual: {
      src: "/clients/cuttack-desktop.webp",
      alt: "Cuttack Saree Center NX custom editorial website designed and built by AmplifyCO.digital",
      caption: "Live Client Delivery — Cuttack Saree Center NX (cuttacksareecenternx.store)",
    },
    overviewHeading: "Websites designed around how customers actually make decisions.",
    overviewParagraphs: [
      "A slow or generic website quietly costs growing businesses credibility before a sales conversation ever starts. Instead of forcing your brand into rigid templates, we craft tailored web architectures built with modern React and Next.js.",
      "Every page is structured for effortless mobile reading, instant speed, clean search indexing, and direct action—whether your customers prefer submitting a structured enquiry, browsing a product catalogue, or messaging your team on WhatsApp.",
    ],
    deliverablesHeading: "What Your Website Build Includes",
    deliverables: [
      {
        title: "Custom Editorial UI & Layout",
        detail: "Bespoke typography, spacing, and visual hierarchy tailored to your brand rather than recycled templates.",
      },
      {
        title: "Responsive Mobile Architecture",
        detail: "Crisp reading and effortless thumb navigation across smartphones, tablets, and widescreen desktops.",
      },
      {
        title: "Technical SEO & Speed Optimization",
        detail: "Server-rendered HTML, clean metadata, semantic headings, compressed WebP/AVIF imagery, and fast page load speeds.",
      },
      {
        title: "Lead Forms & WhatsApp Integration",
        detail: "Validated contact workflows, WhatsApp quick-enquiry links, Google Maps embeds, and GA4 event tracking.",
      },
      {
        title: "Google Analytics Setup",
        detail: "Clean consent-aware GA4 instrumentation tracking real enquiries and traffic sources with zero guesswork.",
      },
      {
        title: "First-Year Complimentary Maintenance",
        detail: "Upfront peace of mind with included 1st-year support and clear ₹3,000–₹5,000 annual maintenance afterward.",
      },
    ],
    benefitsHeading: "Why Growing Businesses Upgrade With AmplifyCO.digital",
    benefits: [
      {
        title: "Immediate First-Impression Authority",
        description:
          "Showrooms, wholesalers, and service studios instantly look as credible online as their offline craftsmanship.",
      },
      {
        title: "Cleaner Conversion Paths",
        description:
          "Clear service explanations, transparent scopes, and well-placed CTAs guide prospective buyers straight to enquiry.",
      },
      {
        title: "Built to Scale Into Marketing & Automation",
        description:
          "Your website connects seamlessly with social campaigns, paid landing pages, and AmplifyFlow appointment scheduling.",
      },
    ],
    industriesHeading: "Industries We Build For",
    industries: [
      "Retail Showrooms & Fashion Boutiques",
      "Wholesale & Distribution Businesses",
      "Creative Agencies & Consultancies",
      "Salons, Clinics & Wellness Studios",
      "Automobile Workshops & Service Centres",
      "Local & International Service Brands",
    ],
    process: [
      {
        step: "01",
        title: "Audit & Structure",
        description: "We clarify your offer, target audience, and sitemap so every page serves a clear purpose.",
      },
      {
        step: "02",
        title: "Custom Design System",
        description: "We craft typography, color mood, and mobile-first layouts tailored around your brand identity.",
      },
      {
        step: "03",
        title: "Next.js Engineering & SEO",
        description: "We build fast, accessible pages with clean metadata, schema markup, and optimized assets.",
      },
      {
        step: "04",
        title: "Launch & Care",
        description: "We deploy on custom domains, verify live forms and WhatsApp links, and support you through year one.",
      },
    ],
    featuredProjectIds: [
      "cuttack-saree-center-nx",
      "shri-gopalji-wholesaling",
      "kalingora-media",
    ],
    pricingCategory: "web",
    faqs: [
      {
        question: "How much does a custom business website cost?",
        answer:
          "Our Starter Website packages begin from ₹12,000 (3–4 pages), Business Websites start from ₹18,000 (5–6 pages with custom UI and analytics), and Premium Business Websites start from ₹28,000 (7–8 pages with bespoke motion). USD pricing is also available for international clients.",
      },
      {
        question: "Do you work with businesses outside Odisha or India?",
        answer:
          "Yes. While we actively work with founders across Jajpur Road, Cuttack, Bhubaneswar, and Odisha, all discovery calls, design reviews, and launches are structured smoothly for clients anywhere in India and international remote teams.",
      },
      {
        question: "Will my website work well on mobile phones and rank on Google?",
        answer:
          "Yes. Every build is responsive across mobile viewports, uses optimized Next.js rendering, clean H1–H3 heading hierarchy, canonical tags, sitemap.xml integration, and compressed images.",
      },
      {
        question: "Is website maintenance included after launch?",
        answer:
          "All website packages include complimentary maintenance for the first year, followed by transparent annual maintenance between ₹3,000 and ₹5,000 per year.",
      },
    ],
    relatedRoutes: [
      {
        href: "/services/seo",
        label: "Technical SEO Services",
        summary: "Strengthen organic visibility with schema, Core Web Vitals, and search architecture.",
      },
      {
        href: "/services/business-automation",
        label: "Business Automation",
        summary: "Connect your website enquiries directly to WhatsApp and CRM scheduling.",
      },
      {
        href: "/amplifyflow",
        label: "AmplifyFlow Platform",
        summary: "Add instant QR and online appointment bookings directly alongside your website.",
      },
    ],
  },

  "/services/digital-marketing": {
    slug: "/services/digital-marketing",
    badge: "SERVICE 02 · FULL-FUNNEL CAMPAIGNS",
    breadcrumbLabel: "Digital Marketing",
    seoTitle: "Digital Marketing Services in Odisha & India",
    seoDescription:
      "Targeted digital marketing campaigns, paid ads management, conversion landing pages, and clear monthly reporting for businesses in Jajpur Road, Cuttack, Bhubaneswar & worldwide.",
    ogImage: "/clients/kalingora-desktop.webp",
    ogAlt: "Digital marketing and campaign showcase built by AmplifyCO.digital",
    serviceType: "Digital Marketing and Lead Generation Campaigns",
    headline: "Digital Marketing",
    headlineAccent: "Built Around Real Leads.",
    intro:
      "We unite persuasive messaging, paid campaign management, and high-converting landing pages to bring consistent customer enquiries—without vanity metrics or wasted ad budgets.",
    regionalNote:
      "Helping businesses across Jajpur Road, Cuttack, Bhubaneswar, Odisha, and across India reach ready buyers locally, nationally, and via remote international campaigns.",
    primaryCtaLabel: "Plan Your Growth Campaign",
    recommendedPackageId: "growth-marketing",
    heroVisual: {
      src: "/clients/kalingora-desktop.webp",
      alt: "Kalingora Media dark editorial agency website developed by AmplifyCO.digital",
      caption: "Digital Agency Presence — Kalingora Media (kalingoramedia.online)",
    },
    overviewHeading: "Campaigns connected cleanly from first impression to enquiry.",
    overviewParagraphs: [
      "Running ads to an unclear destination burns budget quickly. Our digital marketing approach aligns the creative hook people see first with a fast, focused website experience designed to answer their questions immediately.",
      "From local discovery across Odisha cities to nationwide product launches and international service outreach, we monitor campaign performance monthly and keep strategy simple and accountable.",
    ],
    deliverablesHeading: "Campaign & Growth Deliverables",
    deliverables: [
      {
        title: "Paid Ads Campaign Management",
        detail: "Structured audience targeting, ad creative alignment, and budget discipline across key acquisition channels.",
      },
      {
        title: "Landing Page & Funnel Alignment",
        detail: "Clear headlines, trust proof, and streamlined contact or WhatsApp capture tuned for higher conversion rates.",
      },
      {
        title: "Competitor & Trend Research",
        detail: "Practical tracking of how category leaders position offers so your messaging stays sharp and distinctive.",
      },
      {
        title: "Monthly Performance Reporting",
        detail: "Readable monthly summaries showing reach, engagement, lead quality, and next-month refinements.",
      },
      {
        title: "Dedicated Monthly Strategy Calls",
        detail: "Direct alignment with our growth team on upcoming launches, seasonal offers, and priority markets.",
      },
    ],
    benefitsHeading: "Outcomes Focused on Clarity & Return",
    benefits: [
      {
        title: "Zero Disconnect Between Ad & Website",
        description:
          "Because our studio handles both creative campaigns and web engineering, visitors always land on cohesive pages.",
      },
      {
        title: "Transparent Monthly Reporting",
        description:
          "Plain-English insights replace inflated agency jargon so founders always know what is driving results.",
      },
      {
        title: "Local Precision + National Scale",
        description:
          "Reach customers in targeted Odisha corridors cleanly or scale campaigns nationally and internationally.",
      },
    ],
    industriesHeading: "Ideal For Growing Teams In",
    industries: [
      "Fashion Showrooms & Apparel Retail",
      "Wholesale Suppliers & Distributors",
      "Salons, Clinics & Local Healthcare",
      "Education, Coaching & Consultants",
      "Automotive Workshops & Detailing Studios",
      "B2B Service & Creative Studios",
    ],
    process: [
      {
        step: "01",
        title: "Market & Offer Audit",
        description: "We identify your highest-margin services, ideal buyers, and gaps in existing customer journeys.",
      },
      {
        step: "02",
        title: "Creative & Funnel Setup",
        description: "We prepare campaign visuals, ad copy, landing sections, and analytics conversion tracking.",
      },
      {
        step: "03",
        title: "Active Campaign Execution",
        description: "We launch structured tests, refine audiences, and route enquiries to your team cleanly.",
      },
      {
        step: "04",
        title: "Monthly Review & Scale",
        description: "We review real performance data with you every month and double down on winning angles.",
      },
    ],
    featuredProjectIds: ["kalingora-media", "cuttack-saree-center-nx"],
    pricingCategory: "social",
    faqs: [
      {
        question: "What is included in your monthly digital marketing retainers?",
        answer:
          "Our retainers span Starter Digital Presence (₹12,000–₹20,000/mo), Growth Marketing (₹22,000–₹35,000/mo), and Premium Growth (₹40,000–₹60,000/mo, which includes paid ads campaign management with ad spend billed separately).",
      },
      {
        question: "Can you pair digital marketing with a new website?",
        answer:
          "Yes. Our One-Time Digital Launch packages (from ₹18,000 to ₹55,000) combine a responsive website, WhatsApp/lead capture, SEO foundation, social posts, and Instagram Reels in one coordinated rollout.",
      },
      {
        question: "How quickly can local businesses in Odisha see traction?",
        answer:
          "Paid local campaigns can begin generating targeted enquiries shortly after launch once creative and landing flows are ready, while organic content and search positioning compound steadily over recurring monthly cycles.",
      },
    ],
    relatedRoutes: [
      {
        href: "/services/social-media-marketing",
        label: "Social Media Marketing & Reels",
        summary: "Consistent Instagram Reels, editorial posts, and monthly content calendars.",
      },
      {
        href: "/services/website-development",
        label: "Custom Website Development",
        summary: "Turn ad clicks into enquiries with fast Next.js landing pages.",
      },
      {
        href: "/services/seo",
        label: "Technical SEO Services",
        summary: "Build long-term organic search visibility alongside paid campaigns.",
      },
    ],
  },

  "/services/business-automation": {
    slug: "/services/business-automation",
    badge: "SERVICE 03 · WORKFLOW & CRM SYSTEMS",
    breadcrumbLabel: "Business Automation",
    seoTitle: "Business Automation & WhatsApp Workflows | Odisha & India",
    seoDescription:
      "Automate appointment scheduling, WhatsApp enquiries, customer follow-ups, and lead routing. Built for businesses in Jajpur Road, Cuttack, Bhubaneswar, India & global teams.",
    ogImage: "/artworks/amplifyflow-overview.jpg",
    ogAlt: "AmplifyFlow business and appointment automation interface",
    serviceType: "Business Workflow Automation, WhatsApp Integration & Appointment Scheduling",
    headline: "Business Automation",
    headlineAccent: "That Works While You Build.",
    intro:
      "Replace manual spreadsheets, missed messages, and double-booked calendars with calm digital workflows—connecting website forms, WhatsApp enquiries, and AmplifyFlow bookings cleanly.",
    regionalNote:
      "Helping service businesses in Jajpur Road, Cuttack, Bhubaneswar, Odisha, and across India save hours weekly—plus remote automation consulting worldwide.",
    primaryCtaLabel: "Automate Your Operations",
    recommendedPackageId: "amplifyflow-automation",
    heroVisual: {
      src: "/artworks/amplifyflow-overview.jpg",
      alt: "AmplifyFlow online booking, desk QR standee, and business dashboard interface",
      caption: "AmplifyFlow — QR booking, customer mobile slot selection & daily dashboard schedule",
    },
    secondaryVisual: {
      src: "/artworks/amplifyflow-workflow.png",
      alt: "Seven-step QR scan to business calendar workflow inside AmplifyFlow",
      caption: "Conflict-protected daily team calendar powered by AmplifyFlow",
    },
    overviewHeading: "Quiet operational systems beneath a human customer experience.",
    overviewParagraphs: [
      "Most growing businesses lose enquiries not from a lack of demand, but from manual bottlenecks: delayed replies on WhatsApp, untracked DM leads, or phone calls needed just to confirm an open appointment slot.",
      "We engineer practical automation tailored to real-world operations—integrating instant WhatsApp routing directly from your website, clean validated lead pipelines, and our flagship AmplifyFlow scheduling engine.",
    ],
    deliverablesHeading: "Automation Capabilities We Deploy",
    deliverables: [
      {
        title: "Online Appointment & QR Standee Booking",
        detail: "Let customers scan a printable reception QR code or open your booking link to reserve open slots with zero login friction.",
      },
      {
        title: "WhatsApp & Enquiry Integration",
        detail: "Pre-structured WhatsApp enquiry flows and automated lead routing so prospects reach the right desk fast.",
      },
      {
        title: "Per-Staff & Capacity Scheduling",
        detail: "Assign working hours per stylist, technician, or consultant while preventing double-bookings automatically.",
      },
      {
        title: "Validated Website Lead Pipelines",
        detail: "Connect contact forms and strategy call modals cleanly to structured database storage and instant notifications.",
      },
    ],
    benefitsHeading: "Operational Advantages Without Complexity",
    benefits: [
      {
        title: "Zero App Downloads for Customers",
        description:
          "Your clients book straight in their mobile browser or WhatsApp—leading to far higher completion rates.",
      },
      {
        title: "Reclaim Staff Time Every Week",
        description:
          "Routine slot checks, price questions, and initial enquiry triage run smoothly in the background.",
      },
      {
        title: "Ready for Multi-Industry Teams",
        description:
          "Tailored cleanly whether you run an auto workshop, hair salon, showroom, clinic, or consultancy.",
      },
    ],
    industriesHeading: "Ideal For Appointment & Enquiry-Driven Businesses",
    industries: [
      "Automobile Service Centres & Car Detailing",
      "Salons, Barbershops & Beauty Studios",
      "Repair, Maintenance & Home Services",
      "Spas, Clinics & Wellness Centres",
      "Photography, Fitness & Yoga Studios",
      "Consultants & B2B Agencies",
    ],
    process: [
      {
        step: "01",
        title: "Workflow Mapping",
        description: "We trace how enquiries, bookings, and customer follow-ups move through your team today.",
      },
      {
        step: "02",
        title: "System Configuration",
        description: "We configure AmplifyFlow service menus, staff hours, WhatsApp routing, and website forms.",
      },
      {
        step: "03",
        title: "Printable QR & Web Sync",
        description: "We generate your custom booking link and reception QR assets connected to live schedules.",
      },
      {
        step: "04",
        title: "Team Onboarding",
        description: "We walk your team through managing daily calendars and tracking incoming enquiries effortlessly.",
      },
    ],
    featuredProjectIds: ["cuttack-saree-center-nx"],
    faqs: [
      {
        question: "Do customers need to install an app to book appointments?",
        answer:
          "No. Through AmplifyFlow, customers simply scan your printable desk QR code or tap your custom web link to choose services, see pricing upfront, and book an open time slot right in their mobile browser.",
      },
      {
        question: "Can you integrate WhatsApp enquiry buttons into an existing business site?",
        answer:
          "Yes. As seen on Cuttack Saree Center NX, we integrate contextual WhatsApp enquiry buttons directly alongside product catalogues and service sections so customers reach you with product context intact.",
      },
      {
        question: "Is business automation only for large companies?",
        answer:
          "Not at all. Small workshops, salons, showrooms, and local clinics in towns like Jajpur Road, Cuttack, and Bhubaneswar often see the largest time savings from simple QR booking and enquiry automation.",
      },
    ],
    relatedRoutes: [
      {
        href: "/amplifyflow",
        label: "Explore AmplifyFlow Platform",
        summary: "Deep dive into printable QR bookings, mobile slot picking & live calendars.",
      },
      {
        href: "/services/website-development",
        label: "Custom Website Development",
        summary: "Build a fast digital storefront wired directly to your automation tools.",
      },
      {
        href: "/services/digital-marketing",
        label: "Digital Marketing Campaigns",
        summary: "Drive steady qualified demand directly into your automated funnel.",
      },
    ],
  },

  "/services/seo": {
    slug: "/services/seo",
    badge: "SERVICE 04 · TECHNICAL & LOCAL SEARCH",
    breadcrumbLabel: "SEO Services",
    seoTitle: "Technical SEO & Search Visibility | Odisha & India",
    seoDescription:
      "Production technical SEO, clean Next.js architecture, Core Web Vitals optimization, and structured data for businesses in Jajpur Road, Cuttack, Bhubaneswar, India & worldwide.",
    ogImage: "/artworks/exhibit-architecture.jpg",
    ogAlt: "Architectural digital structure representing technical SEO precision",
    serviceType: "Technical SEO, Local Search Optimization & Web Performance",
    headline: "Technical SEO",
    headlineAccent: "Built Into the Foundation.",
    intro:
      "Search visibility shouldn't be bolted on as an afterthought. We combine fast server-rendered Next.js architecture, clean schema markup, and clear local positioning so Google understands exactly what you offer.",
    regionalNote:
      "Helping businesses stand out across Jajpur Road, Cuttack, Bhubaneswar, Odisha, pan-India searches, and global remote service categories without spam.",
    primaryCtaLabel: "Audit Your Search Visibility",
    recommendedPackageId: "premium-business-website",
    heroVisual: {
      src: "/clients/gopalji-desktop.webp",
      alt: "Shri Gopalji Wholesaling structured product website developed by AmplifyCO.digital",
      caption: "Structured Category & Speed Architecture — Shri Gopalji Wholesaling",
    },
    overviewHeading: "Clean code, clear intent, and genuine local authority.",
    overviewParagraphs: [
      "Many business websites look acceptable on screen yet remain practically invisible on search engines because of duplicate headings, bloated client-side bundles, missing canonicals, or unindexed pages.",
      "We treat SEO as clean software engineering plus clear human communication—structuring page titles, semantic H1–H3 hierarchies, Open Graph tags, sitemap.xml, robots.txt, and valid JSON-LD structured data.",
    ],
    deliverablesHeading: "Technical & On-Page SEO Deliverables",
    deliverables: [
      {
        title: "Crawlable Site & App Router Architecture",
        detail: "Static/SSR indexable pages, dynamic XML sitemaps, clean robots.txt directives, and canonical URL alignment.",
      },
      {
        title: "Organization, Service & Breadcrumb Schema",
        detail: "Valid JSON-LD structured data giving search engines unambiguous business, service, and navigation context.",
      },
      {
        title: "Core Web Vitals & Asset Optimization",
        detail: "Lazy-loaded below-the-fold media, compressed WebP images, non-blocking scripts, and zero layout shift.",
      },
      {
        title: "Regional & Intent-Led Content Structure",
        detail: "Natural geographic clarity across Odisha, India, and remote services—paired with clear H1/H2/H3 copy.",
      },
    ],
    benefitsHeading: "Sustainable Visibility That Compounds Over Time",
    benefits: [
      {
        title: "Stronger Organic Click-Through Rates",
        description:
          "Unique meta titles, concise descriptions, and social previews ensure your links look trustworthy in search results.",
      },
      {
        title: "Zero Keyword-Stuffing Penalties",
        description:
          "We write in clear, helpful English tailored to real customers—built to stay compliant through search updates.",
      },
      {
        title: "Better User Experience For Every Visitor",
        description:
          "Faster loads and cleaner heading structure improve readability for human visitors as well as search crawlers.",
      },
    ],
    industriesHeading: "Who Benefits Most From Technical SEO",
    industries: [
      "Regional Retailers & Heritage Showrooms",
      "Wholesale Distributors & Manufacturers",
      "Healthcare Clinics, Salons & Local Services",
      "SaaS & Automation Platforms",
      "Creative Agencies & B2B Consultants",
      "Multi-Region Indian & Remote Brands",
    ],
    process: [
      {
        step: "01",
        title: "Technical Crawl Audit",
        description: "We inspect redirects, canonicals, indexing, mobile responsiveness, and Core Web Vitals.",
      },
      {
        step: "02",
        title: "Architecture & Metadata",
        description: "We map clean URLs, dedicated service pages, unique titles, descriptions, and internal linking.",
      },
      {
        step: "03",
        title: "Schema & Speed Tuning",
        description: "We implement Organization, Service, and BreadcrumbList JSON-LD and trim render-blocking scripts.",
      },
      {
        step: "04",
        title: "Analytics Verification",
        description: "We verify sitemap indexing readiness and configure privacy-safe GA4 measurement.",
      },
    ],
    featuredProjectIds: ["shri-gopalji-wholesaling", "cuttack-saree-center-nx", "kalingora-media"],
    pricingCategory: "web",
    faqs: [
      {
        question: "Do you guarantee #1 rankings on Google?",
        answer:
          "No ethical agency guarantees specific rank positions, because search algorithms evaluate domain authority and competition continuously. What we guarantee is clean, standards-compliant Next.js technical SEO, genuine helpful content, fast Core Web Vitals, and proper indexing foundations.",
      },
      {
        question: "Why does website architecture affect SEO so heavily?",
        answer:
          "If search bots encounter broken canonicals, unlinked pages, bloated JavaScript blocking first paint, or one vague single page trying to rank for six unrelated services, visibility suffers. Dedicated service routes solve this cleanly.",
      },
      {
        question: "Can you optimize an existing website as well as build a new one?",
        answer:
          "Yes. We can audit and upgrade your existing Next.js or web platform—or build a fresh search-ready site starting with our Business Website and Premium Business Website tiers.",
      },
    ],
    relatedRoutes: [
      {
        href: "/services/website-development",
        label: "Custom Website Development",
        summary: "Fast Next.js engineering designed around Core Web Vitals and conversions.",
      },
      {
        href: "/services/digital-marketing",
        label: "Digital Marketing Campaigns",
        summary: "Capture immediate demand with paid ads while organic search compounds.",
      },
      {
        href: "/services/business-automation",
        label: "Business Automation",
        summary: "Convert organic search visitors smoothly via WhatsApp & AmplifyFlow.",
      },
    ],
  },

  "/services/social-media-marketing": {
    slug: "/services/social-media-marketing",
    badge: "SERVICE 05 · REELS & CONTENT CONSISTENCY",
    breadcrumbLabel: "Social Media Marketing",
    seoTitle: "Social Media Marketing & Instagram Reels | Odisha & India",
    seoDescription:
      "Monthly Instagram Reels production, editorial posts, content calendars, and profile optimization for brands across Jajpur Road, Cuttack, Bhubaneswar, India & globally.",
    ogImage: "/artworks/exhibit-monograph.jpg",
    ogAlt: "Editorial content direction and brand storytelling showcase",
    serviceType: "Social Media Management and Instagram Reels Production",
    headline: "Social Media Marketing",
    headlineAccent: "With Visual Restraint & Hook.",
    intro:
      "From thoughtful Instagram Reels and crisp visual consistency to steady monthly scheduling—we turn sporadic posting into recognizable brand presence people remember and message.",
    regionalNote:
      "Producing engaging brand storytelling for local leaders in Jajpur Road, Cuttack, Bhubaneswar, and Odisha—and managing social calendars remotely for brands anywhere.",
    primaryCtaLabel: "Explore Social Retainers",
    recommendedPackageId: "growth-marketing",
    heroVisual: {
      src: "/artworks/exhibit-monograph.jpg",
      alt: "Editorial visual direction and social brand storytelling by AmplifyCO.digital",
      caption: "Cohesive visual identity, hook scripting, and monthly publishing systems",
    },
    overviewHeading: "Consistency without creative burnout.",
    overviewParagraphs: [
      "Founders know social presence matters, yet daily operations make it impossible to script hooks, design carousels, edit vertical reels, write captions, and review trends every week.",
      "Our studio steps in as your end-to-end content and publishing partner—keeping your feed aligned with your real business quality while linking audience curiosity back to your website or DM enquiry flow.",
    ],
    deliverablesHeading: "Social Content & Management Scope",
    deliverables: [
      {
        title: "Instagram Reels Editing & Hooks",
        detail: "Structured 2 to 10 high-craft vertical Reels per month shaped with strong opening hooks and pacing.",
      },
      {
        title: "6 to 16 Branded Posts / Month",
        detail: "Thoughtful static and carousel layouts reinforcing visual consistency across every post.",
      },
      {
        title: "Profile, Bio & Highlights Optimization",
        detail: "Clear value statements, organized highlight covers, and clean action links for profile visitors.",
      },
      {
        title: "Caption Copy & Hashtag Research",
        detail: "Clear, conversational writing paired with researched discovery tags rather than recycled copy.",
      },
      {
        title: "Content Calendar & Scheduling",
        detail: "Predictable monthly plans prepared ahead of time so launches never stall.",
      },
    ],
    benefitsHeading: "Built For Long-Term Brand Recall",
    benefits: [
      {
        title: "Visual Quality That Matches Your Brand",
        description:
          "No noisy generic Canva clutter—every frame respects balanced spacing, legibility, and your core palette.",
      },
      {
        title: "DM & Website Enquiry Alignment",
        description:
          "Bios, captions, and calls-to-action direct engaged followers smoothly toward WhatsApp, website bookings, or DMs.",
      },
      {
        title: "Flexible Monthly Retainers",
        description:
          "Clear INR & USD monthly tiers scale seamlessly from Starter Presence to full Growth and Premium retainers.",
      },
    ],
    industriesHeading: "Brands We Help Stand Out Socially",
    industries: [
      "Traditional & Modern Fashion Showrooms",
      "Media Agencies & Creative Studios",
      "Cafes, Hospitality & Lifestyle Brands",
      "Salons, Spas & Grooming Lounges",
      "Founders & Personal Advisory Brands",
      "E-Commerce & D2C Product Launches",
    ],
    process: [
      {
        step: "01",
        title: "Brand & Feed Audit",
        description: "We optimize your bio, highlights, visual rules, and competitor benchmarks.",
      },
      {
        step: "02",
        title: "Monthly Calendar Planning",
        description: "We map post themes, Reel hooks, and launch dates ahead of each month.",
      },
      {
        step: "03",
        title: "Editing & Production",
        description: "Our creative team designs posts, edits vertical Reels, and crafts captions.",
      },
      {
        step: "04",
        title: "Publishing & Insights",
        description: "We schedule consistently and review engagement patterns in your monthly report.",
      },
    ],
    featuredProjectIds: ["kalingora-media", "cuttack-saree-center-nx"],
    pricingCategory: "social",
    faqs: [
      {
        question: "How many posts and Instagram Reels do I get each month?",
        answer:
          "Starter Digital Presence includes 6 posts and 2 Reels/month (₹12,000–₹20,000/mo). Growth Marketing includes 10 posts and 5 Reels/month (₹22,000–₹35,000/mo). Premium Growth includes 14–16 posts and 8–10 Reels/month (₹40,000–₹60,000/mo).",
      },
      {
        question: "Do you handle both scripting ideas and video editing?",
        answer:
          "Yes. We provide hook suggestions, content planning, editing, caption writing, hashtag research, and scheduling so your role stays focused on simple raw footage or approvals.",
      },
      {
        question: "Can we combine social media management with a new website launch?",
        answer:
          "Yes. Our One-Time Digital Launch packages (₹18,000–₹55,000) bundle a custom website together with launch posts and Instagram Reels.",
      },
    ],
    relatedRoutes: [
      {
        href: "/services/digital-marketing",
        label: "Digital Marketing & Paid Ads",
        summary: "Amplify winning content with structured paid lead campaigns.",
      },
      {
        href: "/services/website-development",
        label: "Custom Website Development",
        summary: "Give profile visitors a fast, credible destination built to convert.",
      },
      {
        href: "/amplifyflow",
        label: "AmplifyFlow Platform",
        summary: "Link Instagram bio visitors straight into effortless QR & slot booking.",
      },
    ],
  },

  "/amplifyflow": {
    slug: "/amplifyflow",
    badge: "FLAGSHIP PLATFORM · BY AMPLIFYCO.DIGITAL",
    breadcrumbLabel: "AmplifyFlow",
    seoTitle: "AmplifyFlow — QR Appointment & Business Management Platform",
    seoDescription:
      "Online appointments, printable desk QR bookings, and conflict-free team scheduling built by AmplifyCO.digital. For auto workshops, salons, clinics, studios across India & beyond.",
    ogImage: "/artworks/amplifyflow-overview.jpg",
    ogAlt: "AmplifyFlow online booking, printable QR standee, and business dashboard",
    serviceType: "Appointment Scheduling and Business Operations SaaS Platform",
    headline: "AmplifyFlow.",
    headlineAccent: "Let Customers Book.",
    intro:
      "Online appointments, printable reception QR standee bookings, and daily team scheduling in one simple workspace—built by AmplifyCO.digital for workshops, salons, clinics, studios, and consultants.",
    regionalNote:
      "Engineered in India for service teams across Jajpur Road, Cuttack, Bhubaneswar, Odisha, pan-India, and remote appointment businesses worldwide.",
    primaryCtaLabel: "Launch AmplifyFlow Portal",
    recommendedPackageId: "amplifyflow-setup",
    heroVisual: {
      src: "/artworks/amplifyflow-overview.jpg",
      alt: "AmplifyFlow hero interface showing printable QR booking standee and mobile slot picker",
      caption: "From reception QR scan or shareable link to confirmed schedule in seconds",
    },
    secondaryVisual: {
      src: "/artworks/amplifyflow-workflow.png",
      alt: "AmplifyFlow live interactive 7-step appointment workflow and daily calendar view",
      caption: "Live service selection, staff assignment & conflict-protected daily calendar",
    },
    overviewHeading: "One workspace built to stay calm as bookings grow.",
    overviewParagraphs: [
      "Too many capable service teams lose bookings in back-and-forth phone calls or double-booked notebooks. AmplifyFlow gives your business a clean public booking storefront (/book/your-business) alongside a conflict-protected daily calendar.",
      "Customers never need an app download or account login—they simply scan your printable desk QR standee or tap your link, view transparent service pricing and durations upfront, choose an open time or stylist, and confirm.",
    ],
    deliverablesHeading: "Inside the AmplifyFlow Platform",
    deliverables: [
      {
        title: "Printable Reception QR Standee",
        detail: "Instant walk-in convenience: customers scan your counter QR code to inspect services and book right in their browser.",
      },
      {
        title: "No-Login Mobile Booking UI",
        detail: "Shareable public URLs showcase prices, service durations, and open time slots cleanly with zero download friction.",
      },
      {
        title: "Conflict & Capacity Protection",
        detail: "Smart availability rules prevent double-booking while supporting per-stylist or capacity-based schedules.",
      },
      {
        title: "Daily Team Calendar View",
        detail: "See every confirmed booking, assigned staff member, and open slot on one clear daily dashboard.",
      },
    ],
    benefitsHeading: "Why Service Teams Choose AmplifyFlow",
    benefits: [
      {
        title: "Faster Walk-In & Online Bookings",
        description:
          "Customers book their own slot at reception or online without waiting on hold or messaging back and forth.",
      },
      {
        title: "Adapts Across Every Service Format",
        description:
          "Switch cleanly between stylist selection in salons, bay scheduling in auto workshops, or consultation slots.",
      },
      {
        title: "Seamless AmplifyCO.digital Integration",
        description:
          "We connect AmplifyFlow straight into your custom website, Google profile link, and Instagram bio.",
      },
    ],
    industriesHeading: "Built For Appointment-Based Service Businesses",
    industries: [
      "Automobile Service Centres",
      "Car Wash & Detailing Studios",
      "Salons & Barbershops",
      "Repair & Maintenance Teams",
      "Spas & Wellness Centres",
      "Photography, Fitness, Clinics & Consultants",
    ],
    process: [
      {
        step: "01",
        title: "QR Scan or Booking Link",
        description: "Customer scans your desk QR standee or opens your business booking URL in any browser.",
      },
      {
        step: "02",
        title: "Service & Slot Selection",
        description: "Visitor reviews clear service pricing and duration, chooses a staff member or open slot.",
      },
      {
        step: "03",
        title: "Instant Confirmation",
        description: "Appointment confirms cleanly without requiring customer account passwords or downloads.",
      },
      {
        step: "04",
        title: "Live Business Dashboard",
        description: "Your daily team calendar updates instantly with conflict and capacity protection active.",
      },
    ],
    featuredProjectIds: ["cuttack-saree-center-nx"],
    faqs: [
      {
        question: "Where do I access or try AmplifyFlow?",
        answer:
          "You can launch the live interactive preview and platform directly at flow.amplifycodigital.online—or use the Launch AmplifyFlow Portal button right on this page.",
      },
      {
        question: "What types of businesses can use AmplifyFlow?",
        answer:
          "AmplifyFlow supports automobile workshops, car wash & detailing shops, salons, barbershops, spas, clinics, repair teams, photography studios, fitness studios, pet groomers, and consultants.",
      },
      {
        question: "Can AmplifyCO.digital set up AmplifyFlow alongside my business website?",
        answer:
          "Yes. Our studio configures your service catalogue, staff hours, printable QR artwork, and embeds booking links cleanly across your website and Instagram profile.",
      },
    ],
    relatedRoutes: [
      {
        href: "/services/business-automation",
        label: "Business Automation Services",
        summary: "Pair AmplifyFlow with WhatsApp enquiry routing and CRM workflows.",
      },
      {
        href: "/services/website-development",
        label: "Custom Website Development",
        summary: "Integrate online bookings natively inside a custom Next.js website.",
      },
      {
        href: "/services/digital-marketing",
        label: "Digital Marketing Campaigns",
        summary: "Send targeted local and social traffic straight to your booking storefront.",
      },
    ],
    isAmplifyFlow: true,
  },
};

export type { CurrencyCode };
