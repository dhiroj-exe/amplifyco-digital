export interface StudioService {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  recommendedPackageId: string;
  recommendedPackageLabel: string;
  outcomeSummary: string;
  idealFor: string;
}

export const studioServices: StudioService[] = [
  {
    id: "web",
    number: "01",
    title: "Custom Website Development",
    tagline: "Fast, conversion-focused websites built to earn trust.",
    description:
      "We design and build modern responsive websites using Next.js and structured messaging—turning first-time visitors into paying customers.",
    deliverables: [
      "Custom UI & Editorial Layout",
      "Responsive Mobile Architecture",
      "SEO Structure & Fast Page Load Speed",
      "Lead Capture & WhatsApp Integration",
    ],
    recommendedPackageId: "business-website",
    recommendedPackageLabel: "Business Website — From ₹18,000",
    outcomeSummary: "Turn online visitors into qualified inquiries from day one.",
    idealFor: "Growing businesses upgrading from outdated sites or building a credible launch presence.",
  },
  {
    id: "content",
    number: "02",
    title: "Video Storytelling & Reels",
    tagline: "Short-form content crafted to build genuine brand recall.",
    description:
      "Instagram Reels and branded video assets shaped with strong hooks, thoughtful pacing, and visual consistency—designed to hold attention and grow your reach.",
    deliverables: [
      "Instagram Reels Production & Editing",
      "Hook & Narrative Scripting",
      "Visual Direction & Brand Consistency",
      "Content & Competitor Review",
    ],
    recommendedPackageId: "growth-marketing",
    recommendedPackageLabel: "Growth Marketing — ₹22,000–₹35,000/mo",
    outcomeSummary: "Build consistent visibility and memorable brand recognition.",
    idealFor: "Brands that want high-performing video content without managing production in-house.",
  },
  {
    id: "social",
    number: "03",
    title: "Social Media Management",
    tagline: "Consistent publishing and clear brand positioning.",
    description:
      "End-to-end social media execution—covering monthly content calendars, profile optimization, copywriting, hashtag planning, and steady scheduling.",
    deliverables: [
      "Monthly Content Calendar & Planning",
      "Profile, Bio & Highlights Optimization",
      "Caption Writing & Hashtag Strategy",
      "Consistent Publishing & Scheduling",
    ],
    recommendedPackageId: "starter-digital-presence",
    recommendedPackageLabel: "Starter Digital Presence — ₹12,000–₹20,000/mo",
    outcomeSummary: "Stay active, cohesive, and discoverable across your key channels.",
    idealFor: "Founders who want reliable social momentum every week without manual posting.",
  },
  {
    id: "strategy",
    number: "04",
    title: "Paid Growth & Lead Campaigns",
    tagline: "Structured campaigns built around measurable return.",
    description:
      "Full-funnel digital launch campaigns uniting high-converting landing pages, paid ad management, automated lead follow-up, and clear monthly reporting.",
    deliverables: [
      "Paid Ads Campaign Management",
      "Landing Page & Funnel Optimization",
      "Analytics & Monthly Performance Reports",
      "Dedicated Monthly Strategy Calls",
    ],
    recommendedPackageId: "premium-growth",
    recommendedPackageLabel: "Premium Growth — ₹40,000–₹60,000/mo",
    outcomeSummary: "Generate steady customer leads with full visibility into performance.",
    idealFor: "Established businesses ready to scale customer acquisition systematically.",
  },
];

export const methodologySteps = [
  {
    num: "01",
    title: "Discovery & Audit",
    description:
      "We review your current website, marketing presence, and customer journey to pinpoint what is holding growth back.",
  },
  {
    num: "02",
    title: "Clear Strategy & Plan",
    description:
      "We map your brand positioning, site structure, and monthly content calendar so every channel communicates one clear message.",
  },
  {
    num: "03",
    title: "Build & Production",
    description:
      "Our team builds your website, edits your reels, and connects your AmplifyFlow lead and booking workflows.",
  },
  {
    num: "04",
    title: "Launch & Ongoing Growth",
    description:
      "We launch cleanly, monitor real visitor and lead performance, and refine your campaigns each month.",
  },
];

export interface AmplifyFlowLayer {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  outcome: string;
}

