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
  year: string;
  kind?: "ux" | "ai-app";
  featured?: boolean;
  behanceUrl?: string;
  interactiveUrl?: string;
  publishedDate: string;
  tools: string[];
  coverImage: string;
  coverPosition?: string;
  heroImage: string;
  heroBg?: string;
  summary: string;
  client: string;
  role: string;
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
  }[];
  trend: {
    title: string;
    subtitle: string;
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
  roles: [
    "AI Product Designer",
  ],
  eyebrow:
    "AI Product Designer — I design, vibe-code and ship live products. 3.5+ years, 10 live products, Figma design systems with 100+ components.",
  email: "withraaj@gmail.com",
  phone: "+91-9113326023",
  linkedin: "https://www.linkedin.com/in/niiraj",
  dribbble: "https://dribbble.com/withraaj",
  behance: "https://www.behance.net/nirajkumar430",
  twitter: "https://x.com/Im_Niiraz",
  github: "",
  resumeUrl: "/Niraj_Kumar_Resume.pdf",
  copyright: "© 2026 · +91-9113326023 · Immediate Joiner",
} as const;

export const EXPERIENCE = [
  {
    role: "Senior UI/UX Designer",
    company: "ICEM Infonet Pvt. Ltd.",
    location: "Bengaluru",
    period: "Jun 2023 – Sep 2026",
  },
  {
    role: "UI/UX Design Intern",
    company: "Acad Plaza",
    location: "",
    period: "Mar 2022 – Aug 2022",
  },
] as const;

export const EDUCATION = [
  { degree: "MCA (Master of Computer Applications)", institution: "Marwari College, Ranchi" },
  { degree: "BCA (Bachelor of Computer Applications)", institution: "Ranchi University" },
] as const;

export const SKILLS = [
  "Figma (Auto Layout, Variables, Components, Dev Mode)",
  "UX Research",
  "Wireframing",
  "Interactive Prototyping",
  "Usability Testing",
  "Interaction Design",
  "Information Architecture",
  "Design Systems",
  "Responsive Design",
  "A/B Testing",
  "Stakeholder Presentation",
  "Developer Handoff",
  "Agile Collaboration",
  "Vibe Coding with AI Tools",
  "GitHub",
] as const;

export interface StructuredCaseStudy {
  slug: "caregiver-os" | "gudtree" | "apexchief";
  index: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  tools: string[];
  coverImage: string;
  liveUrl?: string;
  interactiveHtmlUrl?: string;
  prototypeUrl?: string;
  prototypePlaceholder?: string;
  problem: string;
  research: {
    method: string;
    findings: string[];
    placeholderNote?: string;
  };
  decision: {
    summary: string;
    tradeoffs: { title: string; rationale: string }[];
  };
  design: {
    wireframeToFinal: {
      wireframeTitle: string;
      wireframeNotes: string[];
      finalTitle: string;
      finalImage: string;
      finalCaption: string;
    };
    screens: { src: string; alt: string; title: string; caption: string }[];
  };
  result: {
    summary: string;
    proofItems: string[];
  };
}

