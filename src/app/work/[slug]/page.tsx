import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_CASE_STUDIES, PROJECTS } from "@/data/niraj";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import CaseStudyGallery from "@/components/CaseStudyGallery";
import {
  SegmentedKpiBar,
  ScrubbableTrendChart,
} from "@/components/CaseStudyCharts";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const featured = FEATURED_CASE_STUDIES.find((c) => c.slug === slug);
  if (featured) {
    const title = `${featured.title} Case Study — ${featured.subtitle} | Niraj Kumar`;
    return {
      title,
      description: featured.problem,
      alternates: { canonical: `/work/${featured.slug}` },
      openGraph: {
        title,
        description: featured.problem,
        images: [{ url: featured.coverImage }],
      },
    };
  }
  const project = PROJECTS.find((p) => p.slug === slug);
  if (project) {
    const isAi = project.kind === "ai-app";
    const title = isAi
      ? `${project.title} — AI Product Design | Niraj Kumar`
      : `${project.title} Case Study — ${project.category} | Niraj Kumar`;
    const desc = `${isAi ? "Concept / In Development: " : "Archive Case Study: "}${project.summary}`;
    return {
      title,
      description: desc,
      alternates: { canonical: `/work/${project.slug}` },
      openGraph: {
        title,
        description: desc,
        images: [{ url: project.coverImage }],
      },
    };
  }
  return { title: "Case Study | Niraj Kumar — AI Product Designer" };
}