export const amplifyFlowLayers: AmplifyFlowLayer[] = [
  {
    id: "capture",
    code: "STEP 01",
    name: "Lead Capture & Inquiry Routing",
    subtitle: "Organize every inquiry from website forms, WhatsApp, and DMs.",
    description:
      "Unifies website contact forms, service package requests, meeting bookings, and social inquiries into one reliable pipeline so no prospect is missed.",
    capabilities: [
      "Package-aware inquiry routing",
      "Automated strategy call scheduling",
      "Clean, validated database capture",
    ],
    outcome: "Zero lost leads and faster response times for prospective clients.",
  },
  {
    id: "production",
    code: "STEP 02",
    name: "Planned Content & Reels Workflow",
    subtitle: "Predictable monthly publishing without last-minute scrambling.",
    description:
      "Aligns posts, Instagram Reels, scripting hooks, and captions around a shared monthly schedule designed for consistent reach.",
    capabilities: [
      "Monthly content calendar & hooks",
      "Consistent brand visual identity",
      "Profile, bio & highlights optimization",
    ],
    outcome: "Steady audience growth backed by cohesive brand storytelling.",
  },
  {
    id: "web",
    code: "STEP 03",
    name: "Conversion Website & Funnels",
    subtitle: "Fast web pages designed to guide visitors toward action.",
    description:
      "Pairs responsive Next.js development with clean SEO structure, transparent pricing flows, and effortless call-to-action placement.",
    capabilities: [
      "Conversion-focused page hierarchy",
      "SEO structure & analytics setup",
      "1st year complimentary maintenance",
    ],
    outcome: "Higher visitor confidence and stronger conversion from traffic to inquiry.",
  },
  {
    id: "reporting",
    code: "STEP 04",
    name: "Monthly Review & Optimization",
    subtitle: "Clear performance visibility that informs every next step.",
    description:
      "Provides practical monthly summaries, competitor positioning updates, and focused strategy adjustments based on real numbers.",
    capabilities: [
      "Monthly analytics & performance reports",
      "Competitor & market trend tracking",
      "Dedicated strategy alignment calls",
    ],
    outcome: "Smarter marketing decisions backed by measurable business progress.",
  },
];

export interface ClientProject {
  id: string;
  index: string;
  clientName: string;
  ownerName?: string;
  industry: string;
  websiteUrl: string;
  domainLabel: string;
  logoSrc: string;
  desktopImage: string;
  mobileImage: string;
  services: string[];
  description: string;
  highlights: string[];
  accentColor: string;
  reviewVideoSrc?: string;
  reviewPosterSrc?: string;
}

export const clientProjects: ClientProject[] = [
  {
    id: "cuttack-saree-center-nx",
    index: "01",
    clientName: "Cuttack Saree Center NX",
    ownerName: "Anurag Pathal",
    industry: "Fashion & Traditional Sarees",
    websiteUrl: "https://cuttacksareecenternx.store/",
    domainLabel: "cuttacksareecenternx.store",
    logoSrc: "/clients/cuttack-logo.webp",
    desktopImage: "/clients/cuttack-desktop.webp",
    mobileImage: "/clients/cuttack-mobile.webp",
    services: [
      "Website Design",
      "Web Development",
      "Digital Product Catalogue",
      "WhatsApp Enquiry Integration",
    ],
    description:
      "Designed and built an editorial heritage website showcasing Odisha's traditional weaves and silk collections—paired with an organized digital product catalogue and direct WhatsApp enquiry flow for customers.",
    highlights: [
      "Showroom welcome sequence rooted in traditional heritage",
      "Browsable digital saree catalogue across signature collections",
      "One-tap WhatsApp boutique enquiry integration for instant assistance",
    ],
    accentColor: "#B45309",
    reviewVideoSrc: "/videos/cuttack-saree-review.mp4",
    reviewPosterSrc: "/clients/cuttack-review-poster.webp",
  },
  {
    id: "shri-gopalji-wholesaling",
    index: "02",
    clientName: "Shri Gopalji Wholesaling",
    industry: "Footwear & Wholesale",
    websiteUrl: "https://gopaljiwholesaling.shop/",
    domainLabel: "gopaljiwholesaling.shop",
    logoSrc: "/clients/gopalji-logo.svg",
    desktopImage: "/clients/gopalji-desktop.webp",
    mobileImage: "/clients/gopalji-mobile.webp",
    services: ["Website Design", "Web Development"],
    description:
      "Built a clean, approachable online footwear storefront tailored for wholesale buyers and everyday shoppers—highlighting shoes, slippers, and sandals cleanly across desktop and mobile.",
    highlights: [
      "Structured browsing across shoes, slippers, sandals, and new arrivals",
      "Clear presentation for both wholesale buyers and individual customers",
      "Fast responsive layout built for effortless product discovery",
    ],
    accentColor: "#3B82F6",
  },
  {
    id: "kalingora-media",
    index: "03",
    clientName: "Kalingora Media",
    industry: "Media & Marketing",
    websiteUrl: "https://kalingoramedia.online/",
    domainLabel: "kalingoramedia.online",
    logoSrc: "/clients/kalingora-logo.png",
    desktopImage: "/clients/kalingora-desktop.webp",
    mobileImage: "/clients/kalingora-mobile.webp",
    services: ["Website Design", "Web Development"],
    description:
      "Created a sharp, dark-toned creative agency presence that communicates branding, reels production, and paid media marketing services with clear visual hierarchy.",
    highlights: [
      "Showreel-focused creative studio hero and visual pacing",
      "Dedicated sector storytelling and marketing capabilities showcase",
      "Streamlined project inquiry path for prospective brand clients",
    ],
    accentColor: "#8B5CF6",
  },
];