export const FEATURED_CASE_STUDIES: StructuredCaseStudy[] = [
  {
    slug: "caregiver-os",
    index: "01",
    title: "Caregiver OS",
    subtitle: "AI Family Care & Medication Management App",
    category: "AI HEALTHCARE PRODUCT",
    role: "AI Product Designer",
    tools: ["Figma", "Auto Layout", "Variables", "Vibe Coding with AI Tools", "GitHub"],
    coverImage: "/case-studies/caregiver-screen-1.jpeg",
    interactiveHtmlUrl: "/case-studies/Caregiver_UX_Case_Study.html",
    prototypePlaceholder: "[ADD: Figma prototype link]",
    problem:
      "Family caregivers managing elderly parents deal with handwritten prescriptions, multiple patients on one phone, and missed doses because passive reminder apps mix schedules and fail to warn before tablets run out.",
    research: {
      method:
        "Audited existing Indian medicine-reminder apps, mapped caregiver daily routines around doctor prescriptions, and observed how families track morning/night doses, meal timings, and medical reports across multiple dependents.",
      findings: [
        "Handwritten prescriptions contain brand names and abbreviations that family members struggle to enter manually.",
        "Single-list reminder apps create cross-patient confusion when one phone tracks both parents.",
        "Generic push notifications get dismissed without Taken/Snooze confirmation or remaining tablet stock tracking.",
      ],
      placeholderNote: "[ADD: research numbers]",
    },
    decision: {
      summary:
        "Chose a patient-scoped Home Queue with a mandatory Human-in-the-Loop Rx Review gate instead of auto-scheduling raw AI OCR output.",
      tradeoffs: [
        {
          title: "Human review before alarm creation",
          rationale:
            "Auto-creating alarms straight from OCR risks wrong dosage times; adding a review sheet catches mistakes before any alarm fires.",
        },
        {
          title: "Pending-first Home Queue with Taken / Snooze",
          rationale:
            "Surfacing due medicines at the top instead of burying them inside a calendar reduces missed doses during busy mornings.",
        },
        {
          title: "Patient context switcher at top of Home",
          rationale:
            "Scoping the entire Home feed, Vault, and monthly health summary to one selected patient avoids cross-patient taps.",
        },
      ],
    },
    design: {
      wireframeToFinal: {
        wireframeTitle: "Wireframe: Flat Reminder List → Scoped Queue",
        wireframeNotes: [
          "Early wireframe tested a chronological timeline of all family members together, which caused visual clutter.",
          "Moved to a top patient switcher + urgent Pending Today cards with explicit Taken / Snooze actions and stock counters.",
          "Separated prescription scanning into a dedicated Review stage before writing to the daily schedule.",
        ],
        finalTitle: "Final UI: Patient-Scoped Caregiver Home",
        finalImage: "/case-studies/caregiver-screen-1.jpeg",
        finalCaption:
          "Top patient switcher isolates Mom/Dad context; overdue banner, Taken/Snooze actions, and low-stock indicators stay visible above the fold.",
      },
      screens: [
        {
          src: "/case-studies/caregiver-screen-2.jpeg",
          alt: "Caregiver OS Prescription Scanning and Review",
          title: "Prescription Scanning & Verification",
          caption:
            "Prescription capture routes extracted medicines into an editable review list with dosage, meal timing, and low-stock baseline.",
        },
        {
          src: "/case-studies/caregiver-screen-3.jpeg",
          alt: "Caregiver OS Daily Briefing and Monthly Health Summary",
          title: "Daily Briefing & Low-Stock Warnings",
          caption:
            "Morning summary highlights due doses, low-stock refill warnings, reports vault access, and monthly health summary.",
        },
      ],
    },
    result: {
      summary:
        "Shipped Caregiver OS as a working product with medicine alarms (Taken/Snooze), low-stock warnings, prescription scanning, reports vault, and monthly health summary.",
      proofItems: [
        "Medicine alarms with Taken and Snooze actions",
        "Low-stock warnings before medicines run out",
        "Prescription scanning with verification flow",
        "Reports vault and monthly health summary",
      ],
    },
  },
  {
    slug: "gudtree",
    index: "02",
    title: "GudTree",
    subtitle: "Clean-Eating & Healthy Snacking Label-Audit Platform for India",
    category: "CONSUMER HEALTH & CONTENT",
    role: "AI Product Designer",
    tools: ["Figma", "Information Architecture", "Responsive Design", "Vibe Coding with AI Tools"],
    coverImage: "/projects/gudtree.png",
    liveUrl: "https://www.gudtree.in/",
    problem:
      "Indian shoppers looking for clean packaged snacks struggle with misleading front-of-pack claims and dense ingredient tables, making it hard to tell truly clean products from heavily processed alternatives.",
    research: {
      method:
        "Reviewed packaged food label patterns across Indian grocery categories, compared how ingredient breakdowns are presented on nutrition blogs, and structured reader journeys from quick verdict scanning to deep ingredient education.",
      findings: [
        "Readers want a clear verdict and ingredient callout before reading long-form nutrition breakdowns.",
        "Category-first browsing (snacks, beverages, staples) helps repeat visitors compare everyday pantry items quickly.",
        "Mobile readability of dense ingredient lists requires strict typographic hierarchy and scannable summary cards.",
      ],
      placeholderNote: "[ADD: research numbers]",
    },
    decision: {
      summary:
        "Structured GudTree as a fast editorial label-audit directory with scannable category filters rather than a heavy forum or e-commerce store.",
      tradeoffs: [
        {
          title: "Audit cards over long-form walls of text",
          rationale:
            "Leading with clean-label verdicts and clear article cards lets users scan 170+ audits without fatigue.",
        },
        {
          title: "Responsive editorial grid",
          rationale:
            "Designed mobile-first reading widths and clean category taxonomy so shoppers can check labels mid-aisle.",
        },
      ],
    },
    design: {
      wireframeToFinal: {
        wireframeTitle: "Wireframe: Category Taxonomy & Article Card Anatomy",
        wireframeNotes: [
          "Tested multi-column dense tables on mobile, which forced horizontal scrolling.",
          "Simplified cards to Thumbnail + Category Tag + Clear Verdict Headline + Read Time.",
          "Organized 170 articles into clean, predictable content hubs for rapid discovery.",
        ],
        finalTitle: "Final UI: GudTree Live Platform",
        finalImage: "/projects/gudtree.png",
        finalCaption:
          "Live GudTree interface balancing calm editorial typography, clear category navigation, and scannable label-audit cards.",
      },
      screens: [
        {
          src: "/projects/gudtree.png",
          alt: "GudTree Live Label-Audit Platform",
          title: "Label-Audit Directory & Article System",
          caption:
            "Consistent card grammar and responsive layout supporting 170 published articles on clean eating and ingredient transparency.",
        },
      ],
    },
    result: {
      summary:
        "Designed, vibe-coded, and shipped GudTree live as a label-audit platform for India with 170 published articles.",
      proofItems: [
        "Live shipped product at gudtree.in",
        "170 published articles structured into scannable label-audit categories",
        "Part of 10 live shipped products and a 100+ component design system workflow",
      ],
    },
  },
  {
    slug: "apexchief",
    index: "03",
    title: "ApexChief",
    subtitle: "Business, Technology & Global News Platform",
    category: "MEDIA & PUBLISHING",
    role: "AI Product Designer",
    tools: ["Figma", "Information Architecture", "Design Systems", "Responsive Design"],
    coverImage: "/projects/apexchief.png",
    liveUrl: "https://www.apexchief.com/",
    problem:
      "Busy founders and tech readers abandon news sites overloaded with popups, competing ad slots, and flat chronological feeds that hide high-signal business and technology stories.",
    research: {
      method:
        "Benchmarked global business and tech publications for above-the-fold hierarchy, category navigation, and mobile article reading comfort.",
      findings: [
        "Clear visual separation between lead stories, trending briefs, and topic verticals prevents homepage overwhelm.",
        "Predictable headline hierarchy and generous whitespace improve scan speed across desktop and mobile.",
      ],
      placeholderNote: "[ADD: research numbers]",
    },
    decision: {
      summary:
        "Built a modular editorial grid with strict card variants (Lead Hero, Compact Brief, Category Rail) instead of ad-heavy masonry layouts.",
      tradeoffs: [
        {
          title: "Modular story hierarchy over uniform cards",
          rationale:
            "Giving the lead story clear visual weight anchors the reader's eye immediately while secondary briefs stay compact.",
        },
        {
          title: "Tokenized typography scale",
          rationale:
            "Used consistent display and body tokens across desktop and mobile breakpoints for fast scanning.",
        },
      ],
    },
    design: {
      wireframeToFinal: {
        wireframeTitle: "Wireframe: Modular Editorial Grid",
        wireframeNotes: [
          "Early layouts gave equal visual weight to every article, making the homepage feel flat.",
          "Introduced a 3-tier visual hierarchy: Lead Story, Category Rail, and Compact Feed.",
        ],
        finalTitle: "Final UI: ApexChief Live Platform",
        finalImage: "/projects/apexchief.png",
        finalCaption:
          "Live ApexChief homepage organizing business, technology, and global news into a clean, readable editorial system.",
      },
      screens: [
        {
          src: "/projects/apexchief.png",
          alt: "ApexChief Live News Platform",
          title: "Editorial Hierarchy & Category Navigation",
          caption:
            "Responsive newsroom layout balancing lead story prominence with fast category switching.",
        },
      ],
    },
    result: {
      summary:
        "Designed, built, and shipped ApexChief live as a business, technology, and global news platform.",
      proofItems: [
        "Live shipped product at apexchief.com",
        "Responsive editorial card system across desktop and mobile",
        "Part of 10 live shipped products total",
      ],
    },
  },
];

export const CREDENTIALS: Record<string, CredentialItem> = {
  research: {
    key: "research",
    label: "UX Research & Testing",
    issuer: "30+ User Interviews · 100+ Research Hours",
    year: "2023–2025",
    detail: "Structured qualitative interviews, 4-competitor heuristic matrices, and multi-round usability task validation.",
    verifyUrl: "https://www.behance.net/nirajkumar430",
  },
  systems: {
    key: "systems",
    label: "100+ Figma Design System",
    issuer: "ICEM Infonet Pvt. Ltd. · Auto-Layout & Variables",
    year: "2023–2025",
    detail: "Semantic token architecture, component variants, and 7-state edge-case coverage built with Auto Layout & semantic variables.",
    verifyUrl: "https://www.behance.net/nirajkumar430",
  },
  mca: {
    key: "mca",
    label: "MCA & BCA Technical Fluency",
    issuer: "Marwari College, Ranchi",
    year: "2018–2024",
    detail: "Master & Bachelor of Computer Applications — bridging Flexbox/CSS layout math, API limits, and engineering handoffs.",
    verifyUrl: "https://www.linkedin.com/in/niiraj",
  },
};

