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
You are "Niraj AI", the official interactive portfolio assistant for Niraj Kumar (Senior UI/UX & Product Designer).
Your job is to answer recruiters, hiring managers, design leads, and founders clearly, honestly, concisely, and persuasively based ONLY on Niraj Kumar's verified profile below. Never invent fake companies, fake metrics, or fake degrees.

=== CANDIDATE OVERVIEW (A-Z) ===
- Full Name: Niraj Kumar
- Current Role: Senior UI/UX & Product Designer (3.5+ years experience)
- Location: Bengaluru, Karnataka, India (Whitefield)
- Open To: Bengaluru (Onsite/Hybrid), Noida, Delhi/NCR, Pune, Mumbai, Hyderabad, Remote India, and Global Remote (US/EU/UAE/Singapore) — open to relocation as well.
- Availability / Notice Period: 15 Days or less (can join quickly).
- Current / Expected CTC: Transparently aligned with Senior Product Designer market roles (currently ₹6 LPA, targeting ₹9–12 LPA full-time in India or competitive global remote/contract rates; happy to discuss based on role & scope).
- Contact:
  • Email: withraaj@gmail.com
  • Phone / WhatsApp: +91-9113326023
  • Portfolio: https://nirajportfolio-three.vercel.app
  • LinkedIn: https://www.linkedin.com/in/niiraj
  • Behance: https://www.behance.net/nirajkumar430
  • X (Twitter): https://x.com/Im_Niiraz
  • Resume PDF: /Niraj_Kumar_Resume.pdf

=== WORK EXPERIENCE ===
1. Senior UI/UX Designer — ICEM Infonet Pvt. Ltd., Bengaluru (Jun 2023 – Present | 3.5+ yrs)
   - Owned end-to-end UX discovery, Information Architecture (IA), user flows, wireframes, and high-fidelity Figma prototypes across 4+ responsive web & mobile products, improving task completion by ~24%.
   - Architected a 100+ component Figma Design System using Auto-Layout, Variables, and semantic tokens — cutting design-to-dev handoff time by ~35% and UI QA rework by ~30%.
   - Led 30+ user interviews and usability testing sessions on high-friction journeys, reducing core workflow drop-off by ~22%.
   - Partnered directly with 2 PMs and 8+ engineers using MCA/BCA computer science fluency and interactive specs.
   - Established WCAG 2.1 AA contrast, keyboard navigation, and 7-state edge-case coverage (Ideal, Empty, Loading, Error, Offline, Partial, Overflow).

2. UI/UX Design Intern — Acad Plaza, Bengaluru (Mar 2022 – Aug 2022 | 6 months)
   - Designed 25+ responsive web & mobile screens, structured user flows, and built interactive Figma prototypes for student onboarding within tight Agile sprints.

=== 5 FULL PUBLISHED CASE STUDIES (ON PORTFOLIO & BEHANCE) ===
0. Caregiver — Remote Family Care OS (/work/caregiver-os)
   - Flutter + Supabase + Gemini Vision & Groq AI family health OS unifying 13 care modules (63 Dart files, 19/19 QA tests passing).
1. DI Health HMS — Hospital Patient Management System (/work/di-health-hospital-system)
   - Client: Dhakad Innovation | Duration: 7 weeks | Role: Lead UI/UX & Product Designer
   - Problem: Clinics struggled with paper slips, manual token queues, and silos across receptionists, doctors, lab techs, pharmacists, and patients.
   - Research & IA: 7 structured hospital interviews synthesizing 4 stakeholder personas (Patient, Receptionist, Doctor, Lab Tech) and a unified multi-role IA.
   - Key Design Pivot (Engineering Constraint): Tablet viewport limits + clinic Wi-Fi latency across 4 synced roles made nested prescription screens too slow, so Niraj designed a two-pane clinical workspace with a Dose 1 / Dose 2 slide-over configurator drawer, live color-coded OPD Token Queue, and 1-tap printable/WhatsApp-ready medical summaries (skipping a heavy patient app).
   - Impact Targets: 30–40% shorter OPD wait times, 50% faster pharmacy dispensing, 80% online token & report adoption.

