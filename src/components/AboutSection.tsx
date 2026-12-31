import Link from "next/link";
import { MapPin, ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";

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
      "Owned UX discovery, multi-role IA, and responsive Figma handoffs across Hospital Management System (D.I Health), Hourly Rooms, and client websites.",
  },
  {
    role: "UI/UX Design Intern",
    company: "Acad Plaza · Bengaluru",
    dates: "Mar 2022 – Aug 2022",
    detail:
      "Designed 25+ responsive web and mobile screens, student onboarding flows, and interactive Figma prototypes in Agile sprints.",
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
          <h2>About</h2>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--soft)]">
            <MapPin size={11} />
            <span>Bengaluru · Remote / Hybrid / Relocation</span>
          </span>
        </div>

        <div className="pad space-y-6">
          {/* Concise, high-signal summary (no repeated stat stuffing) */}
          <div className="space-y-3 text-[14.5px] leading-[1.7] text-[var(--muted)] max-w-[660px]">
            <p className="m-0">
              I&apos;m{" "}
              <strong className="font-semibold text-[var(--fg)]">
                Niraj Kumar
              </strong>
              , an{" "}
              <strong className="font-semibold text-[var(--fg)]">
                AI Product Designer
              </strong>{" "}
              in Bengaluru crafting tablet, web, and mobile products across
              healthcare SaaS, hospitality, and consumer AI workflows.
            </p>
            <p className="m-0">
              I combine structured UX research and behavior analytics (GA4,
              Microsoft Clarity, Hotjar) with WCAG 2.1 AA design systems and
              hands-on prototyping across Figma AI, Cursor, React, Next.js, and
              Flutter.
            </p>
          </div>

          {/* Balanced 4-Column Proof Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border border-[var(--line)] rounded-xl divide-x divide-y sm:divide-y-0 divide-[var(--line)] bg-[var(--card)] overflow-hidden">
            {HIGHLIGHTS.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="p-3.5 flex flex-col justify-between gap-1.5 hover:bg-[var(--hover)] transition-colors no-underline group"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                    {item.label}
                  </span>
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
                  className="p-3.5 flex flex-col justify-between gap-1.5"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                    {item.label}
                  </span>
                  <span className="text-[13px] font-semibold text-[var(--fg)]">
                    {item.value}
                  </span>
                </div>
              )
            )}
          </div>

          {/* Work History */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[var(--soft)]">
              <Briefcase size={11} />
              <span>Experience</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXPERIENCE.map((exp) => (
                <div key={exp.company} className="bp-card p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[13.5px] font-semibold text-[var(--fg)]">
                        {exp.role}
                      </div>
                      <div className="font-mono text-[11px] text-[var(--soft)] mt-0.5">
                        {exp.company}
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--soft)] px-2 py-0.5 rounded bg-[var(--chip)] border border-[var(--line)] shrink-0 tabular-nums">
                      {exp.dates}
                    </span>
                  </div>
                  <p className="text-[12.5px] leading-[1.6] text-[var(--muted)] m-0">
                    {exp.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Compact Education Footer */}
          <div className="pt-3 border-t border-[var(--line)] flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[var(--muted)]">
            <GraduationCap size={13} className="text-[var(--soft)] shrink-0" />
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--soft)]">
              Education:
            </span>
            <span>
              <strong className="font-medium text-[var(--fg)]">MCA</strong>{" "}
              (Marwari College, Ranchi) ·{" "}
              <strong className="font-medium text-[var(--fg)]">BCA</strong>{" "}
              (Ranchi University)
            </span>
          </div>

          {/* Placeholder: [TESTIMONIAL_WITH_PERMISSION] — no unverified quotes displayed */}
        </div>
      </div>
    </section>
  );
}