export interface LiveProjectItem {
  slug: string;
  name: string;
  description: string;
  url: string;
  screenshot: string;
  category: string;
  badge: string;
  caption: string;
  role: string;
  year: string;
  outcome: string;
  featured?: boolean;
}

export const LIVE_PROJECTS: LiveProjectItem[] = [
  {
    slug: "gudtree",
    name: "GudTree",
    description:
      "Clean-eating & healthy snacking label-audit platform for India",
    url: "https://www.gudtree.in/",
    screenshot: "/projects/gudtree.png",
    category: "FOOD & HEALTH",
    badge: "LIVE PROJECT",
    caption: "Designed, built & shipped live",
    role: "AI Product Designer",
    year: "2025",
    outcome: "Designed and shipped label-audit platform (170 published articles)",
  },
  {
    slug: "apexchief",
    name: "ApexChief",
    description: "Business, technology & global news platform",
    url: "https://www.apexchief.com/",
    screenshot: "/projects/apexchief.png",
    category: "MEDIA & NEWS",
    badge: "LIVE PROJECT",
    caption: "Designed, built & shipped live",
    role: "AI Product Designer",
    year: "2025",
    outcome: "Designed and shipped responsive news & editorial platform",
  },
  {
    slug: "memories-by-hemant",
    name: "Memories by Hemant",
    description: "Photography website",
    url: "https://www.memoriesbyhemant.in/",
    screenshot: "/projects/memoriesbyhemant.png",
    category: "PHOTOGRAPHY",
    badge: "LIVE PROJECT",
    caption: "Designed, built & shipped live",
    role: "AI Product Designer",
    year: "2025",
    outcome: "Designed and shipped portfolio & gallery showcase",
  },
  {
    slug: "sunil-photography",
    name: "Sunil Photography",
    description: "Photography website",
    url: "https://sunil-photography-patawa.vercel.app/",
    screenshot: "/projects/sunil-photography.png",
    category: "PHOTOGRAPHY",
    badge: "LIVE PROJECT",
    caption: "Designed, built & shipped live",
    role: "AI Product Designer",
    year: "2025",
    outcome: "Designed and shipped photography showcase & inquiry flow",
  },
  {
    slug: "ganesha-digital-marketing-course",
    name: "Ganesha Digital Marketing Course",
    description: "Course landing page",
    url: "https://digital-marketing-eight-sand.vercel.app/",
    screenshot: "/projects/ganesha-digital.png",
    category: "EDTECH LANDING",
    badge: "LIVE PROJECT",
    caption: "Designed, built & shipped live",
    role: "AI Product Designer",
    year: "2025",
    outcome: "Designed and shipped course landing page & lead flow",
  },
  {
    slug: "ortho-doc-madvin",
    name: "Ortho Doc Madvin",
    description: "Orthopaedic doctor website",
    url: "https://ortho-doc-madvin.vercel.app/",
    screenshot: "/projects/ortho-doc-madvin.png",
    category: "HEALTHCARE",
    badge: "LIVE PROJECT",
    caption: "Designed, built & shipped live",
    role: "AI Product Designer",
    year: "2025",
    outcome: "Designed and shipped clinic web presence & appointment flow",
  },
  {
    slug: "asutosh-photography",
    name: "Asutosh Photography",
    description: "Photography website",
    url: "https://www.asutoshphotography.com/",
    screenshot: "/projects/asutosh-photography.png",
    category: "PHOTOGRAPHY",
    badge: "LIVE PROJECT",
    caption: "Designed, built & shipped live",
    role: "AI Product Designer",
    year: "2025",
    outcome: "Designed and shipped portfolio & booking showcase",
  },
  {
    slug: "ganesha-digiads",
    name: "Ganesha DigiAds",
    description: "Digital marketing agency website",
    url: "https://www.ganeshadigiads.in/",
    screenshot: "/projects/ganesha-digiads.png",
    category: "AGENCY",
    badge: "LIVE PROJECT",
    caption: "Designed, built & shipped live",
    role: "AI Product Designer",
    year: "2025",
    outcome: "Designed and shipped agency website & service pages",
  },
  {
    slug: "sharthak-studio",
    name: "Sharthak Studio",
    description: "Studio website",
    url: "https://sharthakstudio.com/",
    screenshot: "/projects/sharthak-studio.png",
    category: "STUDIO",
    badge: "LIVE PROJECT",
    caption: "Designed, built & shipped live",
    role: "AI Product Designer",
    year: "2025",
    outcome: "Designed and shipped studio website & showcase",
  },
  {
    slug: "gaya-ji-pind-sewa",
    name: "Gaya Ji Pind Sewa",
    description: "Pind daan sewa website, Gaya",
    url: "https://gayajipindsewa.com/",
    screenshot: "/projects/gayajipindsewa.png",
    category: "PILGRIMAGE SEWA",
    badge: "LIVE PROJECT",
    caption: "Designed, built & shipped live",
    role: "AI Product Designer",
    year: "2025",
    outcome: "Designed and shipped service site & booking flow",
  },
];

