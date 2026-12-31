export interface CaseStudyVisual {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  cardTitle?: string;
  titleLines: [string, string];
  category: string;
  badge: string;
  statusLabel: string;
  year: string;
  kind?: "ux" | "ai-app";
  featured?: boolean;
  behanceUrl?: string;
  interactiveUrl?: string;
  prototypePlaceholder?: string;
  disclaimer?: string;
  publishedDate: string;
  tools: string[];
  coverImage: string;
  coverPosition?: string;
  heroImage: string;
  heroBg?: string;
  summary: string;
  client: string;
  role: string;
  team: string;
  duration: string;
  goal: string;
  wireframe: string;
  wireframeBlocks: { label: string; note: string }[];
  wireframeImages: CaseStudyVisual[];
  processIntro: string;
  processSteps: { number: string; title: string; detail: string }[];
  processImages: CaseStudyVisual[];
  prototype: string;
  prototypeImages: CaseStudyVisual[];
  result: string;
  kpis: {
    percent: number;
    value: string;
    label: string;
    kind: "Achieved" | "Target" | "Projected" | "Sample Data" | "Deliverable";
  }[];
  trend?: {
    title: string;
    subtitle: string;
    status: "Achieved" | "Target" | "Projected" | "Sample Data";
    period: string;
    sampleSize: string;
    data: number[];
    labels: string[];
    baseline: number;
    beforeValue: string;
    afterValue: string;
    unit: string;
  };
}

export interface LiveToolItem {
  id: string;
  name: string;
  status: string;
  category: "Systems" | "Research" | "Web";
  tag: string;
  summary: string;
  href: string;
  metrics: string;
}

export interface WritingPost {
  title: string;
  subtitle: string;
  date: string;
  tag: string;
  href: string;
}

export interface CredentialItem {
  key: string;
  label: string;
  issuer: string;
  year: string;
  detail: string;
  verifyUrl: string;
}

export const NIRAJ = {
  brand: "Niraj",
  name: "Niraj Kumar",
  city: "Bengaluru, India",
  latitude: 12.9716,
  longitude: 77.5946,
  timeZone: "Asia/Kolkata",
  avatar: "/images/niraj-avatar.jpg",
  roles: ["AI Product Designer"],
  eyebrow: "Design, craft, ship.",
  email: "withraaj@gmail.com",
  phone: "+91-9113326023",
  linkedin: "https://www.linkedin.com/in/niiraj",
  behance: "https://www.behance.net/nirajkumar430",
  dribbble: "https://dribbble.com/withraaj",
  twitter: "https://x.com/Im_Niiraz",
  github: "", // [GITHUB_PROFILE_URL]
  resumeUrl: "/Niraj_Kumar_Resume.pdf",
  copyright: "© 2026 · +91-9113326023 · Immediate Joiner",
} as const;

export const CREDENTIALS: Record<string, CredentialItem> = {
  accessibility: {
    key: "accessibility",
    label: "WCAG 2.1 AA Accessibility",
    issuer: "Coursera · Accessibility & Inclusive Design",
    year: "2024",
    detail:
      "Audited contrast ratios, focus states, touch targets, and error messaging across clinical dashboards and consumer booking apps.",
    verifyUrl: "https://www.linkedin.com/in/niiraj",
  },
  uxResearch: {
    key: "uxResearch",
    label: "UX Research & Analytics",
    issuer: "7 Hospital Interviews · GA4, Clarity & Hotjar",
    year: "2023–2026",
    detail:
      "Ran 7 structured stakeholder interviews for Hospital Patient OS and used Microsoft Clarity & Hotjar sessions on Caregiver prototypes.",
    verifyUrl: "/work/di-health-hospital-system",
  },
  designSystems: {
    key: "designSystems",
    label: "Design Systems Architecture",
    issuer: "100+ Auto-Layout & Semantic Token Components",
    year: "2024–2026",
    detail:
      "Built a documented token and component library across clinical tablets and web dashboards with 7-state edge-case coverage.",
    verifyUrl: "/design-system",
  },
  wireframing: {
    key: "wireframing",
    label: "End-to-End Wireframing & Prototyping",
    issuer: "UI/UX Training · Internshala & Coursera",
    year: "2023–2024",
    detail:
      "Structured information architecture, multi-role user flows, interactive prototypes, and clinical tablet workflows.",
    verifyUrl: "https://www.linkedin.com/in/niiraj",
  },
};

export interface LiveProjectItem {
  slug: string;
  name: string;
  description: string;
  role: string;
  year: string;
  outcome: string;
  url: string;
  screenshot: string;
  category: string;
  badge: string;
  caption: string;
  featured?: boolean;
}

