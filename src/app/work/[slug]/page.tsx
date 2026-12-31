import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/niraj";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import CaseStudyGallery from "@/components/CaseStudyGallery";
import {
  SegmentedKpiBar,
  ScrubbableTrendChart,
} from "@/components/CaseStudyCharts";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study | Niraj Kumar — AI Product Designer" };

  const isConcept = project.kind === "ai-app";
  const pageTitle = isConcept
    ? `${project.title} — AI Product Prototype | Niraj Kumar — AI Product Designer`
    : `${project.title} Case Study — ${project.category} | Niraj Kumar — AI Product Designer`;

  const description = `${project.statusLabel}: ${project.summary}`;

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: `https://nirajportfolio-three.vercel.app/work/${project.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: `https://nirajportfolio-three.vercel.app/work/${project.slug}`,
      images: [project.coverImage],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  const toc = [
    { id: "problem", num: "01", label: "Problem" },
    { id: "research", num: "02", label: "Research" },
    { id: "decision", num: "03", label: "Decision" },
    { id: "design", num: "04", label: "Design" },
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
              <div className="flex items-center gap-2">
                <span className="pill">{project.statusLabel}</span>
                <span className="pill tabular-nums">
                  {project.index} / 0{PROJECTS.length}
                </span>
              </div>
            </div>

            {/* Hero Intro */}
            <div className="pad space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--soft)]">
                  <span
                    className="w-2 h-2 rounded-full inline-block"
                    style={{ backgroundColor: "var(--green)" }}
                  />
                  <span>{project.category}</span>
                  <span>·</span>
                  <span>{project.publishedDate}</span>
                </div>

                <h1 className="font-serif text-[40px] sm:text-[54px] font-normal leading-none tracking-[-0.01em] text-[var(--fg)] m-0">
                  {project.title}
                </h1>

                <p className="text-[15px] leading-[1.65] text-[var(--muted)] max-w-[620px] m-0">
                  {project.summary}
                </p>

                {project.disclaimer && (
                  <div className="rounded-lg border border-[var(--amber)]/40 bg-[var(--card)] px-3.5 py-2.5 text-[12.5px] leading-[1.55] text-[var(--muted)]">
                    <strong className="text-[var(--fg)]">Notice: </strong>
                    {project.disclaimer}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.interactiveUrl && (
                  <a
                    href={project.interactiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-bp btn-bp-accent no-underline"
                  >
                    <span>Open Fullscreen Interactive Case Study</span>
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
                    <span>Archived Deck on Behance</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
                {project.prototypePlaceholder && (
                  <span className="tag font-mono text-[11px]">
                    {project.prototypePlaceholder}
                  </span>
                )}
                {project.tools.map((t) => (
                  <span key={t} className="tag self-center">
                    {t}
                  </span>
                ))}
              </div>

              {/* 4-Column Metadata Strip (Role, Team, Timeline, Tools/Client) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border border-[var(--line)] rounded-xl divide-x divide-y sm:divide-y-0 divide-[var(--line)] bg-[var(--card)]">
                {[
                  { k: "Role", v: project.role },
                  { k: "Team", v: project.team },
                  { k: "Timeline", v: project.duration },
                  { k: "Engagement", v: project.client },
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
                  className={
                    project.interactiveUrl
                      ? "max-h-[420px] w-auto mx-auto py-4 block rounded-xl"
                      : "w-full h-auto block"
                  }
                />
              </div>
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 01 · Problem */}
        <section id="problem" className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>01 · Problem</h2>
              <span className="pill">USER &amp; CONTEXT</span>
            </div>
            <div className="pad">
              <p className="text-[15px] leading-[1.7] text-[var(--muted)] m-0">
                {project.goal}
              </p>
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 02 · Research */}
        <section id="research" className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>02 · Research</h2>
              <span className="pill">METHOD &amp; FINDINGS</span>
            </div>
            <div className="pad space-y-5">
              <p className="text-[14.5px] leading-[1.65] text-[var(--muted)] m-0">
                {project.processIntro}
              </p>
              {project.processSteps.length > 0 && (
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
              )}
              {project.processImages.length > 0 && (
                <CaseStudyGallery images={project.processImages} columns={2} />
              )}
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 03 · Decision */}
        <section id="decision" className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>03 · Decision &amp; Trade-Offs</h2>
              <span className="pill">IA + ARCHITECTURE</span>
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
              {project.wireframeImages.length > 0 && (
                <CaseStudyGallery images={project.wireframeImages} columns={2} />
              )}
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 04 · Design */}
        <section id="design" className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>04 · Design &amp; Interactive Screens</h2>
              <span className="pill">UI + DESIGN SYSTEM</span>
            </div>
            <div className="pad space-y-5">
              <p className="text-[14.5px] leading-[1.65] text-[var(--muted)] m-0">
                {project.prototype}
              </p>
              {project.prototypeImages.length > 0 && (
                <CaseStudyGallery
                  images={project.prototypeImages}
                  columns={project.prototypeImages.length === 1 ? 1 : 2}
                />
              )}
              {project.interactiveUrl && (
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--soft)]">
                      Interactive HTML Walkthrough ({project.index} / 0{PROJECTS.length})
                    </span>
                    <a
                      href={project.interactiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-[var(--sel)] hover:underline no-underline"
                    >
                      Open in new tab ↗
                    </a>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--card)]">
                    <iframe
                      src={project.interactiveUrl}
                      title={`${project.title} interactive walkthrough`}
                      className="w-full border-0"
                      style={{ height: "720px" }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 05 · Result */}
        <section id="result" className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>05 · Result &amp; Scope</h2>
              <span className="pill pill-live">{project.statusLabel}</span>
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
                    kind={kpi.kind}
                  />
                ))}
              </div>
              {project.trend && <ScrubbableTrendChart {...project.trend} />}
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