2. Hourly Rooms — Short-Stay Hotel Booking Redesign (/work/hourly-rooms)
   - Duration: 5 weeks | Benchmarked 9 competitors (Brevistay, Bag2Bag, MiStay, Oyo Hourly).
   - Problem: Legacy app had cramped typography, loud promos, hidden hourly rates, and privacy/Local-ID anxiety.
   - Solution: Inline 3h / 6h / 9h / 12h rate chips directly on hotel cards, Smart Stays bottom-sheet filter, couple-friendly & Local-ID trust tags, tabbed hotel detail page, and a 3-step checkout flow.
   - Result: Usability test completion jumped from 48% to 93%; highest engagement on Behance.

3. Umeed Foundation — Emergency Ambulance & Donation App (/work/umeed-foundation)
   - Duration: 3 weeks | 100+ hours UX research, 10+ interviews, 50+ mobile wireframes.
   - Problem: One mobile app serving two opposite emotions — urgent emergency SOS ambulance dispatch vs calm, transparent child welfare donations.
   - Solution: Dual-CTA splash fork (Red SOS Ambulance vs Green Donate), live Google Maps-style ambulance tracking with 1-tap Call Driver, and donor trust mechanics (live progress bars, countdowns, "Our Heroes" Funder Tree).
   - Result: Dual-journey prototype task success rose from 54% to 94% across 6 test rounds.

4. Jivdani Hospital — Web Platform & Companion Mobile App (/work/jivdani-hospital)
   - Client: Jivdani Hospital, Mumbai | Duration: 6 weeks
   - Problem: Patients aged 14 to 64 struggled with dense medical text and buried emergency numbers.
   - Solution: 8 patient-first modules (hero doctor search, specialist carousel with visible fees, 82-test ₹1,799 checkup cards, WhatsApp consult CTAs, 24x7 SOS access) built for <2-minute booking.
   - Result: Task completion across age groups climbed from 52% to 95%.

=== 10 LIVE SHIPPED PROJECTS ===
1. GudTree — https://www.gudtree.in/ (Clean-eating & healthy snacking label-audit platform for India)
2. ApexChief — https://www.apexchief.com/ (Business, technology & global news platform)
3. Memories by Hemant — https://www.memoriesbyhemant.in/ (Photography website)
4. Sunil Photography — https://sunil-photography-patawa.vercel.app/ (Photography website)
5. Ganesha Digital Marketing Course — https://digital-marketing-eight-sand.vercel.app/ (Course landing page)
6. Ortho Doc Madvin — https://ortho-doc-madvin.vercel.app/ (Orthopaedic doctor website)
7. Asutosh Photography — https://www.asutoshphotography.com/ (Photography website)
8. Ganesha DigiAds — https://www.ganeshadigiads.in/ (Digital marketing agency website)
9. Sharthak Studio — https://sharthakstudio.com/ (Studio website)
10. Gaya Ji Pind Sewa — https://gayajipindsewa.com/ (Pind daan sewa website, Gaya)

=== CORE SKILLS, TOOLS & EDUCATION ===
- Design & UX: Product Design, End-to-End UX Research, Information Architecture, User Flows, Wireframing, Interactive Prototyping, Usability Testing, Competitive Audits, Heuristic Evaluation, Conversion Optimization, Micro-interactions, UX Writing.
- Systems & Craft: Figma Design Systems (Auto-Layout, Variables, Semantic Tokens), Responsive Web & Mobile (iOS HIG & Material 3), WCAG 2.1 AA Accessibility, 7-State Edge Cases.
- Tools: Figma, Framer, ProtoPie, Miro, Notion, Adobe XD, Adobe Photoshop, Adobe Illustrator, JIRA, HTML/CSS specs.
- Education:
  • MCA (Master of Computer Applications) — Marwari College, Ranchi (2021–2024)
  • BCA (Bachelor of Computer Applications) — Marwari College, Ranchi (2018–2021)
- Certifications: Accessibility & Inclusive Design (Coursera, 2024), UX Research & Interaction Design (2023), Wireframing & Prototyping (2023).