export function generateStaticParams() {
  const featured = FEATURED_CASE_STUDIES.map((c) => ({ slug: c.slug }));
  const archive = PROJECTS.filter(
    (p) => !FEATURED_CASE_STUDIES.some((c) => c.slug === p.slug)
  ).map((p) => ({ slug: p.slug }));
  return [...featured, ...archive];
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const featured = FEATURED_CASE_STUDIES.find((c) => c.slug === slug);
  if (featured) {
    const nextFeatured =
      FEATURED_CASE_STUDIES[
        (FEATURED_CASE_STUDIES.findIndex((c) => c.slug === slug) + 1) %
          FEATURED_CASE_STUDIES.length
      ];

    return (
      <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--fg)] flex flex-col relative">
        <SmoothScroll />
        <CommandPalette />
        <Navbar />

        <main className="w-full flex flex-col">
          {/* Header */}
          <section className="band">
            <div className="col">
              <span className="reg-dot tl" />
              <span className="reg-dot tr" />
              <span className="reg-dot bl" />
              <span className="reg-dot br" />

              <div className="px-5 sm:px-8 py-3.5 border-b border-[var(--line)] flex items-center justify-between gap-4">
                <Link
                  href="/#work"
                  className="font-mono text-[12px] text-[var(--muted)] hover:text-[var(--fg)] no-underline"
                >
                  ← Case Studies
                </Link>
                <span className="pill tabular-nums">
                  {featured.index} / 0{FEATURED_CASE_STUDIES.length}
                </span>
              </div>

              <div className="pad space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--soft)]">
                    <span
                      className="w-2 h-2 rounded-full inline-block"
                      style={{ backgroundColor: "var(--green)" }}
                    />
                    <span>{featured.category}</span>
                    <span>·</span>
                    <span>{featured.role}</span>
                  </div>

                  <h1 className="font-serif text-[40px] sm:text-[52px] font-normal leading-none tracking-[-0.01em] text-[var(--fg)] m-0">
                    {featured.title}
                  </h1>
                  <p className="text-[15px] leading-[1.6] text-[var(--muted)] max-w-[620px] m-0">
                    {featured.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {featured.prototypeUrl ? (
                    <a
                      href={featured.prototypeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-bp btn-bp-accent no-underline"
                    >
                      <span>View interactive prototype</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ) : featured.prototypePlaceholder ? (
                    <span className="btn-bp border-dashed font-mono text-[12px] text-[var(--muted)]">
                      View interactive prototype · {featured.prototypePlaceholder}
                    </span>
                  ) : null}

                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-bp btn-bp-accent no-underline"
                    >
                      <span>Visit Live Product</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}

                  {featured.interactiveHtmlUrl && (
                    <a
                      href={featured.interactiveHtmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-bp no-underline"
                    >
                      <span>Interactive Walkthrough</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}

                  {featured.tools.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Role / Team / Timeline / Tools strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 border border-[var(--line)] rounded-xl divide-x divide-y sm:divide-y-0 divide-[var(--line)] bg-[var(--card)]">
                  {[
                    { k: "Role", v: featured.role },
                    { k: "Team", v: "[ADD: team size]" },
                    { k: "Timeline", v: "[ADD: timeline]" },
                    { k: "Tools", v: featured.tools.slice(0, 2).join(", ") },
                  ].map((m) => (
                    <div key={m.k} className="p-3.5 space-y-1">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                        {m.k}
                      </div>
                      <div className="text-[12.5px] font-semibold text-[var(--fg)]">
                        {m.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="spacer" />

          {/* 01 Problem */}
          <section id="problem" className="band">
            <div className="col">
              <div className="sec-head border-b border-[var(--line)]">
                <h2>01 · Problem</h2>
              </div>
              <div className="pad">
                <p className="text-[15px] leading-[1.7] text-[var(--fg)] m-0">
                  {featured.problem}
                </p>
              </div>
            </div>
          </section>

          <div className="spacer" />

          {/* 02 Research */}
          <section id="research" className="band">
            <div className="col">
              <div className="sec-head border-b border-[var(--line)] flex-wrap gap-2">
                <h2>02 · Research</h2>
                {featured.research.placeholderNote && (
                  <span className="pill font-mono text-[10.5px]">
                    {featured.research.placeholderNote}
                  </span>
                )}
              </div>
              <div className="pad space-y-4">
                <p className="text-[14.5px] leading-[1.65] text-[var(--muted)] m-0">
                  {featured.research.method}
                </p>
                <ul className="space-y-2.5 list-none p-0 m-0">
                  {featured.research.findings.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[var(--fg)]">
                      <span className="mt-[8px] w-1.5 h-1.5 rounded-full bg-[var(--sel)] shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <div className="spacer" />

          {/* 03 Decision */}
          <section id="decision" className="band">
            <div className="col">
              <div className="sec-head border-b border-[var(--line)]">
                <h2>03 · Decision</h2>
              </div>
              <div className="pad space-y-4">
                <p className="text-[14.5px] leading-[1.65] text-[var(--muted)] m-0">
                  {featured.decision.summary}
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {featured.decision.tradeoffs.map((t) => (
                    <div key={t.title} className="bp-card p-4 space-y-1">
                      <div className="text-[13.5px] font-semibold text-[var(--fg)]">
                        {t.title}
                      </div>
                      <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                        {t.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="spacer" />

          {/* 04 Design (Wireframe -> Final UI side by side + key screens) */}
          <section id="design" className="band">
            <div className="col">
              <div className="sec-head border-b border-[var(--line)]">
                <h2>04 · Design</h2>
                <span className="font-mono text-[10.5px] text-[var(--soft)]">
                  WIREFRAME → FINAL UI
                </span>
              </div>
              <div className="pad space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                  <div className="bp-card p-4 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <span className="pill">WIREFRAME THINKING</span>
                      <h3 className="text-[15px] font-semibold text-[var(--fg)] m-0">
                        {featured.design.wireframeToFinal.wireframeTitle}
                      </h3>
                      <ul className="space-y-2 list-none p-0 m-0">
                        {featured.design.wireframeToFinal.wireframeNotes.map((n) => (
                          <li key={n} className="text-[12.5px] leading-[1.55] text-[var(--muted)] flex items-start gap-2">
                            <span className="mt-[7px] w-1 h-1 rounded-full bg-[var(--soft)] shrink-0" />
                            <span>{n}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bp-card overflow-hidden flex flex-col justify-between">
                    <div className="h-[220px] bg-[var(--canvas)] border-b border-[var(--line)] overflow-hidden">
                      <img
                        src={featured.design.wireframeToFinal.finalImage}
                        alt={featured.design.wireframeToFinal.finalTitle}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-3.5 space-y-1">
                      <div className="text-[13px] font-semibold text-[var(--fg)]">
                        {featured.design.wireframeToFinal.finalTitle}
                      </div>
                      <p className="text-[12px] leading-[1.5] text-[var(--muted)] m-0">
                        {featured.design.wireframeToFinal.finalCaption}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {featured.design.screens.map((scr) => (
                    <div key={scr.title} className="bp-card overflow-hidden flex flex-col">
                      <div className="h-[210px] bg-[var(--canvas)] border-b border-[var(--line)] overflow-hidden">
                        <img
                          src={scr.src}
                          alt={scr.alt}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="p-4 space-y-1">
                        <div className="text-[13.5px] font-semibold text-[var(--fg)]">
                          {scr.title}
                        </div>
                        <p className="text-[12.5px] leading-[1.55] text-[var(--muted)] m-0">
                          {scr.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="spacer" />

          {/* 05 Result */}
          <section id="result" className="band">
            <div className="col">
              <div className="sec-head border-b border-[var(--line)]">
                <h2>05 · Result</h2>
                <span className="pill pill-live">SHIPPED PROOF</span>
              </div>
              <div className="pad space-y-4">
                <p className="text-[14.5px] leading-[1.65] text-[var(--fg)] m-0">
                  {featured.result.summary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {featured.result.proofItems.map((item) => (
                    <div key={item} className="bp-card p-3.5 text-[13px] text-[var(--muted)] flex items-start gap-2">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[var(--green)] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex justify-between items-center border-t border-[var(--line)]">
                  <Link href="/#work" className="font-mono text-[12px] text-[var(--muted)] hover:text-[var(--fg)] no-underline">
                    ← All Case Studies
                  </Link>
                  <Link
                    href={`/work/${nextFeatured.slug}`}
                    className="font-mono text-[12px] text-[var(--fg)] hover:underline no-underline"
                  >
                    Next: {nextFeatured.title} →
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    );
  }

  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  const toc = [
    { id: "goal", num: "01", label: "Problem" },
    { id: "wireframe", num: "02", label: "Research & IA" },
    { id: "process", num: "03", label: "Decision" },
    { id: "prototype", num: "04", label: "Design" },
    { id: "result", num: "05", label: "Result" },
  ];

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--fg)] flex flex-col relative">
      <SmoothScroll />
      <CommandPalette />
      <Navbar />

      {/* Right-Rail Case Study Section TOC */}
      <aside
        aria-label="On this page"
        className="hidden xl:flex fixed top-1/2 -translate-y-1/2 z-30 flex-col gap-1.5"
        style={{ left: "calc(50% + 380px + 22px)" }}
      >
        <span className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--soft)] px-2 pb-1">
          On this page
        </span>
        {toc.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="px-2 py-1 rounded text-[11px] font-mono text-[var(--soft)] hover:text-[var(--fg)] no-underline transition-colors"
          >
            {item.num} {item.label}
          </a>
        ))}
      </aside>

      <main className="w-full flex flex-col">
        {/* Top Breadcrumb + Hero Band */}
        <section className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />

            {/* Breadcrumb bar */}
            <div className="px-5 sm:px-8 py-3.5 border-b border-[var(--line)] flex items-center justify-between gap-4">
              <Link
                href="/#work"
                className="font-mono text-[12px] text-[var(--muted)] hover:text-[var(--fg)] no-underline"
              >
                ← Projects
              </Link>
              <span className="pill tabular-nums">
                {project.index} / 0{PROJECTS.length}
              </span>
            </div>

            {/* Hero Intro */}
            <div className="pad space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--soft)]">
                  <span
                    className="w-2 h-2 rounded-full inline-block"
                    style={{ backgroundColor: "var(--green)" }}
                  />
                  <span>{project.category}</span>
                  <span>·</span>
                  <span>{project.kind === "ai-app" ? "CONCEPT / IN DEVELOPMENT" : "ARCHIVE CASE STUDY"}</span>
                  <span>·</span>
                  <span>{project.publishedDate}</span>
                </div>

                <h1 className="font-serif text-[42px] sm:text-[56px] font-normal leading-none tracking-[-0.01em] text-[var(--fg)] m-0">
                  {project.titleLines[0]} {project.titleLines[1]}
                </h1>

                <p className="text-[15px] leading-[1.65] text-[var(--muted)] max-w-[620px] m-0">
                  {project.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.interactiveUrl && (
                  <a
                    href={project.interactiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-bp btn-bp-accent no-underline"
                  >
                    <span>Open Interactive Case Study</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
                {project.behanceUrl && (
                  <a
                    href={project.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-bp no-underline"
                  >
                    <span>Full Deck on Behance (Archive)</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
                {project.tools.map((t) => (
                  <span key={t} className="tag self-center">
                    {t}
                  </span>
                ))}
              </div>

              {/* 4-Column Metadata Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border border-[var(--line)] rounded-xl divide-x divide-y sm:divide-y-0 divide-[var(--line)] bg-[var(--card)]">
                {[
                  { k: "Client", v: project.client },
                  { k: "Role", v: project.role },
                  { k: "Published", v: project.publishedDate },
                  { k: "Duration", v: project.duration },
                ].map((m) => (
                  <div key={m.k} className="p-3.5 space-y-1">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                      {m.k}
                    </div>
                    <div className="text-[13px] font-semibold text-[var(--fg)]">
                      {m.v}
                    </div>
                  </div>
                ))}
              </div>

              {/* Hero Artwork */}
              <div
                className="w-full rounded-xl overflow-hidden border border-[var(--line)]"
                style={{ backgroundColor: project.heroBg ?? "var(--card)" }}
              >
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 01 Goal */}
        <section id="goal" className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>01 · Problem</h2>
              <span className="pill">DISCOVERY</span>
            </div>
            <div className="pad">
              <p className="text-[15px] leading-[1.7] text-[var(--muted)] m-0">
                {project.goal}
              </p>
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 02 Wireframe & IA */}
        <section id="wireframe" className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>02 · Research &amp; Architecture</h2>
              <span className="pill">IA + FLOWS</span>
            </div>
            <div className="pad space-y-5">
              <p className="text-[14.5px] leading-[1.65] text-[var(--muted)] m-0">
                {project.wireframe}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.wireframeBlocks.map((wb) => (
                  <div key={wb.label} className="bp-card p-3.5 space-y-1.5">
                    <div className="font-mono text-[10.5px] font-semibold uppercase text-[var(--amber)]">
                      {wb.label}
                    </div>
                    <p className="text-[12.5px] leading-[1.55] text-[var(--fg)] m-0">
                      {wb.note}
                    </p>
                  </div>
                ))}
              </div>
              <CaseStudyGallery images={project.wireframeImages} columns={2} />
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 03 Process */}
        <section id="process" className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>03 · Decision &amp; Process</h2>
              <span className="pill">TRADE-OFFS</span>
            </div>
            <div className="pad space-y-5">
              <p className="text-[14.5px] leading-[1.65] text-[var(--muted)] m-0">
                {project.processIntro}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.processSteps.map((st) => (
                  <div key={st.number} className="bp-card p-4 space-y-1">
                    <span className="font-mono text-[10.5px] font-semibold text-[var(--green)]">
                      {st.number}
                    </span>
                    <div className="text-[14px] font-semibold text-[var(--fg)]">
                      {st.title}
                    </div>
                    <p className="text-[12.5px] leading-[1.55] text-[var(--muted)] m-0">
                      {st.detail}
                    </p>
                  </div>
                ))}
              </div>
              <CaseStudyGallery images={project.processImages} columns={2} />
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 04 Prototype */}
        <section id="prototype" className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>04 · Design &amp; Production UI</h2>
              <span className="pill">FULL SCREEN</span>
            </div>
            <div className="pad space-y-5">
              <p className="text-[14.5px] leading-[1.65] text-[var(--muted)] m-0">
                {project.prototype}
              </p>
              <CaseStudyGallery
                images={project.prototypeImages}
                columns={project.prototypeImages.length === 1 ? 1 : 2}
              />
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 05 Result */}
        <section id="result" className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>05 · Impact &amp; Metrics</h2>
              <span className="pill pill-live">OUTCOME</span>
            </div>
            <div className="pad space-y-5">
              <p className="text-[15px] leading-[1.65] text-[var(--fg)] m-0">
                {project.result}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {project.kpis.map((kpi) => (
                  <SegmentedKpiBar
                    key={kpi.label}
                    percent={kpi.percent}
                    value={kpi.value}
                    label={kpi.label}
                  />
                ))}
              </div>
              <ScrubbableTrendChart {...project.trend} />
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* Next Case Study Card */}
        <section className="band">
          <div className="col">
            <Link
              href={`/work/${nextProject.slug}`}
              className="pad flex items-center justify-between gap-4 hover:bg-[var(--hover)] transition-colors no-underline group"
            >
              <div className="space-y-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--soft)]">
                  Next case study ({nextProject.index} / 0{PROJECTS.length})
                </span>
                <h2 className="font-serif text-[32px] sm:text-[40px] font-normal text-[var(--fg)] group-hover:underline m-0">
                  {nextProject.title}
                </h2>
              </div>
              <span className="ibtn w-10 h-10 shrink-0">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
