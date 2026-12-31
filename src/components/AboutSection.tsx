import { MapPin, Clock } from "lucide-react";

const HIGHLIGHTS = [
  { label: "Experience", value: "3.5+ Years" },
  { label: "Shipped", value: "10 Live · 5 Case Studies" },
  { label: "Background", value: "MCA & BCA · Figma" },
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

        <div className="sec-head border-b border-[var(--line)]">
          <h2>About</h2>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--soft)]">
            <MapPin size={11} />
            <span>Bengaluru</span>
            <span>·</span>
            <Clock size={11} />
            <span>Open to Full-Time &amp; Remote</span>
          </span>
        </div>

        <div className="pad space-y-6">
          <ul className="space-y-3 text-[14.5px] leading-[1.7] text-[var(--muted)] list-none p-0 m-0">
            <li className="flex items-start gap-3">
              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--soft)] shrink-0" />
              <span>
                I&apos;m <strong className="font-semibold text-[var(--fg)]">Niraj Kumar</strong>, a Senior UI/UX &amp; Product Designer with{" "}
                <strong className="font-semibold text-[var(--fg)]">3.5+ years</strong> of experience designing web, tablet, and mobile products across healthcare, travel, and digital businesses.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--soft)] shrink-0" />
              <span>
                I turn complex user problems into clean, easy-to-use flows — handling research, wireframes,{" "}
                <strong className="font-semibold text-[var(--fg)]">100+ component Figma design systems</strong>, and final production handoffs.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--soft)] shrink-0" />
              <span>
                With a Computer Science background (<strong className="font-semibold text-[var(--fg)]">MCA &amp; BCA</strong>), I work closely with developers and have designed and shipped{" "}
                <strong className="font-semibold text-[var(--fg)]">10 live websites</strong> and <strong className="font-semibold text-[var(--fg)]">5 detailed UX case studies</strong>.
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
        </div>
      </div>
    </section>
  );
}