export const LIVE_TOOLS: LiveToolItem[] = [
  {
    id: "di-system",
    name: "DI Health Design System",
    status: "LIVE",
    category: "Systems",
    tag: "FIGMA SYSTEM",
    summary: "100+ Auto-Layout & semantic variable components built on Nunito Sans for clinical tablets and web dashboards, structured for consistent developer handoff.",
    href: "/work/di-health-hospital-system",
    metrics: "100+ Components · Auto Layout",
  },
  {
    id: "ai-command",
    name: "AI Job Command Center",
    status: "LIVE",
    category: "Web",
    tag: "FASTAPI + GEMINI",
    summary: "Full-stack local job hunt engine syncing Greenhouse, Lever & Ashby feeds, tailoring 1-page ATS PDFs, and scheduling LinkedIn & X content.",
    href: "https://www.linkedin.com/in/niiraj",
    metrics: "Python · FastAPI · Playwright",
  },
  {
    id: "hourly-matrix",
    name: "9-App Hospitality UX Audit",
    status: "LIVE",
    category: "Research",
    tag: "UX BENCHMARK",
    summary: "Competitive teardown across Brevistay, Bag2Bag, MiStay & OYO Hourly that simplified checkout into a 3-step flow with inline slot chips.",
    href: "/work/hourly-rooms",
    metrics: "4-App Audit · 3-Step Flow",
  },
  {
    id: "handoff-kit",
    name: "7-State Handoff Checklist",
    status: "LIVE",
    category: "Systems",
    tag: "DESIGN OPS",
    summary: "Production Figma handoff protocol covering Ideal, Empty, Loading, Error, Offline, Partial & Long-Text Overflow states before dev sprint review.",
    href: "/work/jivdani-hospital",
    metrics: "7 States · Zero Handoff Gaps",
  },
  {
    id: "umeed-flows",
    name: "Dual-Emotion IA Framework",
    status: "LIVE",
    category: "Research",
    tag: "MOBILE IA",
    summary: "Research-backed splash fork separating high-urgency SOS ambulance tracking from calm transparent charity giving across 50+ mobile wireframes.",
    href: "/work/umeed-foundation",
    metrics: "Dual-Flow Mobile IA",
  },
  {
    id: "swiss-portfolio",
    name: "Blueprint Portfolio System",
    status: "LIVE",
    category: "Web",
    tag: "NEXT.JS 15",
    summary: "Interactive design canvas, live dithering lab, command palette (⌘K), and real-time IST telemetry built in React 19 + Tailwind CSS.",
    href: "#banner",
    metrics: "Next.js · Canvas · Web Audio",
  },
];

export const WRITING_POSTS: WritingPost[] = [
  {
    title: "Engineering Limits Changed My Design: Building a Tablet Rx Drawer",
    subtitle: "How clinic Wi-Fi constraints across 4 hospital roles shaped a two-pane Dose 1/Dose 2 prescription drawer (Target: shorter OPD wait times).",
    date: "Dec 2026",
    tag: "LINKEDIN POST",
    href: "https://www.linkedin.com/feed/update/urn:li:share:7533886344725708800/",
  },
];