export const LIVE_PROJECTS: LiveProjectItem[] = [
  {
    slug: "gudtree",
    name: "GudTree",
    description:
      "Clean-eating & healthy snacking label-audit platform for India",
    role: "UI/UX & Web Designer",
    year: "2025",
    outcome: "Designed and shipped multi-page label-audit portal and category browsing UI.",
    url: "https://www.gudtree.in/",
    screenshot: "/projects/gudtree.png",
    category: "FOOD & HEALTH",
    badge: "LIVE PROJECT",
    caption: "UI/UX & Web Designer · 2025",
  },
  {
    slug: "apexchief",
    name: "ApexChief",
    description: "Business, technology & global news platform",
    role: "UI/UX & Web Designer",
    year: "2025",
    outcome: "Designed editorial layout hierarchy, category navigation, and responsive reading views.",
    url: "https://www.apexchief.com/",
    screenshot: "/projects/apexchief.png",
    category: "MEDIA & NEWS",
    badge: "LIVE PROJECT",
    caption: "UI/UX & Web Designer · 2025",
  },
  {
    slug: "memories-by-hemant",
    name: "Memories by Hemant",
    description: "Editorial wedding & portrait photography portfolio",
    role: "UI/UX & Web Designer",
    year: "2025",
    outcome: "Designed and shipped gallery showcase website with booking inquiry flow.",
    url: "https://www.memoriesbyhemant.in/",
    screenshot: "/projects/memoriesbyhemant.png",
    category: "PHOTOGRAPHY",
    badge: "LIVE PROJECT",
    caption: "UI/UX & Web Designer · 2025",
  },
  {
    slug: "sunil-photography",
    name: "Sunil Photography",
    description: "Event & wedding photography portfolio",
    role: "UI/UX & Web Designer",
    year: "2025",
    outcome: "Designed responsive showcase pages and service inquiry contact flow.",
    url: "https://sunil-photography-patawa.vercel.app/",
    screenshot: "/projects/sunil-photography.png",
    category: "PHOTOGRAPHY",
    badge: "LIVE PROJECT",
    caption: "UI/UX & Web Designer · 2025",
  },
  {
    slug: "ganesha-digital-marketing-course",
    name: "Ganesha Digital Marketing Course",
    description: "Course curriculum & admission landing page",
    role: "UI/UX & Web Designer",
    year: "2025",
    outcome: "Structured syllabus breakdown, FAQ flow, and student inquiry conversion funnel.",
    url: "https://digital-marketing-eight-sand.vercel.app/",
    screenshot: "/projects/ganesha-digital.png",
    category: "EDTECH LANDING",
    badge: "LIVE PROJECT",
    caption: "UI/UX & Web Designer · 2025",
  },
  {
    slug: "ortho-doc-madvin",
    name: "Ortho Doc Madvin",
    description: "Orthopaedic specialist clinic website",
    role: "UI/UX & Web Designer",
    year: "2025",
    outcome: "Designed clinic overview, treatment directory, and patient appointment request flow.",
    url: "https://ortho-doc-madvin.vercel.app/",
    screenshot: "/projects/ortho-doc-madvin.png",
    category: "HEALTHCARE",
    badge: "LIVE PROJECT",
    caption: "UI/UX & Web Designer · 2025",
  },
  {
    slug: "asutosh-photography",
    name: "Asutosh Photography",
    description: "Commercial & wedding photography website",
    role: "UI/UX & Web Designer",
    year: "2025",
    outcome: "Designed gallery-first portfolio navigation and client shoot inquiry form.",
    url: "https://www.asutoshphotography.com/",
    screenshot: "/projects/asutosh-photography.png",
    category: "PHOTOGRAPHY",
    badge: "LIVE PROJECT",
    caption: "UI/UX & Web Designer · 2025",
  },
  {
    slug: "ganesha-digiads",
    name: "Ganesha DigiAds",
    description: "Digital marketing agency website",
    role: "UI/UX & Web Designer",
    year: "2025",
    outcome: "Designed B2B service pages, case overview blocks, and consultation lead form.",
    url: "https://www.ganeshadigiads.in/",
    screenshot: "/projects/ganesha-digiads.png",
    category: "AGENCY",
    badge: "LIVE PROJECT",
    caption: "UI/UX & Web Designer · 2025",
  },
  {
    slug: "gaya-ji-pind-sewa",
    name: "Gaya Ji Pind Sewa",
    description: "Pind daan sewa & ritual booking website, Gaya",
    role: "UI/UX & Web Designer",
    year: "2025",
    outcome: "Designed accessible Hindi/English ritual guide and online sewa booking site.",
    url: "https://gayajipindsewa.com/",
    screenshot: "/projects/gayajipindsewa.png",
    category: "PILGRIMAGE SEWA",
    badge: "LIVE PROJECT",
    caption: "UI/UX & Web Designer · 2025",
  },
];

export const LIVE_TOOLS: LiveToolItem[] = [
  {
    id: "di-system",
    name: "Clinical HMS Design System",
    status: "LIVE",
    category: "Systems",
    tag: "DESIGN SYSTEM",
    summary:
      "100+ Auto-Layout and semantic variable components built on Nunito Sans for clinical tablets and web dashboards, documented with token specs.",
    href: "/design-system",
    metrics: "100+ Components · Tokenized",
  },
  {
    id: "ai-command",
    name: "AI Job Command Center",
    status: "LOCAL BUILD",
    category: "Web",
    tag: "FASTAPI + GEMINI",
    summary:
      "Personal full-stack automation workspace pairing structured job-board parsing, resume generation, and recruiter outreach templates.",
    href: "/#about",
    metrics: "Python · FastAPI · Playwright",
  },
  {
    id: "hourly-matrix",
    name: "4-App Hospitality UX Audit",
    status: "CASE PROOF",
    category: "Research",
    tag: "UX BENCHMARK",
    summary:
      "Competitive evaluation of Brevistay, Bag2Bag, MiStay, and OYO Hourly across 9 booking features that informed Hourly Rooms' 3-step checkout.",
    href: "/work/hourly-rooms",
    metrics: "4 Competitors · 9 Criteria",
  },
  {
    id: "wcag-kit",
    name: "7-State Handoff Checklist",
    status: "LIVE",
    category: "Systems",
    tag: "DESIGN OPS",
    summary:
      "Production Figma handoff protocol covering Ideal, Empty, Loading, Error, Offline, Partial, and Long-Text Overflow states before dev sprint review.",
    href: "/design-system#states",
    metrics: "WCAG 2.1 AA · 7 States",
  },
  {
    id: "umeed-flows",
    name: "Dual-Emotion IA Framework",
    status: "CASE PROOF",
    category: "Research",
    tag: "MOBILE IA",
    summary:
      "Splash fork architecture separating urgent SOS ambulance dispatch from calm charity donation flows across 50+ mobile wireframes.",
    href: "/work/umeed-foundation",
    metrics: "Splash Fork · 50+ Wireframes",
  },
  {
    id: "swiss-portfolio",
    name: "Portfolio Blueprint System",
    status: "LIVE",
    category: "Web",
    tag: "NEXT.JS + TAILWIND",
    summary:
      "Modular Swiss grid architecture, command palette (⌘K), interactive walkthroughs, and grounded AI Q&A built with React and Next.js.",
    href: "/design-system",
    metrics: "Next.js · Tokens · ⌘K",
  },
];

