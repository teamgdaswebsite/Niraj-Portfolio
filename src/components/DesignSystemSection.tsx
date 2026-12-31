import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";

export default function DesignSystemSection() {
  return (
    <section id="design-system" className="band">
      <div className="col">
        <span className="reg-dot tl" />
        <span className="reg-dot tr" />
        <span className="reg-dot bl" />
        <span className="reg-dot br" />

        <div className="sec-head border-b border-[var(--line)] flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Layers size={15} className="text-[var(--soft)]" />
            <h2>Design System</h2>
          </div>
          <Link
            href="/design-system"
            className="btn-bp btn-bp-accent no-underline text-[12px]"
          >
            <span>Open Full System Proof</span>
            <ArrowUpRight size={12} />
          </Link>
        </div>

        <div className="pad space-y-4">
          <p className="text-[13.5px] leading-[1.65] text-[var(--muted)] m-0">
            Component architecture behind the{" "}
            <strong className="font-semibold text-[var(--fg)]">100+ component Figma Design System</strong>{" "}
            — built with Auto Layout, semantic Variables, interactive state variants, and clear developer handoff rules.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { title: "Tokens & Variables", detail: "Surface, Ink, Accent, Semantic Status" },
              { title: "Component Variants", detail: "Buttons, Inputs, Cards, Navigation" },
              { title: "State Coverage", detail: "Default, Hover, Focus, Disabled, Active" },
              { title: "Auto Layout Rules", detail: "4px / 8px grid · Dev Mode specs" },
            ].map((item) => (
              <div key={item.title} className="bp-card p-3 space-y-1">
                <div className="text-[12.5px] font-semibold text-[var(--fg)]">
                  {item.title}
                </div>
                <div className="font-mono text-[10.5px] text-[var(--soft)] leading-[1.45]">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