export interface ClientTestimonial {
  id: string;
  index: string;
  clientName: string;
  ownerName?: string;
  industry: string;
  websiteUrl: string;
  logoSrc: string;
  posterSrc: string;
  videoSrc?: string;
  videoTitle: string;
  videoStatus: string;
  hasVideoFeatured: boolean;
  published: boolean;
  approvedQuote?: string;
  /** Draft wording supplied for review; remains unpublished until client approval. */
  draftQuote: string;
  deliveredSummary: string;
  accentColor: string;
}

export const clientTestimonials: ClientTestimonial[] = [
  {
    id: "cuttack-saree-testimonial",
    index: "01",
    clientName: "Cuttack Saree Center NX",
    ownerName: "Anurag Pathal",
    industry: "Fashion & Traditional Sarees",
    websiteUrl: "https://cuttacksareecenternx.store/",
    logoSrc: "/clients/cuttack-logo.webp",
    posterSrc: "/clients/cuttack-review-poster.webp",
    videoSrc: "/videos/cuttack-saree-review.mp4",
    videoTitle: "Client Review · Cuttack Saree Center NX",
    videoStatus: "Genuine vertical review featuring Cuttack Saree Center NX (Owner: Anurag Pathal).",
    hasVideoFeatured: true,
    published: true,
    approvedQuote:
      "We wanted a website that reflected the traditional identity of our store while giving customers a modern browsing experience. AmplifyCO.digital understood exactly what we needed. The website beautifully presents our collections and makes it easier for customers to enquire about our products.",
    draftQuote:
      "We wanted a website that reflected the traditional identity of our store while giving customers a modern browsing experience. AmplifyCO.digital understood exactly what we needed. The website beautifully presents our collections and makes it easier for customers to enquire about our products.",
    deliveredSummary:
      "Website design, custom development, interactive saree catalogue, and direct WhatsApp enquiry flow.",
    accentColor: "#B45309",
  },
  {
    id: "gopalji-testimonial",
    index: "02",
    clientName: "Shri Gopalji Wholesaling",
    industry: "Footwear & Wholesale",
    websiteUrl: "https://gopaljiwholesaling.shop/",
    logoSrc: "/clients/gopalji-logo.svg",
    posterSrc: "/clients/gopalji-mobile.webp",
    videoTitle: "Partner Showcase · Shri Gopalji Wholesaling",
    videoStatus: "Footwear & Wholesale storefront partner review.",
    hasVideoFeatured: false,
    published: true,
    approvedQuote:
      "We wanted to establish an online presence for our wholesale business without making things complicated for our customers. AmplifyCO.digital understood our requirements and delivered a professional website that presents our business clearly. The entire process was straightforward and comfortable.",
    draftQuote:
      "We wanted to establish an online presence for our wholesale business without making things complicated for our customers. AmplifyCO.digital understood our requirements and delivered a professional website that presents our business clearly. The entire process was straightforward and comfortable.",
    deliveredSummary:
      "Responsive footwear website design and development serving both wholesale and retail visitors.",
    accentColor: "#3B82F6",
  },
  {
    id: "kalingora-testimonial",
    index: "03",
    clientName: "Kalingora Media",
    industry: "Media & Marketing",
    websiteUrl: "https://kalingoramedia.online/",
    logoSrc: "/clients/kalingora-logo.png",
    posterSrc: "/clients/kalingora-mobile.webp",
    videoTitle: "Partner Showcase · Kalingora Media",
    videoStatus: "Media & Marketing creative studio partner review.",
    hasVideoFeatured: false,
    published: true,
    approvedQuote:
      "Being a creative agency ourselves, we wanted a website that reflected our vision and creative identity. AmplifyCO.digital understood our expectations and brought them together through a modern, professional design. We particularly appreciated their attention to the visual details.",
    draftQuote:
      "Being a creative agency ourselves, we wanted a website that reflected our vision and creative identity. AmplifyCO.digital understood our expectations and brought them together through a modern, professional design. We particularly appreciated their attention to the visual details.",
    deliveredSummary:
      "Custom agency website design and development built around showreel storytelling and client enquiries.",
    accentColor: "#8B5CF6",
  },
];

export interface SpatialExhibit {
  id: string;
  index: string;
  title: string;
  classification: string;
  status: string;
  previewUrl: string;
  image: string;
  summary: string;
  purpose: string;
  features: string[];
  businessValue: string;
  details: string[];
  href: string;
  ctaLabel: string;
}

export const spatialExhibits: SpatialExhibit[] = clientProjects.map((project) => ({
  id: project.id,
  index: project.index,
  title: project.clientName,
  classification: project.industry,
  status: "Live Client Website",
  previewUrl: project.domainLabel,
  image: project.desktopImage,
  summary: project.description,
  purpose: project.description,
  features: project.highlights,
  businessValue: project.services.join(" · "),
  details: project.services,
  href: project.websiteUrl,
  ctaLabel: "Visit Website",
}));
