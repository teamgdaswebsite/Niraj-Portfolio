import Link from "next/link";
import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";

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
      "Led UX discovery, multi-role IA & Figma handoffs for D.I Health, Hourly Rooms & client sites.",
  },
  {
    role: "UI/UX Design Intern",
    company: "Acad Plaza · Bengaluru",
    dates: "Mar 2022 – Aug 2022",
    detail:
      "Designed 25+ responsive web/mobile screens & interactive Figma prototypes in Agile sprints.",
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

        <div className="sec-head border-b border-[var(--line)] flex-wrap gap-2">
          <h2>About</h2>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--soft)]">
            <GraduationCap size={12} className="shrink-0" />
            <span>MCA (Marwari College, Ranchi) · BCA (Ranchi University)</span>
          </span>
        </div>

        <div className="pad space-y-5">
          {/* 1. Proof Strip First */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border border-[var(--line)] rounded-xl divide-x divide-y sm:divide-y-0 divide-[var(--line)] bg-[var(--card)] overflow-hidden">
            {HIGHLIGHTS.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="p-3.5 flex flex-col justify-between gap-1 hover:bg-[var(--hover)] transition-colors no-underline group"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                    {item.label}
                  </div>{" "}
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[13px] font-semibold text-[var(--fg)]">
                      {item.value}
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="text-[var(--soft)] group-hover:text-[var(--fg)] shrink-0"
                    />
                  </div>
                </Link>
              ) : (
                <div
                  key={item.label}
                  className="p-3.5 flex flex-col justify-between gap-1"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                    {item.label}
                  </div>{" "}
                  <div className="text-[13px] font-semibold text-[var(--fg)]">
                    {item.value}
                  </div>
                </div>
              )
            )}
          </div>

          {/* 2. Short, Specific Bio */}
          <p className="text-[14px] leading-[1.65] text-[var(--muted)] max-w-[650px] m-0">
            <strong className="font-semibold text-[var(--fg)]">
              AI Product Designer
            </strong>{" "}
            in Bengaluru building accessible tablet, web, and mobile products
            across healthcare SaaS, travel, and AI workflows — pairing GA4 &amp;
            Clarity research, WCAG 2.1 AA design systems, and hands-on
            prototyping in Figma AI, Cursor, React, and Flutter.
          </p>

          {/* 3. Compact Experience Cards */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[var(--soft)]">
              <Briefcase size={11} />
              <span>Experience</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXPERIENCE.map((exp) => (
                <div key={exp.company} className="bp-card p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-[var(--fg)] truncate">
                      {exp.role}
                    </span>{" "}
                    <span className="font-mono text-[10px] text-[var(--soft)] px-1.5 py-0.5 rounded bg-[var(--chip)] border border-[var(--line)] shrink-0 tabular-nums">
                      {exp.dates}
                    </span>
                  </div>
                  <div className="font-mono text-[10.5px] text-[var(--soft)]">
                    {exp.company}
                  </div>
                  <p className="text-[12px] leading-[1.45] text-[var(--muted)] m-0 pt-0.5">
                    {exp.detail}
                  </p>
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
