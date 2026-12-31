import Link from "next/link";
import { MapPin, Clock, ArrowUpRight, Briefcase } from "lucide-react";

const HIGHLIGHTS = [
  { label: "Experience", value: "3.5+ Years" },
  { label: "Shipped", value: "4 UX · 3 AI · 9 Live" },
  { label: "Design System", value: "100+ Components", href: "/design-system" },
  { label: "Availability", value: "Immediate Joiner" },
];

const EXPERIENCE = [
  {
    role: "Senior UI/UX Designer",
    company: "ICEM Infonet · Bengaluru (Remote)",
    dates: "Jun 2023 – Sep 2026",
    detail:
      "Owned end-to-end UX discovery, IA, wireframing, 100+ component Figma Design System, and responsive tablet/web/mobile handoffs across Hospital Management System, Hourly Rooms, and 9 live client websites.",
  },
  {
    role: "UI/UX Design Intern",
    company: "Acad Plaza · Bengaluru",
    dates: "Mar 2022 – Aug 2022",
    detail:
      "Designed 25+ responsive web and mobile screens, student onboarding flows, and interactive Figma prototypes within Agile sprints.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="band">
      <div className="col">
        <span className="reg-dot tl" />
        <span className="reg-dot tr" />
        <span className="reg-dot bl" />
        <span className="reg-dot br" />

        <div className="sec-head border-b border-[var(--line)]">
          <h2>About &amp; Experience</h2>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--soft)]">
            <MapPin size={11} />
            <span>Bengaluru, India</span>
            <span>·</span>
            <Clock size={11} />
            <span>Immediate Joiner · Remote / Hybrid / Relocation</span>
          </span>
        </div>

        <div className="pad space-y-6">
          <ul className="space-y-3 text-[14.5px] leading-[1.7] text-[var(--muted)] list-none p-0 m-0">
            <li className="flex items-start gap-3">
              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--soft)] shrink-0" />
              <span>
                I&apos;m <strong className="font-semibold text-[var(--fg)]">Niraj Kumar</strong>, an{" "}
                <strong className="font-semibold text-[var(--fg)]">AI Product Designer</strong> with{" "}
                <strong className="font-semibold text-[var(--fg)]">3.5+ years</strong> of experience designing and shipping web, tablet, and mobile products across healthcare SaaS, hospitality, AI workflows, and consumer web.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--soft)] shrink-0" />
              <span>
                I turn complex user problems into clear, accessible flows — combining UX research,{" "}
                <strong className="font-semibold text-[var(--fg)]">GA4, Microsoft Clarity &amp; Hotjar</strong> behavior analytics, a{" "}
                <Link
                  href="/design-system"
                  className="font-semibold text-[var(--fg)] underline underline-offset-4 hover:opacity-80"
                >
                  100+ component Figma Design System
                </Link>
                , and WCAG 2.1 AA production handoffs.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--soft)] shrink-0" />
              <span>
                Backed by an <strong className="font-semibold text-[var(--fg)]">MCA (Marwari College, Ranchi) &amp; BCA (Ranchi University)</strong> foundation and AI-native prototyping (<strong className="font-semibold text-[var(--fg)]">Figma AI, Cursor, Claude Code, React, Next.js, Tailwind CSS &amp; Flutter</strong>), I have shipped{" "}
                <strong className="font-semibold text-[var(--fg)]">9 live websites</strong>,{" "}
                <strong className="font-semibold text-[var(--fg)]">4 UX case studies</strong>, and{" "}
                <strong className="font-semibold text-[var(--fg)]">3 AI product prototypes</strong>.
              </span>
            </li>
          </ul>

          {/* Clean 4-column At-a-Glance Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border border-[var(--line)] rounded-xl divide-x divide-y sm:divide-y-0 divide-[var(--line)] bg-[var(--card)]">
            {HIGHLIGHTS.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-3.5 py-2.5 space-y-0.5 hover:bg-[var(--hover)] transition-colors no-underline group"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)] flex items-center justify-between">
                    <span>{item.label}</span>
                    <ArrowUpRight size={11} className="text-[var(--soft)] group-hover:text-[var(--fg)]" />
                  </div>
                  <div className="text-[12.5px] font-medium text-[var(--fg)]">
                    {item.value}
                  </div>
                </Link>
              ) : (
                <div key={item.label} className="px-3.5 py-2.5 space-y-0.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                    {item.label}
                  </div>
                  <div className="text-[12.5px] font-medium text-[var(--fg)]">
                    {item.value}
                  </div>
                </div>
              )
            )}
          </div>

          {/* Verified Employer History */}
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[var(--soft)]">
              <Briefcase size={11} />
              <span>Work History</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXPERIENCE.map((exp) => (
                <div key={exp.company} className="bp-card p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-[var(--fg)]">{exp.role}</span>
                    <span className="font-mono text-[10.5px] text-[var(--soft)] shrink-0">{exp.dates}</span>
                  </div>
                  <div className="font-mono text-[11px] text-[var(--muted)]">{exp.company}</div>
                  <p className="text-[12px] leading-[1.55] text-[var(--muted)] m-0">{exp.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Placeholder: [TESTIMONIAL_WITH_PERMISSION] — no unverified quotes displayed */}
        </div>
      </div>
    </section>
  );
}