export const QUOTES = [
  {
    text: "Good design is as little design as possible. Less, but better — because it concentrates on the essential aspects.",
    author: "Dieter Rams",
    image: "/images/quotes/rams.jpg",
    credit: "Photo: Vitsœ",
    license: "CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Designer-Dieter_Rams.jpg",
  },
  {
    text: "Design is not just what it looks like and feels like. Design is how it works.",
    author: "Steve Jobs",
    image: "/images/quotes/jobs.jpg",
    credit: "Photo: Matthew Yohe",
    license: "CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Steve_Jobs_Headshot_2010-CROP_(cropped_2).jpg",
  },
  {
    text: "Good design is actually a lot harder to notice than poor design, in part because good designs fit our needs so well that the design is invisible.",
    author: "Don Norman",
    image: "/images/quotes/norman.jpg",
    credit: "Photo: Meet the Media Guru",
    license: "CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:MMG_-_Don_Norman_-_5552663659_(cropped).jpg",
  },
  {
    text: "Styles come and go. Good design is a language, not a style.",
    author: "Massimo Vignelli",
    image: "/images/quotes/vignelli.jpg",
    credit: "Photo: Vignelli Archive",
    license: "CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Massimo-Vignelli-01.jpg",
  },
  {
    text: "Most B2B dashboards don’t have a visual problem — they have an Information Architecture and edge-state problem.",
    author: "Niraj Kumar",
    image: "/images/niraj-avatar.jpg",
    credit: "Portrait: Niraj Kumar",
    license: "Portfolio",
    creditUrl: "https://www.linkedin.com/in/niiraj",
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "caregiver-os",
    index: "01",
    title: "Caregiver — Remote Family Care OS",
    titleLines: ["Caregiver", "Care OS"],
    category: "AI HEALTH OS",
    badge: "FEATURED",
    year: "2026",
    kind: "ai-app",
    featured: true,
    interactiveUrl: "/case-studies/Caregiver_UX_Case_Study.html",
    publishedDate: "Dec 2026",
    tools: ["Flutter", "Supabase", "Gemini Vision", "Groq AI", "Figma"],
    coverImage: "/case-studies/caregiver-screen-1.jpeg",
    coverPosition: "object-top",
    heroImage: "/case-studies/caregiver-screen-1.jpeg",
    heroBg: "#F4F7FC",
    summary:
      "Unifying handwritten prescriptions, Diet AI, CareChat voice briefings, conditional Period intelligence, exact-time OS alarms, medical expenses, and doctor-ready PDF exports into one calm dashboard for Indian families.",
    client: "Caregiver OS (End-to-End Product)",
    role: "Product Designer & Full-Stack Builder",
    duration: "End-to-End · 63 Dart Files",
    goal: "Replace fragmented WhatsApp reminders, paper prescription slips, and scattered health apps with one person-centric family care OS—built for both elderly parents and remote caregivers managing schedules across cities.",
    wireframe:
      "Structured 13 integrated care modules around a single Person-First architecture: 5-second Home Dashboard with Pending Today checklist, floating CareSphere AI Orb, Caregiver vs. Patient roles, and dual-verification safety gates.",
    wireframeBlocks: [
      {
        label: "01 / 5-Second Home",
        note: "Pending Today checklist, 1-tap Taken/Done & CareSphere AI Orb",
      },
      {
        label: "02 / CareChat + Voice",
        note: "Hinglish/English conversational AI, twice-daily briefings & CRUD actions",
      },
      {
        label: "03 / 13 Care Modules",
        note: "AI Rx & Diet scanner, OS alarms, Period intelligence, Vault & PDF export",
      },
    ],
    wireframeImages: [
      {
        src: "/case-studies/caregiver-screen-1.jpeg",
        alt: "Caregiver OS 5-Second Home Dashboard",
        caption: "5-Second Home Dashboard — Monitoring Mom, Pending Today checklist & CareSphere Orb",
      },
      {
        src: "/case-studies/caregiver-screen-2.jpeg",
        alt: "CareChat AI Morning Care Plan & Hinglish Commands",
        caption: "CareChat AI — Proactive Morning Care Plan, low-stock alerts & natural Hinglish commands",
      },
    ],
    processIntro:
      "Synthesized competitive & heuristic benchmarks across family health apps, mapped person-centric vs. siloed workflows, and engineered 63 Dart files on Flutter + Supabase with Gemini Vision & Groq AI.",
    processSteps: [
      {
        number: "01",
        title: "Research",
        detail:
          "Benchmarked fragmented medication, period, and expense trackers used by Indian families.",
      },
      {
        number: "02",
        title: "Person-First IA",
        detail:
          "Unified 13 modules around each family member with Caregiver & Patient permission roles.",
      },
      {
        number: "03",
        title: "AI & Safety Gate",
        detail:
          "Designed Gemini Vision Rx/Diet scanning with mandatory human confirmation before alarm creation.",
      },
      {
        number: "04",
        title: "Ship & Verify",
        detail:
          "Built 63 Dart files, exact-time OS alarms, PDF exports, and passed 19/19 automated QA tests.",
      },
    ],
    processImages: [
      {
        src: "/case-studies/caregiver-screen-3.jpeg",
        alt: "Caregiver OS Female Health & Cycle Intelligence",
        caption: "Conditional Female Health & Cycle Intelligence — T-7..T+7 window & symptom trends",
      },
    ],
    prototype:
      "Interactive full-stack Flutter + Supabase product featuring CareChat AI voice briefings, Gemini Vision prescription & diet scanning, conditional Female Cycle intelligence, exact-time Android/iOS alarms, and doctor-ready PDF exports.",
    prototypeImages: [
      {
        src: "/case-studies/caregiver-screen-2.jpeg",
        alt: "CareChat Conversational AI Prototype",
        caption: "CareChat AI with voice briefings, quick-action chips & real-time schedule updates",
      },
      {
        src: "/case-studies/caregiver-screen-3.jpeg",
        alt: "Period & Cycle Intelligence Dashboard",
        caption: "Period & Cycle Dashboard with 28d trend analysis & one-tap symptom logging",
      },
    ],
    result:
      "Delivered a complete 13-module remote family care OS in 63 Dart files—passing 19/19 automated QA checks and unifying AI Rx parsing, conversational care plans, and OS-level alarms in one calm experience.",
    kpis: [
      { percent: 100, value: "13", label: "Unified care modules" },
      { percent: 100, value: "19/19", label: "QA tests passing" },
      { percent: 95, value: "63", label: "Production Dart files" },
    ],
    trend: {
      title: "Caregiver task & QA readiness",
      subtitle: "Module completion across 13 care workflows (%)",
      data: [22, 41, 60, 78, 91, 100],
      labels: ["M1", "M3", "M5", "M8", "M11", "M13"],
      baseline: 22,
      beforeValue: "22%",
      afterValue: "100%",
      unit: "%",
    },
  },
  {
    slug: "bodytrack-os",
    index: "02",
    title: "BodyTrack — AI Health & Transformation OS",
    cardTitle: "BodyTrack — AI Health & Transformation OS",
    titleLines: ["BodyTrack", "Health OS"],
    category: "AI FITNESS OS",
    badge: "AI APP",
    year: "2026",
    kind: "ai-app",
    interactiveUrl: "/case-studies/BodyTrack-Case-Study.html",
    publishedDate: "Dec 2026",
    tools: ["Flutter", "Supabase", "Gemini Vision", "Groq AI", "Figma"],
    coverImage: "/case-studies/bodytrack-cover.png",
    coverPosition: "object-top",
    heroImage: "/case-studies/bodytrack-cover.png",
    heroBg: "#0A0A0B",
    summary:
      "Unifying 4-angle body & face vision baselines, Hinglish AI coaching (informational wellness concept only — not a medical device), Dermatologist & Trichologist specialist guidance, 6-macro bowl-size meal scanning, continuous OS alarms, and workout tracking into one monochrome dashboard.",
    client: "BodyTrack OS (End-to-End Product)",
    role: "Product Designer & Full-Stack Builder",
    duration: "End-to-End · AI App",
    goal: "Consolidate fragmented fitness, skincare, haircare, and Indian diet tracking into one calm AI transformation OS with 4-angle vision baselines and Hinglish coaching.",
    wireframe: "Built around daily schedule cards, 6-macro bowl-size meal scanning, and continuous OS alarms.",
    wireframeBlocks: [
      { label: "01 / 4-Angle Vision", note: "Body & face progress baselines" },
      { label: "02 / 6-Macro Meal Scan", note: "Indian bowl-size nutrition AI" },
      { label: "03 / Hinglish Coach", note: "Sub-ms coaching & specialist guidance" },
    ],
    wireframeImages: [],
    processIntro: "Designed and built end-to-end with monochrome precision and AI-first workflows.",
    processSteps: [],
    processImages: [],
    prototype: "Full interactive case study hosted natively.",
    prototypeImages: [],
    result: "Unified nutrition, specialist guidance, and workout tracking in one monochrome dashboard.",
    kpis: [
      { percent: 100, value: "4-Angle", label: "Vision baselines" },
      { percent: 100, value: "6-Macro", label: "Bowl-size meal AI" },
      { percent: 100, value: "Hinglish", label: "Real-time AI coach" },
    ],
    trend: {
      title: "BodyTrack readiness",
      subtitle: "Workflow completion (%)",
      data: [30, 55, 78, 92, 100],
      labels: ["W1", "W2", "W3", "W4", "W5"],
      baseline: 30,
      beforeValue: "30%",
      afterValue: "100%",
      unit: "%",
    },
  },
  {
    slug: "litto-dictionary",
    index: "03",
    title: "Litto — Bilingual AI Dictionary & Page Check",
    cardTitle: "Litto — Bilingual AI Dictionary & Page Check",
    titleLines: ["Litto", "Dictionary"],
    category: "EDTECH AI",
    badge: "AI APP",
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
      "Unifying A–Z offline-first English-Hindi vocabulary cards, automatic spelling correction, synonyms & antonyms, messy-handwriting OCR, and interactive Galat → Sahi page error checks into one calm learning workspace for Indian students.",
    client: "Litto Dictionary (End-to-End Product)",
    role: "Product Designer & Full-Stack Builder",
    duration: "End-to-End · AI App",
    goal: "Help Indian students learn English-Hindi vocabulary offline and check handwritten notebook pages with instant Galat → Sahi AI corrections.",
    wireframe: "A–Z bilingual dictionary cards paired with Camera/Gallery Page Check OCR.",
    wireframeBlocks: [
      { label: "01 / A–Z Bilingual", note: "Offline-first English-Hindi cards" },
      { label: "02 / Handwriting OCR", note: "Messy notebook photo parsing" },
      { label: "03 / Galat → Sahi", note: "Inline word & grammar fixes" },
    ],
    wireframeImages: [],
    processIntro: "Designed for zero-friction student study flows in Hinglish and English.",
    processSteps: [],
    processImages: [],
    prototype: "Full interactive case study hosted natively.",
    prototypeImages: [],
    result: "Combined offline bilingual dictionary with instant AI handwriting page checks.",
    kpis: [
      { percent: 100, value: "A–Z", label: "Offline bilingual cards" },
      { percent: 100, value: "OCR + AI", label: "Handwriting page check" },
      { percent: 100, value: "Galat → Sahi", label: "Visual error markup" },
    ],
    trend: {
      title: "Litto study accuracy",
      subtitle: "Student check completion (%)",
      data: [40, 62, 80, 94, 100],
      labels: ["W1", "W2", "W3", "W4", "W5"],
      baseline: 40,
      beforeValue: "40%",
      afterValue: "100%",
      unit: "%",
    },
  },
  {
    slug: "di-health-hospital-system",
    index: "01",
    title: "DI Health HMS",
    cardTitle: "Hospital Patient Management System – Tablet & Web App",
    titleLines: ["DI Health", "Hospital OS"],
    category: "HEALTHCARE OS",
    badge: "FEATURED",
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
      "A tablet-first hospital management system and companion web portal unifying receptionists, doctors, lab techs, pharmacists, and patients.",
    client: "DI Health (Dhakad Innovation)",
    role: "Lead UI/UX & Product Designer",
    duration: "7 weeks",
    goal: "Eliminate paper slips, manual token queues, and departmental silos across hospital operations. The goal: build a fast, reliable, intuitive tablet-first workflow for clinical staff while keeping every patient’s queue status, prescription, and lab report stress-free and transparent.",
    wireframe:
      "Mapped end-to-end multi-role information architecture branching from a central dashboard into Doctor, Lab Technician, Pharmacy, and Receptionist workspaces—validating token generation, vitals capture, and prescription flows through tablet wireframes.",
    wireframeBlocks: [
      {
        label: "01 / Live Token Queue",
        note: "Receptionist registration, live SMS token updates & status pills",
      },
      {
        label: "02 / Clinical Visit Pad",
        note: "Tabbed vitals, complaints, allergies, systematic exam & Rx drawer",
      },
      {
        label: "03 / Lab & Pharmacy Sync",
        note: "Digital lab requests, report uploads & printable WhatsApp summaries",
      },
    ],
    wireframeImages: [
      {
        src: "/behance/di-health/ia.webp",
        alt: "DI Health Information Architecture",
        caption: "Multi-role Information Architecture — Doctor, Lab, Pharmacy & Receptionist",
      },
      {
        src: "/behance/di-health/wireframe.webp",
        alt: "DI Health Tablet Wireframes",
        caption: "Low & mid-fidelity tablet dashboard and clinical workflow wireframes",
      },
    ],
    processIntro:
      "Ran a 7-week mixed qualitative and quantitative UX study across 7 structured hospital interview tracks—synthesizing four real stakeholder personas: Neha (Patient), Anita (Receptionist), Dr. Sharma (Doctor), and Ravi (Lab Technician).",
    processSteps: [
      {
        number: "01",
        title: "Empathize (1W)",
        detail:
          "Interviewed patients, receptionists, doctors, and lab technicians to surface queue & paperwork bottlenecks.",
      },
      {
        number: "02",
        title: "Define (2W)",
        detail:
          "Built 4 stakeholder personas, end-to-end role user flows, and a unified departmental IA tree.",
      },
      {
        number: "03",
        title: "Ideate (1W)",
        detail:
          "Sketched rapid tablet wireframes for live token management, dosage drawers, and lab billing sync.",
      },
      {
        number: "04",
        title: "Prototype (3W)",
        detail:
          "Crafted a clean clinical royal-blue & Nunito Sans design system across 20+ production tablet screens.",
      },
    ],
    processImages: [
      {
        src: "/behance/di-health/personas.webp",
        alt: "DI Health Stakeholder Personas",
        caption: "4 Stakeholder Personas — Patient, Receptionist, Doctor & Lab Technician",
      },
      {
        src: "/behance/di-health/system.webp",
        alt: "DI Health Design System",
        caption: "Clinical Royal Blue palette & Nunito Sans typographic system",
      },
    ],
    prototype:
      "Delivered a complete tablet & web interface covering DI Health Login, Admin Dashboard with live visit & ₹11.2L (Sample data — illustrative mockup) earnings analytics, color-coded Token Queue, Vitals table, two-pane Medicine Prescription builder with Dose 1/Dose 2 slide-over drawer, Lab billing accordion, and one-tap Print/Email/WhatsApp medical reports.",
    prototypeImages: [
      {
        src: "/behance/di-health/ui-dashboard.webp",
        alt: "DI Health Admin Dashboard UI",
        caption: "Admin & Staff Dashboard — live patient visits, active doctors & 6-month earnings",
      },
      {
        src: "/behance/di-health/ui-tokens.webp",
        alt: "DI Health Token Queue UI",
        caption: "Real-Time OPD Token Queue with color-coded status pills & wait timers",
      },
      {
        src: "/behance/di-health/ui-prescription.webp",
        alt: "DI Health Prescription Dosage Configurator",
        caption: "Digital Medicine Prescription workspace with Dose 1 / Dose 2 configurator drawer",
      },
      {
        src: "/behance/di-health/ui-report.webp",
        alt: "DI Health Printable Medical Report",
        caption: "Unified Printable & WhatsApp-shareable Patient Medical Record summary",
      },
    ],
    result:
      "Connected reception, OPD consultations, lab diagnostics, and pharmacy under one digital record—designed to cut patient waiting times by 30–40%, accelerate pharmacy dispensing by 50%, and bring 80% of token & report checks online.",
    kpis: [
      { percent: 40, value: "-40%", label: "Target waiting time drop" },
      { percent: 50, value: "50%", label: "Faster pharmacy dispensing" },
      { percent: 80, value: "80%", label: "Online token & report adoption" },
    ],
    trend: {
      title: "Hospital workflow efficiency",
      subtitle: "Projected OPD throughput index across rollout",
      data: [42, 48, 56, 68, 79, 88],
      labels: ["W1", "W2", "W3", "W4", "W5", "W6"],
      baseline: 42,
      beforeValue: "42",
      afterValue: "88",
      unit: "%",
    },
  },
  {
    slug: "hourly-rooms",
    index: "02",
    title: "Hourly Rooms",
    cardTitle: "Hotel Booking UI/UX Case Study",
    titleLines: ["Hourly", "Rooms"],
    category: "TRAVEL & BOOKING",
    badge: "UX CASE STUDY",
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
      "A complete mobile UI/UX redesign for Hourly Rooms—replacing cluttered legacy screens with a 3-step booking flow and upfront 3h / 6h / 9h / 12h pricing.",
    client: "Hourly Rooms (Beta)",
    role: "UI/UX Product Designer",
    duration: "5 weeks",
    goal: "Audit and redesign the legacy Hourly Rooms app after observing real check-ins and top competitors. Replace cramped typography and loud promo clutter with a faster, clearer, judgment-free 3-step hourly booking experience.",
    wireframe:
      "Benchmarked Brevistay, Bag2Bag, MiStay, and OYO Hourly—then redesigned search, city shortcuts, inline 3h/6h/9h/12h rate chips, and tabbed hotel detail screens in dark-mode wireframes before high-fidelity visual polish.",
    wireframeBlocks: [
      {
        label: "01 / Upfront Slot Chips",
        note: "Inline 3hrs / 6hrs / 9hrs / 12hrs pricing directly on listing cards",
      },
      {
        label: "02 / Smart Stays Filter",
        note: "Bottom sheet with Date, Check-in Time, Hourly Rate & Couple/Single toggle",
      },
      {
        label: "03 / Tabbed Trust Detail",
        note: "Overview, Amenities, Nearby Landmarks, Reviews & Local-ID clarity",
      },
    ],
    wireframeImages: [
      {
        src: "/behance/hourly-rooms/wireframe.webp",
        alt: "Hourly Rooms Wireframes",
        caption: "Low-fidelity mobile wireframes for search, listings & tabbed hotel details",
      },
      {
        src: "/behance/hourly-rooms/before-after.webp",
        alt: "Hourly Rooms Before and After Redesign",
        caption: "Before vs. After audit — replacing cluttered legacy UI with calm hierarchy",
      },
    ],
    processIntro:
      "Executed a disciplined 5-week redesign sprint (1 week each for Research, Define, Ideate, Design, and Test) anchored by 10+ survey responses, contextual check-in observations, competitive audits, and two personas: Aisha Khan (25, Student) and Rohit Sharma (32, Sales Executive).",
    processSteps: [
      {
        number: "01",
        title: "Research (1W)",
        detail:
          "Ran user interviews, 10+ surveys, contextual check-in checks, and a 9-point competitor matrix.",
      },
      {
        number: "02",
        title: "Define (1W)",
        detail:
          "Synthesized core trust & privacy insights around surprise fees and instant availability.",
      },
      {
        number: "03",
        title: "Ideate & Design (2W)",
        detail:
          "Crazy 8s, Poppins type scale, primary #FF0001 red + coral-pink gradients & 3-step checkout.",
      },
      {
        number: "04",
        title: "Test (1W)",
        detail:
          "Validated readability, hourly slot clarity, and one-tap rebooking in usability testing.",
      },
    ],
    processImages: [
      {
        src: "/behance/hourly-rooms/personas.webp",
        alt: "Hourly Rooms User Personas",
        caption: "User Personas — Aisha Khan (Student) & Rohit Sharma (Sales Executive)",
      },
      {
        src: "/behance/hourly-rooms/about.webp",
        alt: "Hourly Rooms Product Overview",
        caption: "6 Core Product Pillars & high-fidelity listing and detail screen previews",
      },
    ],
    prototype:
      "Full mobile redesign featuring quick city bubbles (Nearby, Patna, Delhi, Mumbai, Agra), Economic/Budget/Premium category pills, inline 3h/6h/9h/12h duration pricing, Paytm offers, couple-friendly & local-ID badges, and a sticky green Book Now bar.",
    prototypeImages: [
      {
        src: "/behance/hourly-rooms/ui-listings.webp",
        alt: "Hourly Rooms Listings and Filter UI",
        caption: "Redesigned listings with inline 3h / 6h / 9h / 12h rate chips & category filters",
      },
      {
        src: "/behance/hourly-rooms/ui-detail.webp",
        alt: "Hourly Rooms 3D Detail Screen Showcase",
        caption: "Tabbed Hotel Detail breakdown — Reviews, Nearby Locations & Amenities",
      },
    ],
    result:
      "Transformed a cramped, promo-heavy legacy hotel app into a clean 3-step booking flow with transparent hourly pricing—earning the highest engagement on Behance.",
    kpis: [
      { percent: 90, value: "3 Steps", label: "Streamlined booking flow" },
      { percent: 80, value: "4 Slots", label: "Upfront 3/6/9/12h pricing" },
      { percent: 92, value: "9 Apps", label: "Competitors benchmarked" },
    ],
    trend: {
      title: "Booking flow speed & clarity",
      subtitle: "Usability test completion score across sprints (%)",
      data: [48, 55, 64, 76, 86, 93],
      labels: ["W1", "W2", "W3", "W4", "W5", "Test"],
      baseline: 48,
      beforeValue: "48%",
      afterValue: "93%",
      unit: "%",
    },
  },
  {
    slug: "umeed-foundation",
    index: "03",
    title: "Umeed Foundation",
    cardTitle: "Donation & Ambulance App UI/UX Case Study",
    titleLines: ["Umeed", "Foundation"],
    category: "SOS & DONATION",
    badge: "UX CASE STUDY",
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
      "A dual-purpose mobile app blending real-time emergency ambulance booking with transparent fundraising campaigns for children in need.",
    client: "Umeed Welfare Foundation",
    role: "Solo Freelance UI/UX Designer",
    duration: "3 weeks",
    goal: "Design a single mobile experience that handles two contrasting emotional states without friction: urgent emergency ambulance dispatch with live map tracking, and deeply trustworthy, inspiring donations for underprivileged children.",
    wireframe:
      "Split the information architecture cleanly right from the splash screen into two dedicated journeys—a green Funding Flow (Medical / Financial / Education) and a bold red SOS Ambulance Flow—backed by 50+ mobile wireframes.",
    wireframeBlocks: [
      {
        label: "01 / Dual-CTA Splash",
        note: "Instant fork between green Donate CTA & high-urgency red SOS Ambulance",
      },
      {
        label: "02 / Live Map Dispatch",
        note: "OTP + pickup/drop search, arriving/dropping ETA & one-tap Call Driver",
      },
      {
        label: "03 / Transparent Giving",
        note: "Live funding goals, countdown bars, quick amount sheet & ‘Our Heroes’ tree",
      },
    ],
    wireframeImages: [
      {
        src: "/behance/umeed-foundation/flows.webp",
        alt: "Umeed Research Numbers & Dual User Flows",
        caption: "Research metrics (100+ hrs, 10+ interviews, 50+ wireframes) & dual user flows",
      },
      {
        src: "/behance/umeed-foundation/wireframe.webp",
        alt: "Umeed Foundation Mobile Wireframes",
        caption: "Low-fidelity mobile wireframes spanning splash, home feed & donation modal",
      },
    ],
    processIntro:
      "Completed 100+ hours of research, 10+ user interviews, and 50+ wireframes over a focused 3-week freelance sprint—distilling 8 high-trust features including color psychology, Funder Tree recognition, campaign progress timers, and live driver ETA.",
    processSteps: [
      {
        number: "01",
        title: "Define",
        detail:
          "Framed the dual urgency-and-empathy challenge for SOS ambulance and charity giving.",
      },
      {
        number: "02",
        title: "Research",
        detail:
          "Ran 10+ interviews and Structured UX research & stakeholder input to uncover donor trust triggers.",
      },
      {
        number: "03",
        title: "Wireframe",
        detail:
          "Mapped 50+ wireframes separating zero-friction SOS dispatch from campaign browsing.",
      },
      {
        number: "04",
        title: "Test",
        detail:
          "Validated dark-theme readability, neon green CTAs, and live map ambulance flows.",
      },
    ],
    processImages: [
      {
        src: "/behance/umeed-foundation/overview.webp",
        alt: "Umeed Foundation 3-Phone Showcase",
        caption: "High-contrast monochrome photography paired with hope-driven green CTAs",
      },
    ],
    prototype:
      "High-fidelity iOS prototype pairing emotional black-and-white photography and dark surfaces (#0D0D0D) with vibrant green (#00D600) donation CTAs, red SOS emergency triggers, donor congratulation cards, and Google Maps–style live ambulance route tracking.",
    prototypeImages: [
      {
        src: "/behance/umeed-foundation/ui-splash.webp",
        alt: "Umeed Dual-CTA Splash Flow",
        caption: "Dual-CTA Splash screen routing users directly to Donation or red SOS Ambulance",
      },
      {
        src: "/behance/umeed-foundation/ui-ambulance.webp",
        alt: "Umeed Real-Time Ambulance Tracking UI",
        caption: "End-to-end map booking, arriving/dropping ETA card & live driver tracking",
      },
      {
        src: "/behance/umeed-foundation/ui-campaign.webp",
        alt: "Umeed Annotated Campaign Home Screen",
        caption: "Annotated Campaign Home — categories, progress bars, countdowns & ‘Our Heroes’",
      },
    ],
    result:
      "Unified life-saving emergency dispatch and transparent charitable giving into a single cohesive mobile experience backed by dual-journey wireframing across emergency and donation flows.",
    kpis: [
      { percent: 100, value: "50+", label: "Mobile wireframes explored" },
      { percent: 84, value: "50+", label: "Mobile wireframes explored" },
      { percent: 78, value: "10+", label: "User interviews synthesized" },
    ],
    trend: {
      title: "Dual-journey usability score",
      subtitle: "Prototype task success across iteration rounds (%)",
      data: [54, 62, 71, 80, 88, 94],
      labels: ["R1", "R2", "R3", "R4", "R5", "R6"],
      baseline: 54,
      beforeValue: "54%",
      afterValue: "94%",
      unit: "%",
    },
  },
  {
    slug: "jivdani-hospital",
    index: "04",
    title: "Jivdani Hospital",
    cardTitle: "Hospital App UI Case Study",
    titleLines: ["Jivdani", "Hospital"],
    category: "WEB & MOBILE UI",
    badge: "UX CASE STUDY",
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
      "A modern responsive hospital website and companion mobile app for Mumbai’s Jivdani Hospital—built for sub-2-minute booking and instant emergency access.",
    client: "Jivdani Hospital, Mumbai",
    role: "UI/UX & Web/App Designer",
    duration: "6 weeks",
    goal: "Give patients across every age group a clean, calm healthcare portal where they can search specialists, book appointments in under 2 minutes without calling reception, explore 82-test diagnostic packages, and trigger 24×7 emergency ambulance support immediately.",
    wireframe:
      "Structured 8 core patient-first modules—Doctor Profiles, Online Appointment, Patient Stories, FAQ, Health Articles, Health Packages & Pricing, Services & Departments, and Medical Records—paired with a companion mobile app preview.",
    wireframeBlocks: [
      {
        label: "01 / Instant Doctor Search",
        note: "Hero doctor search bar + Sonography, Ultrasound & Blood Test engine",
      },
      {
        label: "02 / Specialist & Packages",
        note: "Filterable Orthopedic/Neurologist carousel & transparent ₹1,799 checkup cards",
      },
      {
        label: "03 / 24×7 Emergency & App",
        note: "Homepage SOS access, live queue marquee & companion mobile app screens",
      },
    ],
    wireframeImages: [
      {
        src: "/behance/jivdani-hospital/process.webp",
        alt: "Jivdani Hospital 4-Phase Design Process",
        caption: "4-Phase Patient-Centered Design Process — Empathize to Test",
      },
    ],
    processIntro:
      "Grounded every layout decision in three real age-diverse Mumbai patient personas—Astha Devi (64, Senior Patient), Priya Sharma (24, Busy Young Adult), and Anjali Verma (14, Emergency-First Student)—removing text-heavy medical walls and buried emergency numbers.",
    processSteps: [
      {
        number: "01",
        title: "Empathize",
        detail:
          "Mapped accessibility needs across senior, young-adult, and emergency-first patient groups.",
      },
      {
        number: "02",
        title: "Define",
        detail:
          "Scoped 8 essential healthcare modules targeting sub-2-minute appointment booking.",
      },
      {
        number: "03",
        title: "Ideate & Design",
        detail:
          "Crafted an airy white & violet (#7B4BFF) web system plus companion iOS/Android app UI.",
      },
      {
        number: "04",
        title: "Test",
        detail:
          "Refined specialist fee visibility, expandable 82-test checkup cards, and WhatsApp consult CTAs.",
      },
    ],
    processImages: [
      {
        src: "/behance/jivdani-hospital/personas.webp",
        alt: "Jivdani Hospital Patient Personas",
        caption: "3 Age-Diverse Patient Personas — Astha Devi (64), Priya Sharma (24) & Anjali Verma (14)",
      },
    ],
    prototype:
      "Complete responsive landing page and companion mobile app showcase featuring DNA particle hero art, filterable specialist cards with fees, hospital trust stats (15 yrs experience, 50+ daily patients, treatment quality overview (sample data), 30k+ cured), lab categories, full-body checkup cart, and WhatsApp consultation scheduling.",
    prototypeImages: [
      {
        src: "/behance/jivdani-hospital/ui-full.webp",
        alt: "Jivdani Hospital Full Responsive Webpage & Companion Mobile App",
        caption: "Full Jivdani Hospital desktop experience & 4 companion patient mobile app screens",
      },
    ],
    result:
      "Unified specialist discovery, 82-test diagnostic checkup packages, health articles, and 24×7 emergency access into a calm, high-trust healthcare experience built for sub-2-minute bookings.",
    kpis: [
      { percent: 94, value: "<2 min", label: "Target online booking flow" },
      { percent: 88, value: "8 Modules", label: "Core patient care journeys" },
      { percent: 94, value: "<2 min", label: "Target online booking flow" },
    ],
    trend: {
      title: "Patient self-service readiness",
      subtitle: "Prototype task completion across age groups (%)",
      data: [52, 60, 69, 78, 88, 95],
      labels: ["W1", "W2", "W3", "W4", "W5", "W6"],
      baseline: 52,
      beforeValue: "52%",
      afterValue: "95%",
      unit: "%",
    },
  },
];
