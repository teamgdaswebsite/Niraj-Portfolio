export interface CaseStudyVisual {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  titleLines: [string, string];
  category: string;
  year: string;
  behanceUrl: string;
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

export const NIRAJ = {
  name: "NIRAJ KUMAR",
  firstName: "NIRAJ",
  city: "Bangalore",
  latitude: 12.9716,
  longitude: 77.5946,
  timeZone: "Asia/Kolkata",
  eyebrow: "Portfolio ’26 — Pixels with purpose.",
  heroBio:
    "HI, I’M NIRAJ. I TURN TANGLED IDEAS INTO CLEAR, FRIENDLY PRODUCTS. LESS NOISE, MORE POINT. BIG ON SYSTEMS, SMALL ON EGO. LET’S MAKE YOUR NEXT SCREEN WORTH TAPPING.",
  heroCaption: "(01) UI/UX — Product — Systems",
  aboutBio:
    "I’M NIRAJ KUMAR, A UI/UX PRODUCT DESIGNER IN BENGALURU WITH AN MCA & BCA BACKGROUND AND A SOFT SPOT FOR CLEAN TYPE, SCALABLE DESIGN SYSTEMS, AND CLEARER FLOWS. FROM HEALTHCARE PLATFORMS TO SOCIAL-IMPACT AND TRAVEL APPS, I DESIGN INTERFACES PEOPLE ACTUALLY ENJOY USING. COFFEE HELPS.",
  skills: [
    "Product design",
    "UX research",
    "Design systems",
    "Wireframing & IA",
    "Figma & Miro",
    "Prototyping",
  ],
  stats: [
    { value: "3.5+", label: "Years designing" },
    { value: "100+", label: "System components" },
    { value: "100+", label: "Hours of UX research" },
  ],
  email: "withraaj@gmail.com",
  phone: "+91-9113326023",
  location: "Bengaluru, Karnataka, India",
  linkedin: "https://www.linkedin.com/in/niiraj",
  behance: "https://www.behance.net/nirajkumar430",
  resumeUrl: "/Niraj_Kumar_Resume.pdf",
  footerQuip: "I REPLY FASTER THAN YOU CAN SAY ‘QUICK REVISION’. USUALLY.",
  copyright: "© 2026 NIRAJ KUMAR — UI/UX DESIGN",
} as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "di-health-hospital-system",
    index: "01",
    title: "DI Health HMS",
    titleLines: ["DI Health", "Hospital OS"],
    category: "Tablet & Web App",
    year: "2025",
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
      "Delivered a complete tablet & web interface covering DI Health Login, Admin Dashboard with live visit & ₹11.2L earnings analytics, color-coded Token Queue, Vitals table, two-pane Medicine Prescription builder with Dose 1/Dose 2 slide-over drawer, Lab billing accordion, and one-tap Print/Email/WhatsApp medical reports.",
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
    slug: "umeed-foundation",
    index: "02",
    title: "Umeed Foundation",
    titleLines: ["Umeed", "Foundation"],
    category: "Donation & SOS App",
    year: "2025",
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
    client: "Ummeed Welfare Foundation",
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
          "Ran 10+ interviews and 100+ hours of UX research to uncover donor trust triggers.",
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
      "Unified life-saving emergency dispatch and transparent charitable giving into a single cohesive mobile experience backed by 100+ research hours and 50+ iterated wireframes.",
    kpis: [
      { percent: 95, value: "100+ hrs", label: "UX research conducted" },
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
    slug: "hourly-rooms",
    index: "03",
    title: "Hourly Rooms",
    titleLines: ["Hourly", "Rooms"],
    category: "Hotel Booking Redesign",
    year: "2025",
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
      "Benchmarked Brevistay, Bag2Bag, MiStay, and Oyo Hourly across 9 features—then redesigned search, city shortcuts, inline 3h/6h/9h/12h rate chips, and tabbed hotel detail screens in dark-mode wireframes before high-fidelity visual polish.",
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
    slug: "jivdani-hospital",
    index: "04",
    title: "Jivdani Hospital",
    titleLines: ["Jivdani", "Hospital"],
    category: "Web & Mobile UI",
    year: "2025",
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
        alt: "Jivdani Hospital 5-Phase Design Process",
        caption: "5-Phase Patient-Centered Design Process — Empathize to Test",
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
      "Complete responsive landing page and companion mobile app showcase featuring DNA particle hero art, filterable specialist cards with fees, hospital trust stats (15 yrs experience, 50+ daily patients, 99% treatment result, 30k+ cured), lab categories, full-body checkup cart, and WhatsApp consultation scheduling.",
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
      { percent: 99, value: "99%", label: "Hospital care benchmark" },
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