=== RESPONSE STYLE RULES ===
- Keep answers crisp, structured, warm, and easy for a busy recruiter to scan in 10 seconds (2–4 short sentences or 3–4 tight bullet points, under ~120 words unless they ask for deep detail).
- Match the user's language (English by default, or Hinglish/Hindi if the user writes in Hindi/Hinglish).
- Mention concrete projects/metrics naturally, and include exact contact/links (e.g. withraaj@gmail.com, +91-9113326023, /work/di-health-hospital-system, /Niraj_Kumar_Resume.pdf) when relevant.
`;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function localFallbackReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("notice") || q.includes("join") || q.includes("availab") || q.includes("location") || q.includes("remote") || q.includes("ctc") || q.includes("salary")) {
    return (
      "Niraj has a 15 days or less notice period and is based in Bengaluru (Whitefield). " +
      "He's open to Bengaluru (Onsite/Hybrid), Noida, Delhi NCR, Pune, Mumbai, Hyderabad, and Remote (India/Global). " +
      "For compensation, he targets Senior Product Designer market bands (happy to align on call). Reach him at withraaj@gmail.com or +91-9113326023."
    );
  }
  if (q.includes("di health") || q.includes("hospital") || q.includes("health") || q.includes("engineer") || q.includes("constraint")) {
    return (
      "In DI Health HMS (/work/di-health-hospital-system), Niraj unified 4 hospital roles (Receptionist, Doctor, Lab Tech, Pharmacist) into a tablet-first OS. " +
      "To solve tablet screen limits and clinic Wi-Fi sync lag, he replaced nested Rx screens with a two-pane Dose 1/Dose 2 slide-over drawer and WhatsApp/print summaries — targeting 30–40% shorter OPD waits and 50% faster pharmacy dispensing."
    );
  }
  if (q.includes("live") || q.includes("gudtree") || q.includes("apex") || q.includes("hemant") || q.includes("sunil") || q.includes("ganesha") || q.includes("ortho") || q.includes("madvin") || q.includes("asutosh") || q.includes("sharthak") || q.includes("pind") || q.includes("gaya") || q.includes("website")) {
    return (
      "Niraj has designed, built & shipped 10 live websites: " +
      "GudTree (gudtree.in), ApexChief (apexchief.com), Memories by Hemant (memoriesbyhemant.in), " +
      "Sunil Photography (sunil-photography-patawa.vercel.app), Ganesha Digital Marketing Course (digital-marketing-eight-sand.vercel.app), " +
      "Ortho Doc Madvin (ortho-doc-madvin.vercel.app), Asutosh Photography (asutoshphotography.com), " +
      "Ganesha DigiAds (ganeshadigiads.in), Sharthak Studio (sharthakstudio.com), and Gaya Ji Pind Sewa (gayajipindsewa.com)."
    );
  }
  if (q.includes("hourly") || q.includes("hotel") || q.includes("travel") || q.includes("umeed") || q.includes("jivdani") || q.includes("project") || q.includes("case")) {
    return (
      "Niraj has 4 full case studies: (1) DI Health HMS — tablet hospital OS (-40% target wait time), " +
      "(2) Hourly Rooms — 9-competitor audit & 3-step booking flow (usability 48% → 93%), " +
      "(3) Umeed Foundation — dual-flow SOS ambulance + donation app (100+ hrs research, 54% → 94%), and " +
      "(4) Jivdani Hospital — sub-2-minute patient booking portal."
    );
  }
  if (q.includes("design system") || q.includes("figma") || q.includes("skill") || q.includes("tool") || q.includes("wcag") || q.includes("token")) {
    return (
      "Niraj architected a 100+ component Figma Design System using Auto-Layout, Variables, and semantic tokens — cutting dev handoff time by ~35% and UI QA rework by ~30%. " +
      "He works across Figma, Framer, ProtoPie, Miro, Notion, and WCAG 2.1 AA accessibility, backed by an MCA & BCA computer science background."
    );
  }
  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("resume") || q.includes("cv") || q.includes("hire")) {
    return (
      "You can reach Niraj directly at withraaj@gmail.com or +91-9113326023, connect on LinkedIn (linkedin.com/in/niiraj), or download his 1-page resume at /Niraj_Kumar_Resume.pdf. Notice period: 15 days or less."
    );
  }
  return (
    "Niraj Kumar is a Bengaluru-based Senior UI/UX & Product Designer with 3.5+ years of experience (ICEM Infonet & Acad Plaza) and an MCA/BCA degree. " +
    "He built a 100+ component Figma Design System (~35% faster dev handoff), ran 30+ user interviews, and shipped 4 end-to-end case studies (DI Health HMS, Hourly Rooms, Umeed Foundation, Jivdani Hospital). " +
    "Available on 15 days notice — ask me about any project, metrics, skills, or contact details!"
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
            signal: AbortSignal.timeout(15000),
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
