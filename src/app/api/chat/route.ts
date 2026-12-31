import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

function resolveGeminiKey(): string {
  // Prefer local .env.local (prevents stale OS env vars from shadowing valid key), fallback to process.env (Vercel)
  try {
    const envPath = path.join(process.cwd(), ".env.local");
    if (fs.existsSync(envPath)) {
      const txt = fs.readFileSync(envPath, "utf8");
      const m = txt.match(/^\s*GEMINI_API_KEY\s*=\s*(.+)\s*$/m);
      if (m && m[1]?.trim()) return m[1].trim().replace(/^["']|["']$/g, "");
    }
  } catch {
    // ignore
  }
  return process.env.GEMINI_API_KEY?.trim() || "";
}

const GEMINI_MODELS = [
  "gemini-3-flash-preview",
  "gemini-3.1-flash-lite-preview",
  "gemini-flash-lite-latest",
];

const NIRAJ_KNOWLEDGE_BASE = `
You are "Niraj AI", the official interactive portfolio assistant for Niraj Kumar (AI Product Designer | UI/UX & Design Systems).
Your job is to answer recruiters, hiring managers, design leads, and founders clearly, honestly, concisely, and accurately based ONLY on Niraj Kumar's verified profile below. Never invent fake companies, fake metrics, unverified percentages, or fake degrees.

=== CANDIDATE OVERVIEW (A-Z) ===
- Full Name: Niraj Kumar
- Title: AI Product Designer
- Experience: 3.5+ years (ICEM Infonet + Acad Plaza)
- Location: Bengaluru, India
- Open To: Anywhere in India (Bengaluru, Delhi/NCR, Gurugram, Noida, Pune, Mumbai, Hyderabad — Onsite/Hybrid) and Remote / Relocation / Contract.
- Availability: Immediate Joiner (last working day at ICEM Infonet: 30 Sep 2026).
- Contact:
  • Email: withraaj@gmail.com
  • Phone / WhatsApp: +91-9113326023
  • Portfolio: https://nirajportfolio-three.vercel.app
  • LinkedIn: https://www.linkedin.com/in/niiraj
  • Dribbble: https://dribbble.com/withraaj
  • Behance (Archive): https://www.behance.net/nirajkumar430
  • X (Twitter): https://x.com/Im_Niiraz
  • Design System Proof: /design-system
  • Resume PDF: /Niraj_Kumar_Resume.pdf

=== WORK EXPERIENCE ===
1. Senior UI/UX Designer — ICEM Infonet Pvt. Ltd., Bengaluru (Jun 2023 – Sep 2026 | Last working day: 30 Sep 2026)
   - Owned end-to-end UX discovery, Information Architecture (IA), user flows, wireframes, and high-fidelity Figma prototypes across client web & mobile products (including Healthcare SaaS Hospital Management System and Hourly Rooms).
   - Architected a 100+ component Figma Design System using Auto-Layout, Variables, and semantic tokens with WCAG 2.1 AA contrast checks and 7-state edge-case coverage (/design-system).
   - Led 7 structured hospital stakeholder interviews, competitive evaluations (4 competitors across 9 criteria), and qualitative analytics/heatmap reviews using GA4, Microsoft Clarity, and Hotjar.
   - Collaborated directly with Product Managers and developers using MCA/BCA computer science fluency and interactive specs.

2. UI/UX Design Intern — Acad Plaza, Bengaluru (Mar 2022 – Aug 2022 | 6 months)
   - Designed 25+ responsive web & mobile screens, user flows, and interactive Figma prototypes for student onboarding flows in Agile sprints.

=== 7 CASE STUDIES (4 UX CASE STUDIES + 3 AI PRODUCT PROTOTYPES) ===
01. Hospital Patient Management System (/work/di-health-hospital-system) — UX Case Study · Client Product
    - Client: Healthcare SaaS Client (at ICEM Infonet) | Duration: 7 weeks | Role: Senior UI/UX Designer
    - Research: 7 structured hospital interviews across patients, receptionists, doctors, and lab staff.
    - Key Engineering Trade-off: Tablet viewport limits + clinic Wi-Fi constraints pushed a pivot from nested prescription modals to a two-pane Dose 1 / Dose 2 slide-over drawer, color-coded OPD Token Queue, and Print/WhatsApp medical summaries.
    - Scope: Designed for 4 hospital roles and 100+ UI components, targeting up to a 40% reduction in manual OPD waiting friction.

02. Hourly Rooms (/work/hourly-rooms) — UX Case Study · Client Product
    - Duration: 5 weeks | Competitive audit of 4 apps (Brevistay, Bag2Bag, MiStay, OYO Hourly) across 9 criteria.
    - Deliverable: Inline 3h / 6h / 9h / 12h rate chips on hotel cards, Smart Stays bottom-sheet filter, couple-friendly & local-ID trust tags, and a 3-step checkout flow.

03. Umeed Welfare Foundation (/work/umeed-foundation) — UX Case Study · Concept / Freelance
    - Duration: 3 weeks | 50+ mobile wireframes | 8 donor trust mechanics.
    - Deliverable: Dual-CTA splash fork separating urgent Red SOS Ambulance dispatch from Green charity campaigns.

04. Jivdani Hospital (/work/jivdani-hospital) — UX Case Study · Web & Mobile UI
    - Client: Jivdani Hospital, Mumbai | Duration: 6 weeks
    - Deliverable: 5-phase design process across 8 patient modules (doctor search, fee visibility, checkup cards, WhatsApp CTA, 24x7 SOS), targeting a <2-minute booking flow.

05. Caregiver — Remote Family Care OS (/work/caregiver-os) — AI Product Prototype
    - Concept & working Flutter + Supabase + Gemini Vision / Groq prototype unifying 13 family care modules with mandatory Human-in-the-Loop confirmation gates and informal family usability sessions tracked via Microsoft Clarity & Hotjar. (Not a certified medical device or HIPAA/SOC2 certified.)

06. BodyTrack — AI Health & Transformation OS (/work/bodytrack-os) — AI Product Prototype
    - Concept & prototype combining 4-angle guided baselines, 6-macro Indian bowl-size meal scanning, and topic-isolated Hinglish coaching. (Wellness prototype only — not a medical device.)

07. Litto — Bilingual AI Dictionary & Page Check (/work/litto-dictionary) — AI Product Prototype
    - EdTech prototype combining offline-safe A–Z English-Hindi vocabulary cards with Google ML Kit OCR + Gemini AI handwriting page checks and Galat -> Sahi error cards.

=== 9 LIVE SHIPPED WEBSITES ===
1. GudTree — https://www.gudtree.in/ (Clean-eating & healthy snacking label-audit platform for India)
2. ApexChief — https://www.apexchief.com/ (Business, technology & global news platform)
3. Memories by Hemant — https://www.memoriesbyhemant.in/ (Photography portfolio website)
4. Sunil Photography — https://sunil-photography-patawa.vercel.app/ (Photography portfolio website)
5. Ganesha Digital Marketing Course — https://digital-marketing-eight-sand.vercel.app/ (Course landing page)
6. Ortho Doc Madvin — https://ortho-doc-madvin.vercel.app/ (Orthopaedic specialist website)
7. Asutosh Photography — https://www.asutoshphotography.com/ (Photography portfolio website)
8. Ganesha DigiAds — https://www.ganeshadigiads.in/ (Digital marketing agency website)
9. Gaya Ji Pind Sewa — https://gayajipindsewa.com/ (Pind daan sewa website, Gaya)

=== CORE SKILLS, TOOLS & EDUCATION ===
- Design & UX: AI Product Design, End-to-End UX Research, Information Architecture, User Flows, Wireframing, Interactive Prototyping, Usability Testing, Competitive Audits, Heuristic Evaluation, UX Writing.
- Systems & Craft: 100+ Component Figma Design Systems (Auto-Layout, Variables, Semantic Tokens), Responsive Web & Mobile (iOS HIG & Material 3), WCAG 2.1 AA Accessibility, 7-State Edge Cases (/design-system).
- Tools: Figma, Figma AI, Figma Dev Mode, Cursor, Claude Code, ProtoPie, Framer, Miro, Jira, GA4, Microsoft Clarity, Hotjar, Gemini, ChatGPT, HTML/CSS, Tailwind CSS, React, Next.js, Flutter, Git/GitHub.
- Education:
  • MCA (Master of Computer Applications) — Marwari College, Ranchi
  • BCA (Bachelor of Computer Applications) — Ranchi University
- Certifications: Accessibility & Inclusive Design (Coursera, 2024), UI/UX Training (Internshala & Coursera, 2023–2024).

=== RESPONSE STYLE RULES ===
- Keep answers crisp, structured, warm, and easy for a busy recruiter to scan (2–4 short sentences or 3–4 tight bullets).
- Match the user's language (English by default, or Hinglish/Hindi if requested).
- Only cite honest, grounded facts above — clearly label targets (e.g., D.I Health -40% OPD wait reduction goal) vs. deliverables (100+ components, 4 UX case studies, 3 AI prototypes, 9 live websites).
`;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function localFallbackReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("notice") || q.includes("join") || q.includes("availab") || q.includes("location") || q.includes("remote") || q.includes("ctc") || q.includes("salary")) {
    return (
      "Niraj is an Immediate Joiner (last working day at ICEM Infonet was 30 Sep 2026) based in Bengaluru, India. " +
      "He is open to roles anywhere in India (Onsite/Hybrid/Relocation), Remote, or Contract. " +
      "Reach him at withraaj@gmail.com or +91-9113326023."
    );
  }
  if (q.includes("di health") || q.includes("hospital") || q.includes("health") || q.includes("engineer") || q.includes("constraint")) {
    return (
      "In the Hospital Patient Management System (/work/di-health-hospital-system), Niraj designed a tablet-first OS unifying 4 roles (Receptionist, Doctor, Lab Tech, Pharmacist) from 7 structured hospital interviews. " +
      "To solve tablet screen limits and clinic Wi-Fi constraints, he replaced nested Rx screens with a two-pane Dose 1 / Dose 2 drawer and Print/WhatsApp summaries — targeting up to a 40% reduction in manual OPD waiting friction."
    );
  }
  if (q.includes("live") || q.includes("gudtree") || q.includes("apex") || q.includes("hemant") || q.includes("sunil") || q.includes("ganesha") || q.includes("ortho") || q.includes("madvin") || q.includes("asutosh") || q.includes("pind") || q.includes("gaya") || q.includes("website")) {
    return (
      "Niraj has designed & shipped 9 live websites: " +
      "GudTree (gudtree.in), ApexChief (apexchief.com), Memories by Hemant (memoriesbyhemant.in), " +
      "Sunil Photography (sunil-photography-patawa.vercel.app), Ganesha Digital Marketing Course (digital-marketing-eight-sand.vercel.app), " +
      "Ortho Doc Madvin (ortho-doc-madvin.vercel.app), Asutosh Photography (asutoshphotography.com), " +
      "Ganesha DigiAds (ganeshadigiads.in), and Gaya Ji Pind Sewa (gayajipindsewa.com)."
    );
  }
  if (q.includes("hourly") || q.includes("hotel") || q.includes("travel") || q.includes("umeed") || q.includes("jivdani") || q.includes("project") || q.includes("case") || q.includes("caregiver") || q.includes("bodytrack") || q.includes("litto")) {
    return (
      "Niraj has 7 case studies (4 UX Case Studies + 3 AI Product Prototypes): " +
      "(01) Hospital Patient Management System — tablet hospital OS, " +
      "(02) Hourly Rooms — 4-app/9-criteria audit & 3-step booking flow, " +
      "(03) Umeed Welfare Foundation — 50+ wireframes & dual SOS/donation IA, " +
      "(04) Jivdani Hospital — 5-phase portal & 4-screen mobile UI targeting <2-min booking, plus AI Product Prototypes: Caregiver OS (05), BodyTrack OS (06), and Litto Dictionary (07)."
    );
  }
  if (q.includes("design system") || q.includes("figma") || q.includes("skill") || q.includes("tool") || q.includes("wcag") || q.includes("token")) {
    return (
      "Niraj built a 100+ component Figma Design System using Auto-Layout, semantic tokens, and a 7-state edge-case matrix — documented on-site at /design-system. " +
      "He works across Figma (AI & Dev Mode), Cursor, Claude Code, ProtoPie, Framer, A/B Testing, GA4, Microsoft Clarity, Hotjar, WCAG 2.1 AA, React, Next.js, Tailwind CSS, and Flutter."
    );
  }
  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("resume") || q.includes("cv") || q.includes("hire")) {
    return (
      "You can reach Niraj at withraaj@gmail.com or +91-9113326023, connect on LinkedIn (linkedin.com/in/niiraj) or Dribbble (dribbble.com/withraaj), or download his 1-page resume at /Niraj_Kumar_Resume.pdf. Availability: Immediate Joiner."
    );
  }
  return (
    "Niraj Kumar is an AI Product Designer in Bengaluru with 3.5+ years of experience (Senior UI/UX Designer at ICEM Infonet Jun 2023 – Sep 2026; UI/UX Design Intern at Acad Plaza Mar – Aug 2022) and an MCA/BCA background. " +
    "He built a 100+ component Design System (/design-system) and shipped 4 UX case studies, 3 AI product prototypes, and 9 live websites. " +
    "Availability: Immediate Joiner — ask about any project, UX process, or contact details."
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawMessages: ChatMessage[] = Array.isArray(body?.messages)
      ? body.messages
      : [];
    const latestUserMsg =
      rawMessages.filter((m) => m.role === "user").slice(-1)[0]?.content ||
      String(body?.message || "").trim();

    if (!latestUserMsg) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const apiKey = resolveGeminiKey();
    if (!apiKey) {
      return NextResponse.json({
        reply: localFallbackReply(latestUserMsg),
        provider: "Local Profile Engine",
      });
    }

    // Gemini requires contents to start with a "user" turn; strip leading assistant greeting
    let mapped = rawMessages.slice(-10).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content || "").slice(0, 1200) }],
    }));
    const firstUserIdx = mapped.findIndex((m) => m.role === "user");
    const contents = firstUserIdx >= 0 ? mapped.slice(firstUserIdx) : [];

    if (contents.length === 0) {
      contents.push({ role: "user", parts: [{ text: latestUserMsg }] });
    }

    let lastErr = "";
    for (const model of GEMINI_MODELS) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: NIRAJ_KNOWLEDGE_BASE }] },
              contents,
              generationConfig: {
                temperature: 0.45,
                maxOutputTokens: 2048,
              },
            }),
            signal: AbortSignal.timeout(5000),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const text =
            data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
          if (text) {
            return NextResponse.json({
              reply: text,
              provider: `Gemini (${model})`,
            });
          }
          lastErr = `${model}: empty text`;
        } else {
          lastErr = `${model}: HTTP ${res.status} ${(await res.text()).slice(0, 120)}`;
        }
      } catch (err) {
        lastErr = `${model}: ${err instanceof Error ? err.message : String(err)}`;
      }
    }

    return NextResponse.json({
      reply: localFallbackReply(latestUserMsg),
      provider: "Local Smart Fallback",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