export const WRITING_POSTS: WritingPost[] = [
  {
    title: "Engineering Limits Changed My Design: Building a Tablet Rx Drawer",
    subtitle:
      "Why clinic Wi-Fi constraints and 4-role sync pushed a pivot from nested prescription modals to a two-pane Dose 1 / Dose 2 workspace.",
    date: "Dec 2026",
    tag: "LINKEDIN POST",
    href: "https://www.linkedin.com/feed/update/urn:li:share:7533886344725708800/",
  },
  {
    title: "Designing a Digital OPD Token Queue to Target Shorter Clinic Waits",
    subtitle:
      "Case notes from 7 hospital interviews translating paper-token confusion into a color-coded OPD queue and printable WhatsApp summaries.",
    date: "Dec 2026",
    tag: "CASE NOTES",
    href: "/work/di-health-hospital-system",
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "di-health-hospital-system",
    index: "01",
    title: "Hospital Patient Management System",
    cardTitle: "Hospital Patient Management System – Tablet & Web App",
    titleLines: ["Hospital", "Patient OS"],
    category: "HEALTHCARE OS",
    badge: "FEATURED",
    statusLabel: "UX Case Study · Client Product",
    year: "2025",
    kind: "ux",
    featured: true,
    behanceUrl:
      "https://www.behance.net/gallery/234416003/Hospital-Patient-Management-System-Tablet-Web-App",
    publishedDate: "Sep 2025",
    tools: ["Figma", "Miro", "Notion", "Adobe Photoshop"],
    coverImage: "/behance/di-health/cover.webp",
    coverPosition: "object-top",
    heroImage: "/behance/di-health/hero.webp",
    heroBg: "#FFFFFF",
    summary:
      "A tablet-first hospital management system and companion web portal unifying receptionists, doctors, lab technicians, pharmacists, and patients.",
    client: "Healthcare SaaS Client (at ICEM Infonet)",
    role: "Senior UI/UX Designer",
    team: "Solo Designer · Product Manager · 4+ Engineers",
    duration: "7 weeks",
    goal: "Eliminate paper slips, manual token queues, and departmental silos across hospital operations by building a tablet-first workflow for clinical staff and clearer OPD queue visibility for patients.",
    wireframe:
      "Mapped end-to-end multi-role information architecture branching from a central dashboard into Doctor, Lab Technician, Pharmacy, and Receptionist workspaces—replacing nested prescription modals with a two-pane Dose 1 / Dose 2 slide-over drawer to reduce reload bottlenecks on clinic Wi-Fi.",
    wireframeBlocks: [
      {
        label: "Focus A · Live Token Queue",
        note: "Receptionist registration, live SMS token updates & color-coded status pills",
      },
      {
        label: "Focus B · Clinical Visit Pad",
        note: "Two-pane vitals, complaints, allergies, systematic exam & Rx drawer",
      },
      {
        label: "Focus C · Lab & Pharmacy Sync",
        note: "Digital lab requests, report uploads & printable WhatsApp summaries",
      },
    ],
    wireframeImages: [
      {
        src: "/behance/di-health/ia.webp",
        alt: "Hospital System Information Architecture",
        caption:
          "Multi-role Information Architecture — Doctor, Lab, Pharmacy & Receptionist",
      },
      {
        src: "/behance/di-health/wireframe.webp",
        alt: "Hospital System Tablet Wireframes",
        caption:
          "Low and mid-fidelity tablet dashboard and clinical workflow wireframes",
      },
    ],
    processIntro:
      "Conducted a 7-week UX engagement anchored by 7 structured hospital interview tracks across patients, receptionists, doctors, and lab technicians—synthesizing four illustrative personas: Neha (Patient), Anita (Receptionist), Dr. Sharma (Doctor), and Ravi (Lab Technician).",
    processSteps: [
      {
        number: "Step 1",
        title: "Empathize (1W)",
        detail:
          "Ran 7 structured stakeholder interviews with patients, receptionists, doctors, and lab staff to identify queue and paperwork bottlenecks.",
      },
      {
        number: "Step 2",
        title: "Define (2W)",
        detail:
          "Created 4 illustrative personas, end-to-end role flows, and a unified departmental IA tree.",
      },
      {
        number: "Step 3",
        title: "Ideate (1W)",
        detail:
          "Sketched rapid tablet wireframes balancing dense prescription fields with single-screen tablet scanability.",
      },
      {
        number: "Step 4",
        title: "Prototype (3W)",
        detail:
          "Delivered a clinical Royal Blue & Nunito Sans UI system across 20+ tablet and portal screens.",
      },
    ],
    processImages: [
      {
        src: "/behance/di-health/personas.webp",
        alt: "Hospital System Stakeholder Personas",
        caption:
          "4 Stakeholder Personas — Patient, Receptionist, Doctor & Lab Technician (illustrative personas)",
      },
      {
        src: "/behance/di-health/system.webp",
        alt: "Hospital System Design System",
        caption:
          "Clinical Royal Blue palette, semantic tokens & Nunito Sans typography system",
      },
    ],
    prototype:
      "Delivered a complete tablet and web UI kit covering Clinical Login, Admin Dashboard mockup (with sample illustrative earnings placeholder ₹11.2L), color-coded Token Queue, Vitals table, two-pane Medicine Prescription builder with Dose 1 / Dose 2 slide-over drawer, Lab billing accordion, and Print/WhatsApp medical reports.",
    prototypeImages: [
      {
        src: "/behance/di-health/ui-dashboard.webp",
        alt: "Hospital Admin Dashboard UI",
        caption:
          "Sample Data — Illustrative Mockup: Admin & Staff Dashboard (₹11.2L placeholder metric shown inside UI mockup)",
      },
      {
        src: "/behance/di-health/ui-tokens.webp",
        alt: "Hospital OPD Token Queue UI",
        caption:
          "Real-Time OPD Token Queue with color-coded status pills & wait timers",
      },
      {
        src: "/behance/di-health/ui-prescription.webp",
        alt: "Hospital Prescription Dosage Configurator",
        caption:
          "Digital Medicine Prescription workspace with Dose 1 / Dose 2 configurator drawer",
      },
      {
        src: "/behance/di-health/ui-report.webp",
        alt: "Hospital Printable Medical Report",
        caption:
          "Unified Printable & WhatsApp-shareable Patient Medical Record summary",
      },
    ],
    result:
      "Connected reception, OPD consultations, lab diagnostics, and pharmacy under one unified tablet-first interface and 100+ component Figma system, targeting up to a 40% reduction in manual OPD waiting friction. Post-launch clinic telemetry awaits deployment access.",
    kpis: [
      {
        percent: 40,
        value: "-40%",
        label: "OPD wait reduction goal",
        kind: "Target",
      },
      {
        percent: 100,
        value: "4 Roles",
        label: "Doctor, Lab, Rx & Receptionist",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "100+",
        label: "Design system components",
        kind: "Deliverable",
      },
    ],
  },
  {
    slug: "hourly-rooms",
    index: "02",
    title: "Hourly Rooms",
    cardTitle: "Hotel Booking UI/UX Case Study",
    titleLines: ["Hourly", "Rooms"],
    category: "TRAVEL & BOOKING",
    badge: "UX CASE STUDY",
    statusLabel: "UX Case Study · Client Product",
    year: "2025",
    kind: "ux",
    behanceUrl:
      "https://www.behance.net/gallery/231067435/Hotel-Booking-UIUX-Case-Study",
    publishedDate: "Jul 2025",
    tools: ["Figma", "Miro", "Adobe Photoshop", "Adobe Illustrator", "ChatGPT"],
    coverImage: "/behance/hourly-rooms/hero.webp",
    coverPosition: "object-center",
    heroImage: "/behance/hourly-rooms/hero.webp",
    heroBg: "#0B0B0B",
    summary:
      "A mobile UI/UX redesign for Hourly Rooms—replacing cluttered legacy screens with a 3-step booking flow and upfront 3h / 6h / 9h / 12h pricing.",
    client: "Hourly Rooms (at ICEM Infonet)",
    role: "Senior UI/UX Designer",
    team: "Solo Designer · Client Stakeholders · Dev Team",
    duration: "5 weeks",
    goal: "Audit and redesign the legacy Hourly Rooms mobile app to remove hidden hourly charges, promo clutter, and couple/local-ID uncertainty in a clear 3-step booking flow.",
    wireframe:
      "Evaluated 4 competitors (Brevistay, Bag2Bag, MiStay, and OYO Hourly) across 9 booking & trust criteria—then redesigned search, city shortcuts, inline 3h/6h/9h/12h rate chips, and tabbed hotel detail screens in dark-mode wireframes.",
    wireframeBlocks: [
      {
        label: "Focus A · Upfront Slot Chips",
        note: "Inline 3h / 6h / 9h / 12h pricing directly on listing cards",
      },
      {
        label: "Focus B · Smart Stays Filter",
        note: "Bottom sheet with Date, Check-in Time, Hourly Rate & Couple/Single toggle",
      },
      {
        label: "Focus C · Tabbed Trust Detail",
        note: "Overview, Amenities, Nearby Landmarks, Reviews & Local-ID clarity",
      },
    ],
    wireframeImages: [
      {
        src: "/behance/hourly-rooms/wireframe.webp",
        alt: "Hourly Rooms Wireframes",
        caption:
          "Low-fidelity mobile wireframes for search, listings & tabbed hotel details",
      },
      {
        src: "/behance/hourly-rooms/before-after.webp",
        alt: "Hourly Rooms Before and After Redesign",
        caption:
          "Before vs. After audit — replacing cluttered legacy UI with clear hierarchy",
      },
    ],
    processIntro:
      "Executed a 5-week redesign sprint (Research, Define, Ideate & Design, and Heuristic Walkthrough) combining competitive benchmarking across 4 hospitality apps, informal traveler check-in feedback, and two illustrative personas: Aisha Khan (25, Student) and Rohit Sharma (32, Sales Executive).",
    processSteps: [
      {
        number: "Step 1",
        title: "Audit & Benchmark (1W)",
        detail:
          "Audited legacy screens alongside a 4-app, 9-criteria benchmark comparing Brevistay, Bag2Bag, MiStay, and OYO Hourly.",
      },
      {
        number: "Step 2",
        title: "Define (1W)",
        detail:
          "Synthesized core trust and privacy blockers around surprise checkout fees and couple/local-ID clarity.",
      },
      {
        number: "Step 3",
        title: "Ideate & Design (2W)",
        detail:
          "Created Poppins typography hierarchy, primary #FF0001 accents, Smart Stays sheet, and 3-step checkout.",
      },
      {
        number: "Step 4",
        title: "Prototype Check (1W)",
        detail:
          "Reviewed slot clarity, badge legibility, and one-tap rebooking flows against heuristic checklists.",
      },
    ],
    processImages: [
      {
        src: "/behance/hourly-rooms/personas.webp",
        alt: "Hourly Rooms User Personas",
        caption:
          "Illustrative Personas — Aisha Khan (Student) & Rohit Sharma (Sales Executive)",
      },
      {
        src: "/behance/hourly-rooms/about.webp",
        alt: "Hourly Rooms Product Overview",
        caption:
          "Core Product Pillars & high-fidelity listing and detail screen previews",
      },
    ],
    prototype:
      "Full mobile redesign featuring quick city bubbles, Economic/Budget/Premium category pills, inline 3h/6h/9h/12h duration pricing, couple-friendly and local-ID badges, and a sticky Book Now bar.",
    prototypeImages: [
      {
        src: "/behance/hourly-rooms/ui-listings.webp",
        alt: "Hourly Rooms Listings and Filter UI",
        caption:
          "Redesigned listings with inline 3h / 6h / 9h / 12h rate chips & category filters",
      },
      {
        src: "/behance/hourly-rooms/ui-detail.webp",
        alt: "Hourly Rooms Detail Screen Showcase",
        caption:
          "Tabbed Hotel Detail breakdown — Reviews, Nearby Locations & Amenities",
      },
    ],
    result:
      "Consolidated a cluttered multi-screen legacy flow into a transparent 3-step hourly booking experience with upfront 3h/6h/9h/12h pricing and explicit trust badges. Quantitative live conversion telemetry awaits client analytics export.",
    kpis: [
      {
        percent: 100,
        value: "3 Steps",
        label: "Streamlined checkout flow",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "4 Slots",
        label: "Upfront 3h / 6h / 9h / 12h chips",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "4 Apps",
        label: "9-criteria competitive audit",
        kind: "Deliverable",
      },
    ],
  },
  {
    slug: "umeed-foundation",
    index: "03",
    title: "Umeed Welfare Foundation",
    cardTitle: "Donation & Ambulance App UI/UX Case Study",
    titleLines: ["Umeed", "Foundation"],
    category: "SOS & DONATION",
    badge: "UX CASE STUDY",
    statusLabel: "UX Case Study · Concept / Freelance",
    year: "2025",
    kind: "ux",
    behanceUrl:
      "https://www.behance.net/gallery/231629263/Donation-Ambulance-App-UIUX-case-Study",
    publishedDate: "Aug 2025",
    tools: ["Figma", "Miro", "ChatGPT", "Notion"],
    coverImage: "/behance/umeed-foundation/hero.webp",
    coverPosition: "object-top",
    heroImage: "/behance/umeed-foundation/hero.webp",
    heroBg: "#F4F4F0",
    summary:
      "A dual-purpose mobile app combining urgent emergency ambulance booking with transparent fundraising campaigns for children in need.",
    client: "Umeed Welfare Foundation",
    role: "Solo Freelance UI/UX Designer",
    team: "Solo Designer · Foundation Stakeholders",
    duration: "3 weeks",
    goal: "Design a mobile experience serving two urgent yet distinct mindsets without visual friction: time-critical SOS ambulance dispatch with live map tracking, and transparent charitable donations for underprivileged children.",
    wireframe:
      "Split the information architecture cleanly at the splash screen into two dedicated journeys—a green Funding Flow (Medical / Financial / Education) and a red SOS Ambulance Flow—explored across 50+ mobile wireframes.",
    wireframeBlocks: [
      {
        label: "Focus A · Dual-CTA Splash",
        note: "Immediate fork between Donate CTA & high-urgency red SOS Ambulance",
      },
      {
        label: "Focus B · Live Map Dispatch",
        note: "OTP + pickup/drop search, live ETA card & one-tap Call Driver",
      },
      {
        label: "Focus C · Transparent Giving",
        note: "Campaign progress bars, countdowns, quick amount sheet & contributor recognition",
      },
    ],
    wireframeImages: [
      {
        src: "/behance/umeed-foundation/flows.webp",
        alt: "Umeed Dual User Flows",
        caption:
          "Dual user flow architecture separating urgent SOS dispatch from charitable campaigns",
      },
      {
        src: "/behance/umeed-foundation/wireframe.webp",
        alt: "Umeed Foundation Mobile Wireframes",
        caption:
          "Low-fidelity mobile wireframes spanning splash, home feed & donation modal",
      },
    ],
    processIntro:
      "Executed a focused 3-week freelance design sprint using competitor audits, stakeholder alignment, and heuristic checks across emergency response and charity fundraising apps to map 50+ wireframes and 8 trust mechanics.",
    processSteps: [
      {
        number: "Step 1",
        title: "Define",
        detail:
          "Scoped the dual urgency-and-empathy IA challenge for SOS dispatch and child welfare fundraising.",
      },
      {
        number: "Step 2",
        title: "Audit & IA",
        detail:
          "Reviewed competitor emergency and donation apps to identify donor transparency blockers and SOS tap overhead.",
      },
      {
        number: "Step 3",
        title: "Wireframe",
        detail:
          "Explored 50+ mobile wireframes separating zero-friction ambulance booking from campaign browsing.",
      },
      {
        number: "Step 4",
        title: "Prototype",
        detail:
          "Designed high-contrast dark surfaces (#0D0D0D), green donation CTAs (#00D600), and red SOS triggers.",
      },
    ],
    processImages: [
      {
        src: "/behance/umeed-foundation/overview.webp",
        alt: "Umeed Foundation 3-Phone Showcase",
        caption:
          "High-contrast monochrome photography paired with clear action color coding",
      },
    ],
    prototype:
      "High-fidelity iOS prototype pairing editorial monochrome photography and dark surfaces with clear green donation CTAs, red SOS emergency triggers, donor confirmation cards, and live route tracking mockups.",
    prototypeImages: [
      {
        src: "/behance/umeed-foundation/ui-splash.webp",
        alt: "Umeed Dual-CTA Splash Flow",
        caption:
          "Dual-CTA Splash screen routing directly to Donation or red SOS Ambulance",
      },
      {
        src: "/behance/umeed-foundation/ui-ambulance.webp",
        alt: "Umeed Real-Time Ambulance Tracking UI",
        caption:
          "Map booking flow, arriving/dropping ETA card & live driver tracking mockup",
      },
      {
        src: "/behance/umeed-foundation/ui-campaign.webp",
        alt: "Umeed Annotated Campaign Home Screen",
        caption:
          "Annotated Campaign Home — categories, progress bars, countdowns & Funder Tree",
      },
    ],
    result:
      "Delivered a complete dual-journey mobile prototype (50+ wireframes and high-fidelity SOS + donation flows) ready for engineering handoff. Quantitative conversion metrics were not measured post-design.",
    kpis: [
      {
        percent: 100,
        value: "50+",
        label: "Mobile wireframes explored",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "2 Flows",
        label: "SOS dispatch & donation IA",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "8 Trust",
        label: "Donor transparency mechanics",
        kind: "Deliverable",
      },
    ],
  },
  {
    slug: "jivdani-hospital",
    index: "04",
    title: "Jivdani Hospital",
    cardTitle: "Hospital App UI Case Study",
    titleLines: ["Jivdani", "Hospital"],
    category: "WEB & MOBILE UI",
    badge: "UX CASE STUDY",
    statusLabel: "UX Case Study · Web & Mobile UI",
    year: "2025",
    kind: "ux",
    behanceUrl:
      "https://www.behance.net/gallery/231911641/Hospital-App-UI-Case-Study",
    publishedDate: "Aug 2025",
    tools: ["Figma", "Miro"],
    coverImage: "/behance/jivdani-hospital/hero.webp",
    coverPosition: "object-center",
    heroImage: "/behance/jivdani-hospital/hero.webp",
    heroBg: "#EAEAEA",
    summary:
      "A modern responsive hospital website and companion mobile app concept for Jivdani Hospital—targeting sub-2-minute booking and direct emergency access.",
    client: "Jivdani Hospital, Mumbai",
    role: "UI/UX & Web/App Designer",
    team: "Solo Designer · Client Stakeholders",
    duration: "6 weeks",
    goal: "Replace text-heavy healthcare templates and buried emergency contacts with an accessible portal where adults and seniors can locate specialists, inspect diagnostic checkup packages, and book appointments in under 2 minutes.",
    wireframe:
      "Structured 8 core patient-first modules—Doctor Profiles, Online Appointment, Patient Stories, FAQ, Health Articles, Health Packages & Pricing, Services & Departments, and Medical Records—paired with companion mobile app screens.",
    wireframeBlocks: [
      {
        label: "Focus A · Instant Doctor Search",
        note: "Hero doctor search bar + diagnostic test & department discovery",
      },
      {
        label: "Focus B · Specialist & Packages",
        note: "Filterable specialist carousel & transparent ₹1,799 checkup breakdown",
      },
      {
        label: "Focus C · 24×7 Emergency & App",
        note: "Homepage SOS access & companion patient mobile app preview",
      },
    ],
    wireframeImages: [
      {
        src: "/behance/jivdani-hospital/process.webp",
        alt: "Jivdani Hospital 5-Phase Design Process",
        caption: "5-Phase Patient-Centered Design Process — Empathize to Test",
      },
    ],
    processIntro:
      "Grounded layout priorities through heuristic hospital website reviews and three illustrative adult patient personas spanning seniors, busy working professionals, and family care coordinators—replacing dense medical jargon with scannable modules.",
    processSteps: [
      {
        number: "Step 1",
        title: "Empathize",
        detail:
          "Identified readability, fee-transparency, and urgent SOS access barriers across senior and working-adult patient journeys.",
      },
      {
        number: "Step 2",
        title: "Define",
        detail:
          "Scoped 8 essential patient care modules targeting a sub-2-minute appointment request flow.",
      },
      {
        number: "Step 3",
        title: "Ideate",
        detail:
          "Mapped hero specialist search, transparent checkup pricing, and WhatsApp consult triggers into low-fidelity structures.",
      },
      {
        number: "Step 4",
        title: "Design",
        detail:
          "Crafted an airy white and violet (#7B4BFF) responsive web interface plus 4 companion patient mobile app screens.",
      },
      {
        number: "Step 5",
        title: "Review & Refine",
        detail:
          "Refined specialist fee visibility, expandable diagnostic checkup cards, and emergency CTA contrast via design QA.",
      },
    ],
    processImages: [
      {
        src: "/behance/jivdani-hospital/personas.webp",
        alt: "Jivdani Hospital Patient Personas",
        caption:
          "Age-diverse illustrative patient personas (older UI slide includes legacy student persona concept; updated to adult patient focus in copy)",
      },
    ],
    prototype:
      "Responsive web page and 4-screen mobile companion UI showcasing specialist search, fee visibility, illustrative hospital trust bar mockups, expandable 82-test diagnostic checkup cards, and WhatsApp consultation CTAs.",
    prototypeImages: [
      {
        src: "/behance/jivdani-hospital/ui-full.webp",
        alt: "Jivdani Hospital Full Responsive Webpage & Companion Mobile App",
        caption:
          "Sample Data — Full Jivdani Hospital responsive UI mockup & 4 companion patient mobile app screens",
      },
    ],
    result:
      "Delivered a cohesive responsive healthcare portal and companion mobile UI organized around 8 patient modules and a targeted sub-2-minute booking flow.",
    kpis: [
      {
        percent: 90,
        value: "<2 min",
        label: "Target appointment booking flow",
        kind: "Target",
      },
      {
        percent: 100,
        value: "8 Modules",
        label: "Patient care journeys designed",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "Web + App",
        label: "Responsive portal & 4 mobile screens",
        kind: "Deliverable",
      },
    ],
  },
  {
    slug: "caregiver-os",
    index: "05",
    title: "Caregiver — Remote Family Care OS",
    cardTitle: "Caregiver — Remote Family Care OS",
    titleLines: ["Caregiver", "Care OS"],
    category: "HEALTHCARE AI",
    badge: "AI APP",
    statusLabel: "AI Product Prototype · Concept & Build",
    year: "2026",
    kind: "ai-app",
    featured: true,
    interactiveUrl: "/case-studies/Caregiver_UX_Case_Study.html",
    disclaimer:
      "Concept & functional prototype only — not a certified medical device and not HIPAA/SOC2 certified. Family and clinician names shown in screenshots are illustrative sample data.",
    publishedDate: "Dec 2026",
    tools: ["Figma", "Gemini Vision", "Groq AI", "Clarity", "Hotjar", "Flutter"],
    coverImage: "/case-studies/caregiver-screen-1.jpeg",
    coverPosition: "object-top",
    heroImage: "/case-studies/caregiver-screen-1.jpeg",
    heroBg: "#F4F7FC",
    summary:
      "Concept and working prototype unifying prescriptions, Diet AI, CareChat voice briefings, conditional Cycle tracking, OS alarms, and PDF exports into one family care workspace.",
    client: "Caregiver OS (Self-Initiated AI Prototype)",
    role: "AI Product Designer & Prototyper",
    team: "Solo Designer & Builder · Informal Family Sessions",
    duration: "Concept · Functional Prototype",
    goal: "Address medication adherence drop-off (WHO 2003 cites ~50% long-term adherence in chronic care) by replacing scattered WhatsApp reminders and paper slips with a single person-centric care dashboard.",
    wireframe:
      "Designed 13 care modules around a Person-First hierarchy: 5-second Home Dashboard with Pending Today checklist, CareSphere AI button, role views, and mandatory Human-in-the-Loop confirmation before saving AI-parsed doses.",
    wireframeBlocks: [
      {
        label: "Focus A · 5-Second Home",
        note: "Pending Today checklist, 1-tap Taken/Done & CareSphere AI access",
      },
      {
        label: "Focus B · CareChat + Voice",
        note: "Hinglish/English conversational AI, daily briefings & confirmation cards",
      },
      {
        label: "Focus C · 13 Care Modules",
        note: "AI Rx & Diet scanner, OS alarms, Cycle tracking, Vault & PDF export",
      },
    ],
    wireframeImages: [
      {
        src: "/case-studies/caregiver-screen-1.jpeg",
        alt: "Caregiver OS Sample Home Dashboard",
        caption:
          "Sample Data — 5-Second Home Dashboard with Pending Today checklist & CareSphere button",
      },
      {
        src: "/case-studies/caregiver-screen-2.jpeg",
        alt: "CareChat AI Sample Morning Care Plan",
        caption:
          "Sample Data — CareChat AI proactive morning briefing & Hinglish command flow",
      },
    ],
    processIntro:
      "Benchmarked existing consumer medication and period trackers, mapped person-centric vs. feature-silo workflows, and tested prototype builds in informal family usability sessions observed via Microsoft Clarity and Hotjar heatmaps.",
    processSteps: [
      {
        number: "Step 1",
        title: "Research",
        detail:
          "Reviewed WHO (2003) chronic adherence context and audited fragmented family reminder tools.",
      },
      {
        number: "Step 2",
        title: "Person-First IA",
        detail:
          "Unified 13 modules around each family profile with separate caregiver and viewer permissions.",
      },
      {
        number: "Step 3",
        title: "AI Safety Gate",
        detail:
          "Built Gemini Vision Rx/Diet scanning with mandatory human review before creating schedules.",
      },
      {
        number: "Step 4",
        title: "Heatmap Review",
        detail:
          "Observed informal family & friend test sessions via Microsoft Clarity & Hotjar to simplify CTAs and AI confirmation states.",
      },
    ],
    processImages: [
      {
        src: "/case-studies/caregiver-screen-3.jpeg",
        alt: "Caregiver OS Female Health & Cycle Screen",
        caption:
          "Sample Data — Conditional Female Health & Cycle screen with symptom logging",
      },
    ],
    prototype:
      "Functional Flutter + Supabase prototype (designed for privacy-conscious role isolation; not externally certified) featuring CareChat AI briefings, Gemini Vision prescription & diet scanning, exact-time alarms, and PDF exports.",
    prototypeImages: [
      {
        src: "/case-studies/caregiver-screen-2.jpeg",
        alt: "CareChat Conversational AI Prototype",
        caption:
          "Sample Data — CareChat AI with voice briefings & schedule update actions",
      },
      {
        src: "/case-studies/caregiver-screen-3.jpeg",
        alt: "Cycle Tracking Dashboard Prototype",
        caption:
          "Sample Data — Period & Cycle module with symptom tracking UI",
      },
    ],
    result:
      "Built a 13-module working prototype validated in informal family and friend sessions using Microsoft Clarity and Hotjar heatmaps to refine Human-in-the-Loop confirmation gates. No public app-store launch or large-scale quantitative trial.",
    kpis: [
      {
        percent: 100,
        value: "13",
        label: "Care modules prototyped",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "Human Gate",
        label: "Mandatory AI Rx confirmation",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "Clarity + Hotjar",
        label: "Qualitative session heatmaps",
        kind: "Sample Data",
      },
    ],
  },
  {
    slug: "bodytrack-os",
    index: "06",
    title: "BodyTrack — AI Health & Transformation OS",
    cardTitle: "BodyTrack — AI Health & Transformation OS",
    titleLines: ["BodyTrack", "Health OS"],
    category: "AI FITNESS OS",
    badge: "AI APP",
    statusLabel: "AI Product Prototype · Concept & Build",
    year: "2026",
    kind: "ai-app",
    interactiveUrl: "/case-studies/BodyTrack-Case-Study.html",
    disclaimer:
      "Wellness and fitness prototype only — not a medical device. Does not diagnose, treat, cure, or replace qualified dermatological, trichological, or clinical medical advice.",
    publishedDate: "Dec 2026",
    tools: ["Flutter", "Supabase", "Gemini Vision", "Groq AI", "Figma"],
    coverImage: "/case-studies/bodytrack-cover.png",
    coverPosition: "object-top",
    heroImage: "/case-studies/bodytrack-cover.png",
    heroBg: "#0A0A0B",
    summary:
      "AI wellness prototype uniting 4-angle body/face baseline tracking, Hinglish AI coaching, skincare & haircare routines, Indian bowl-size meal logging, and workout schedules.",
    client: "BodyTrack OS (Self-Initiated AI Prototype)",
    role: "AI Product Designer & Full-Stack Builder",
    team: "Solo Designer & Builder",
    duration: "Concept · Functional Prototype",
    goal: "Reduce app-switching fatigue across calorie counters, workout logs, and grooming checklists by designing a single monochrome routine & nutrition dashboard tailored for Indian meals.",
    wireframe:
      "Structured around daily routine checklists, 4-angle progress check-ins, bowl-size Indian meal photo scanning across 6 macros, and isolated Hinglish chat threads.",
    wireframeBlocks: [
      {
        label: "Focus A · 4-Angle Check-In",
        note: "Guided camera overlays for consistent progress comparisons",
      },
      {
        label: "Focus B · 6-Macro Meal Scan",
        note: "Bowl-size Indian meal estimation across protein, carbs, fat & fiber",
      },
      {
        label: "Focus C · Hinglish Coach",
        note: "Fast MCQ quick-replies + topic-isolated coaching threads",
      },
    ],
    wireframeImages: [],
    processIntro:
      "Grounded the wellness problem using published WHO / Lancet Global Health physical-inactivity context (2024) and Indian dietary pattern studies, then prototyped the end-to-end UX in Flutter & Figma.",
    processSteps: [
      {
        number: "Step 1",
        title: "Context & Audit",
        detail:
          "Reviewed fragmented fitness/diet apps and Indian meal estimation friction (katori/bowl portions vs. gram weighing).",
      },
      {
        number: "Step 2",
        title: "Onboarding MCQ",
        detail:
          "Replaced slow multi-screen forms with conversational Hinglish MCQ quick-reply flows.",
      },
      {
        number: "Step 3",
        title: "Safety Guardrails",
        detail:
          "Added explicit non-medical wellness boundaries and red-flag escalation prompts inside coaching flows.",
      },
      {
        number: "Step 4",
        title: "Prototype UI",
        detail:
          "Crafted a calm monochrome dark dashboard uniting workouts, meal logging, and routine reminders.",
      },
    ],
    processImages: [],
    prototype:
      "Working prototype and interactive HTML case walkthrough hosted natively on-site. Quantitative clinical outcomes and production user telemetry are not claimed.",
    prototypeImages: [],
    result:
      "Delivered a complete wellness prototype combining Hinglish onboarding, bowl-size Indian meal scanning, and monochrome routine dashboards with explicit non-medical boundaries.",
    kpis: [
      {
        percent: 100,
        value: "4-Angle",
        label: "Guided progress baseline flow",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "6-Macro",
        label: "Indian bowl-size meal scanner",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "Hinglish AI",
        label: "Topic-isolated coaching UX",
        kind: "Deliverable",
      },
    ],
  },
  {
    slug: "litto-dictionary",
    index: "07",
    title: "Litto — Bilingual AI Dictionary & Page Check",
    cardTitle: "Litto — Bilingual AI Dictionary & Page Check",
    titleLines: ["Litto", "Dictionary"],
    category: "EDTECH AI",
    badge: "AI APP",
    statusLabel: "AI Product Prototype · Concept & Build",
    year: "2026",
    kind: "ai-app",
    interactiveUrl: "/case-studies/Litto_Dictionary_Case_Study.html",
    publishedDate: "Dec 2026",
    tools: ["Flutter", "Gemini AI", "Handwriting OCR", "Figma"],
    coverImage: "/case-studies/litto-cover.jpeg",
    coverPosition: "object-top",
    heroImage: "/case-studies/litto-cover.jpeg",
    heroBg: "#0A0A0B",
    summary:
      "EdTech AI prototype uniting A–Z offline-first English-Hindi vocabulary cards, spelling correction, and handwritten notebook page checks with Galat -> Sahi visual diffs.",
    client: "Litto Dictionary (Self-Initiated AI Prototype)",
    role: "AI Product Designer & Full-Stack Builder",
    team: "Solo Designer & Builder",
    duration: "Concept · Functional Prototype",
    goal: "Help Indian students look up English-Hindi word meanings even offline and review handwritten notebook practice sheets with clear visual corrections instead of generic chat walls.",
    wireframe:
      "Combined a seeded A–Z offline-capable vocabulary list with Camera/Gallery Page Check OCR and inline word-level Galat -> Sahi feedback cards.",
    wireframeBlocks: [
      {
        label: "Focus A · A–Z Bilingual",
        note: "Offline-first starter deck + custom saved word cards",
      },
      {
        label: "Focus B · Handwriting OCR",
        note: "On-device Google ML Kit Latin OCR paired with Gemini Vision review",
      },
      {
        label: "Focus C · Galat -> Sahi",
        note: "Numbered page highlights synced with inline grammar fix cards",
      },
    ],
    wireframeImages: [],
    processIntro:
      "Analyzed friction for Hindi-medium learners switching between basic dictionary apps and unguided AI chatbots, then designed and built an offline-resilient study workflow.",
    processSteps: [
      {
        number: "Step 1",
        title: "Define Workflow",
        detail:
          "Mapped two connected loops: rapid bilingual word lookup and handwritten sentence checking.",
      },
      {
        number: "Step 2",
        title: "Offline Resilience",
        detail:
          "Designed local SharedPreferences storage and fallback states when mobile connectivity drops.",
      },
      {
        number: "Step 3",
        title: "Visual Diff UI",
        detail:
          "Created warm paper-inspired Galat -> Sahi correction cards instead of dense text paragraphs.",
      },
      {
        number: "Step 4",
        title: "Interactive Spec",
        detail:
          "Built a working Flutter prototype and interactive walkthrough documenting all AI & offline states.",
      },
    ],
    processImages: [],
    prototype:
      "Functional prototype and interactive HTML case walkthrough hosted natively on-site. Quantitative classroom retention metrics were not tested.",
    prototypeImages: [],
    result:
      "Delivered a bilingual study prototype combining offline-safe A–Z vocabulary saving with interactive OCR handwriting page checks and Galat -> Sahi feedback cards.",
    kpis: [
      {
        percent: 100,
        value: "A–Z",
        label: "Offline-safe vocabulary flow",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "OCR + AI",
        label: "ML Kit + Gemini Page Check",
        kind: "Deliverable",
      },
      {
        percent: 100,
        value: "Galat -> Sahi",
        label: "Interactive visual error diff",
        kind: "Deliverable",
      },
    ],
  },
];
