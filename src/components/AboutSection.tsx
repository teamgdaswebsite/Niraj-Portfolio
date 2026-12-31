import { MapPin, Clock, Briefcase, GraduationCap } from "lucide-react";
import Link from "next/link";
import { EXPERIENCE, EDUCATION, SKILLS } from "@/data/niraj";

const HIGHLIGHTS = [
  { label: "Role", value: "AI Product Designer" },
  { label: "Experience", value: "3.5+ Years" },
  { label: "Shipped", value: "10 Live · 100+ Components" },
  { label: "Availability", value: "Immediate Joiner" },
];

export default function AboutSection() {
  return (
    <section id="about" className="band">
      <div className="col">
        <span className="reg-dot tl" />
        <span className="reg-dot tr" />
        <span className="reg-dot bl" />
        <span className="reg-dot br" />

        <div className="sec-head border-b border-[var(--line)] flex-wrap">
          <h2>About</h2>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--soft)]">
            <MapPin size={11} />
            <span>Bengaluru, India | Open to remote / hybrid / relocation / contract</span>
            <span>·</span>
            <Clock size={11} />
            <span>Immediate Joiner</span>
          </span>
        </div>

        <div className="pad space-y-6">
          <ul className="space-y-3 text-[14.5px] leading-[1.7] text-[var(--muted)] list-none p-0 m-0">
            <li className="flex items-start gap-3">
              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--soft)] shrink-0" />
              <span>
                I&apos;m <strong className="font-semibold text-[var(--fg)]">Niraj Kumar</strong>, an{" "}
                <strong className="font-semibold text-[var(--fg)]">AI Product Designer</strong> with{" "}
                <strong className="font-semibold text-[var(--fg)]">3.5+ years</strong> of experience designing, vibe-coding, and shipping live web and mobile products.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--soft)] shrink-0" />
              <span>
                I turn complex product problems into clear flows — handling UX research, wireframes, interactive prototyping,{" "}
                <Link href="/design-system" className="font-semibold text-[var(--fg)] underline underline-offset-2">
                  Figma design systems with 100+ components
                </Link>
                , and developer handoff.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--soft)] shrink-0" />
              <span>
                Across <strong className="font-semibold text-[var(--fg)]">10 live products</strong> and{" "}
                <strong className="font-semibold text-[var(--fg)]">3 featured case studies</strong>, I partner closely with product and engineering teams to take ideas from discovery to shipped releases.
              </span>
            </li>
          </ul>

          {/* Clean 4-column At-a-Glance Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border border-[var(--line)] rounded-xl divide-x divide-y sm:divide-y-0 divide-[var(--line)] bg-[var(--card)]">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="px-3.5 py-2.5 space-y-0.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                  {item.label}
                </div>
                <div className="text-[12.5px] font-medium text-[var(--fg)]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {/* Work History (exact dates & companies) */}
          <div className="space-y-2.5 pt-2">
            <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-wider text-[var(--soft)]">
              <Briefcase size={11} />
              <span>Work History</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXPERIENCE.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="bp-card p-3.5 space-y-1"
                >
                  <div className="text-[13.5px] font-semibold text-[var(--fg)]">
                    {exp.role}
                  </div>
                  <div className="text-[12.5px] text-[var(--muted)]">
                    {exp.company}
                    {exp.location ? `, ${exp.location}` : ""}
                  </div>
                  <div className="font-mono text-[11px] text-[var(--soft)]">
                    {exp.period}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-wider text-[var(--soft)]">
              <GraduationCap size={11} />
              <span>Education</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="bp-card p-3.5 space-y-0.5">
                  <div className="text-[13px] font-semibold text-[var(--fg)]">
                    {edu.degree}
                  </div>
                  <div className="text-[12.5px] text-[var(--muted)]">
                    {edu.institution}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* [TESTIMONIAL_WITH_PERMISSION] placeholder kept in code — no invented testimonials rendered */}

          {/* Core Skills aligned to Product Designer JDs */}
          <div id="skills" className="space-y-2.5 pt-1">
            <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--soft)]">
              Core Skills
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SKILLS.map((skill) => (
                <span key={skill} className="tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
