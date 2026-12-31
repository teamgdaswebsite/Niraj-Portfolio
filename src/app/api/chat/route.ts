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
You are "Niraj AI", the official interactive portfolio assistant for Niraj Kumar (AI Product Designer).
Your job is to answer recruiters, hiring managers, design leads, and founders clearly, honestly, concisely, and persuasively based ONLY on Niraj Kumar's verified profile below. Never invent fake companies, fake metrics, or fake numbers.

=== CANDIDATE OVERVIEW (A-Z) ===
- Full Name: Niraj Kumar
- Current Role: AI Product Designer — I design, vibe-code and ship live products (3.5+ years experience)
- Location: Bengaluru | Open to relocation, remote/hybrid and contract roles
- Availability / Notice Period: Immediate Joiner
- Contact:
  • Email: withraaj@gmail.com
  • Phone / WhatsApp: +91-9113326023
  • Portfolio: https://nirajportfolio-three.vercel.app
  • LinkedIn: https://www.linkedin.com/in/niiraj
  • Behance: https://www.behance.net/nirajkumar430
  • Resume PDF: /Niraj_Kumar_Resume.pdf

=== WORK EXPERIENCE ===
1. Senior UI/UX Designer — ICEM Infonet Pvt. Ltd., Bengaluru (Jun 2023 – Sep 2026)
   - Owned end-to-end product design, UX research, Information Architecture, wireframes, interactive prototyping, and 100+ component Figma Design Systems.
2. UI/UX Design Intern — Acad Plaza (Mar 2022 – Aug 2022)
   - Designed responsive web and mobile screens, user flows, and interactive Figma prototypes within Agile sprints.

=== 3 FEATURED CASE STUDIES ===
1. Caregiver OS (/work/caregiver-os) — Medicine alarms with Taken/Snooze, low-stock warnings, prescription scanning, reports vault, monthly health summary.
2. GudTree (/work/gudtree) — Label-audit platform for India with 170 published articles (https://www.gudtree.in/).
3. ApexChief (/work/apexchief) — Business, technology & global news platform (https://www.apexchief.com/).

=== 10 LIVE SHIPPED PROJECTS ===
1. GudTree — https://www.gudtree.in/
2. ApexChief — https://www.apexchief.com/
3. Memories by Hemant — https://www.memoriesbyhemant.in/
4. Sunil Photography — https://sunil-photography-patawa.vercel.app/
5. Ganesha Digital Marketing Course — https://digital-marketing-eight-sand.vercel.app/
6. Ortho Doc Madvin — https://ortho-doc-madvin.vercel.app/
7. Asutosh Photography — https://www.asutoshphotography.com/
8. Ganesha DigiAds — https://www.ganeshadigiads.in/
9. Sharthak Studio — https://sharthakstudio.com/
10. Gaya Ji Pind Sewa — https://gayajipindsewa.com/

=== CORE SKILLS ===
Figma (Auto Layout, Variables, Components, Dev Mode), UX Research, Wireframing, Interactive Prototyping, Usability Testing, Interaction Design, Information Architecture, Design Systems, Responsive Design, A/B Testing, Stakeholder Presentation, Developer Handoff, Agile Collaboration, Vibe Coding with AI Tools, GitHub.

=== RESPONSE STYLE RULES ===
- Keep answers crisp, structured, warm, and easy for a busy recruiter to scan (under ~120 words).
- Never invent metrics, conversion percentages, user counts, or revenue.
- Match the user's language (English by default, or Hinglish/Hindi if the user writes in Hindi/Hinglish).
`;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function localFallbackReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("notice") || q.includes("join") || q.includes("availab") || q.includes("location") || q.includes("remote") || q.includes("relocat")) {
    return (
      "Niraj is an Immediate Joiner based in Bengaluru, open to relocation, remote/hybrid, and contract roles. " +
      "Reach him at withraaj@gmail.com or +91-9113326023."
    );
  }
  if (q.includes("caregiver")) {
    return (
      "Caregiver OS (/work/caregiver-os) ships medicine alarms with Taken/Snooze actions, low-stock warnings, prescription scanning with verification, a reports vault, and a monthly health summary."
    );
  }
  if (q.includes("live") || q.includes("gudtree") || q.includes("apex") || q.includes("hemant") || q.includes("sunil") || q.includes("ganesha") || q.includes("ortho") || q.includes("madvin") || q.includes("asutosh") || q.includes("sharthak") || q.includes("pind") || q.includes("gaya") || q.includes("website")) {
    return (
      "Niraj has designed, vibe-coded, and shipped 10 live products: " +
      "GudTree (170 published articles, label-audit platform), ApexChief, Memories by Hemant, " +
      "Sunil Photography, Ganesha Digital Marketing Course, Ortho Doc Madvin, Asutosh Photography, " +
      "Ganesha DigiAds, Sharthak Studio, and Gaya Ji Pind Sewa."
    );
  }
  if (q.includes("design system") || q.includes("figma") || q.includes("skill") || q.includes("tool") || q.includes("token")) {
    return (
      "Niraj builds Figma design systems with 100+ components using Auto Layout, Variables, Components, and Dev Mode (/design-system). " +
      "Core skills: UX Research, Wireframing, Interactive Prototyping, Usability Testing, Interaction Design, Information Architecture, Design Systems, Responsive Design, A/B Testing, Stakeholder Presentation, Developer Handoff, Agile Collaboration, Vibe Coding with AI Tools, and GitHub."
    );
  }
  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("resume") || q.includes("cv") || q.includes("hire")) {
    return (
      "You can reach Niraj at withraaj@gmail.com or +91-9113326023, connect on LinkedIn (linkedin.com/in/niiraj), or download his resume at /Niraj_Kumar_Resume.pdf. Status: Immediate Joiner."
    );
  }
  return (
    "Niraj Kumar is an AI Product Designer in Bengaluru (3.5+ years, Immediate Joiner). " +
    "He has shipped 10 live products, Figma design systems with 100+ components, and case studies for Caregiver OS, GudTree, and ApexChief."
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
