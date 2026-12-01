import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, type CaseStudyVisual } from "@/data/niraj";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  SegmentedKpiBar,
  ScrubbableTrendChart,
} from "@/components/CaseStudyCharts";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

function VisualGallery({
  images,
  columns = 2,
}: {
  images: CaseStudyVisual[];
  columns?: 1 | 2;
}) {
  if (!images.length) return null;
  const gridClass =
    images.length === 1 || columns === 1
      ? "grid-cols-1"
      : "grid-cols-1 min-[810px]:grid-cols-2";

  return (
    <div className={`grid ${gridClass} gap-6`}>
      {images.map((img) => (
        <figure
          key={img.src}
          className="group flex flex-col gap-3 rounded-[22px] overflow-hidden"
        >
          <div className="w-full rounded-[22px] overflow-hidden border border-[#0E0E0E]/12 bg-[#F4F4F0]">
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-auto block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            />
          </div>
          <figcaption className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.4] text-[#6E6E6A] px-1">
            {img.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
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

  return (
    <div className="min-h-screen w-full bg-white text-[#0E0E0E] flex flex-col">
      <SmoothScroll />
      <Navbar />

      <main className="w-full flex flex-col items-center">
        {/* Case Study Hero */}
        <section className="w-full px-5 min-[810px]:px-6 min-[1200px]:px-10 pt-10 min-[1200px]:pt-16 pb-16 flex flex-col items-center">
          <div className="w-full max-w-[1280px] flex flex-col gap-10">
            {/* Top Back Link & Index + Behance Link */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/#work"
                className="link-accent text-[12px] font-medium uppercase tracking-[0.02em]"
              >
                ← All work
              </Link>
              <div className="flex items-center gap-3">
                <a
                  href={project.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0E0E0E] hover:bg-[#FF4D17] text-white px-3.5 py-1.5 text-[12px] font-medium uppercase tracking-[0.02em] transition-colors"
                >
                  <span>View on Behance</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <span className="rounded-full border border-[#0E0E0E] px-3 py-1 text-[12px] font-medium tabular-nums">
                  ({project.index}/04)
                </span>
              </div>
            </div>

            {/* Giant Uppercase Title + Summary */}
            <div className="flex flex-col gap-6">
              <h1 className="font-display text-[48px] min-[810px]:text-[76px] min-[1200px]:text-[106px] font-medium uppercase leading-[0.9] tracking-[-0.06em] text-[#0E0E0E]">
                {project.titleLines[0]}
                <br />
                {project.titleLines[1]}
              </h1>
              <p className="text-[18px] sm:text-[22px] leading-[1.4] tracking-[-0.02em] text-[#6E6E6A] max-w-[700px]">
                {project.summary}
              </p>
            </div>

            {/* 4-Column Metadata Grid + Tools Row */}
            <div className="flex flex-col gap-5 border-t border-[#0E0E0E] pt-5">
              <div className="grid grid-cols-2 min-[810px]:grid-cols-4 gap-6">
                {[
                  { k: "Client", v: project.client },
                  { k: "Role", v: project.role },
                  { k: "Published", v: project.publishedDate },
                  { k: "Duration", v: project.duration },
                ].map((m) => (
                  <div key={m.k} className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-medium uppercase tracking-[0.02em] text-[#6E6E6A]">
                      {m.k}
                    </span>
                    <span className="text-[15px] font-medium text-[#0E0E0E]">
                      {m.v}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[12px] font-medium uppercase tracking-[0.02em] text-[#6E6E6A] mr-2">
                  Tools:
                </span>
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full bg-[#EBEBE8] border border-[#0E0E0E]/12 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.02em] text-[#0E0E0E]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Full-Width Real Behance Hero Visual (Uncropped) */}
            <div
              className="w-full rounded-[22px] overflow-hidden border border-[#0E0E0E]/12"
              style={{ backgroundColor: project.heroBg ?? "#F4F4F0" }}
            >
              <img
                src={project.heroImage}
                alt={`${project.title} — Hero Case Study Showcase`}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </section>

        {/* 01 Goal */}
        <section className="w-full border-t border-[#0E0E0E]/14 px-5 min-[810px]:px-6 min-[1200px]:px-10 py-16 min-[1200px]:py-24 flex justify-center">
          <div className="w-full max-w-[1280px] grid grid-cols-1 min-[810px]:grid-cols-12 gap-8">
            <div className="min-[810px]:col-span-4 flex items-center gap-3 self-start">
              <span className="rounded-full border border-[#0E0E0E] px-3 py-1 text-[12px] font-medium tabular-nums">
                01
              </span>
              <h2 className="font-display text-[28px] sm:text-[36px] font-medium uppercase tracking-[-0.04em]">
                Goal
              </h2>
            </div>
            <div className="min-[810px]:col-span-8">
              <p className="text-[18px] sm:text-[22px] leading-[1.45] tracking-[-0.02em] text-[#0E0E0E]">
                {project.goal}
              </p>
            </div>
          </div>
        </section>

        {/* 02 Wireframe */}
        <section className="w-full border-t border-[#0E0E0E]/14 px-5 min-[810px]:px-6 min-[1200px]:px-10 py-16 min-[1200px]:py-24 flex justify-center">
          <div className="w-full max-w-[1280px] flex flex-col gap-10">
            <div className="grid grid-cols-1 min-[810px]:grid-cols-12 gap-8">
              <div className="min-[810px]:col-span-4 flex items-center gap-3 self-start">
                <span className="rounded-full border border-[#0E0E0E] px-3 py-1 text-[12px] font-medium tabular-nums">
                  02
                </span>
                <h2 className="font-display text-[28px] sm:text-[36px] font-medium uppercase tracking-[-0.04em]">
                  Wireframe
                </h2>
              </div>
              <div className="min-[810px]:col-span-8">
                <p className="text-[16px] sm:text-[18px] leading-[1.55] text-[#6E6E6A]">
                  {project.wireframe}
                </p>
              </div>
            </div>

            {/* Architecture Summary Cards */}
            <div className="grid grid-cols-1 min-[810px]:grid-cols-3 gap-6">
              {project.wireframeBlocks.map((wb) => (
                <div
                  key={wb.label}
                  className="rounded-[20px] bg-[#F4F4F0] border border-[#0E0E0E]/12 p-6 flex flex-col justify-between gap-8 min-h-[168px]"
                >
                  <span className="text-[12px] font-medium uppercase tracking-[0.02em] text-[#FF4D17]">
                    {wb.label}
                  </span>
                  <div className="space-y-2">
                    <div className="h-2 w-3/4 rounded-full bg-[#0E0E0E]/12" />
                    <div className="h-2 w-1/2 rounded-full bg-[#0E0E0E]/8" />
                    <p className="pt-2 text-[14px] text-[#0E0E0E] font-medium">
                      {wb.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Real Behance Wireframe & IA Slides */}
            <VisualGallery images={project.wireframeImages} columns={2} />
          </div>
        </section>

        {/* 03 Process (4-Card Grid + Real Personas / System Slides) */}
        <section className="w-full border-t border-[#0E0E0E]/14 px-5 min-[810px]:px-6 min-[1200px]:px-10 py-16 min-[1200px]:py-24 flex justify-center">
          <div className="w-full max-w-[1280px] flex flex-col gap-12">
            <div className="grid grid-cols-1 min-[810px]:grid-cols-12 gap-8">
              <div className="min-[810px]:col-span-4 flex items-center gap-3 self-start">
                <span className="rounded-full border border-[#0E0E0E] px-3 py-1 text-[12px] font-medium tabular-nums">
                  03
                </span>
                <h2 className="font-display text-[28px] sm:text-[36px] font-medium uppercase tracking-[-0.04em]">
                  Process
                </h2>
              </div>
              <div className="min-[810px]:col-span-8">
                <p className="text-[16px] sm:text-[18px] leading-[1.55] text-[#6E6E6A]">
                  {project.processIntro}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 min-[1200px]:grid-cols-4 gap-6">
              {project.processSteps.map((st) => (
                <div
                  key={st.number}
                  className="border-t border-[#0E0E0E] pt-5 flex flex-col gap-3"
                >
                  <span className="text-[12px] font-medium uppercase tracking-[0.02em] text-[#FF4D17] tabular-nums">
                    {st.number}
                  </span>
                  <h3 className="font-display text-[22px] font-medium uppercase tracking-[-0.03em] text-[#0E0E0E]">
                    {st.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.5] text-[#6E6E6A]">
                    {st.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Real Behance Research / Personas / Visual System Slides */}
            <VisualGallery images={project.processImages} columns={2} />
          </div>
        </section>

        {/* 04 Prototype (High-Fidelity Screens Gallery) */}
        <section className="w-full border-t border-[#0E0E0E]/14 px-5 min-[810px]:px-6 min-[1200px]:px-10 py-16 min-[1200px]:py-24 flex justify-center">
          <div className="w-full max-w-[1280px] flex flex-col gap-12">
            <div className="grid grid-cols-1 min-[810px]:grid-cols-12 gap-8">
              <div className="min-[810px]:col-span-4 flex items-center gap-3 self-start">
                <span className="rounded-full border border-[#0E0E0E] px-3 py-1 text-[12px] font-medium tabular-nums">
                  04
                </span>
                <h2 className="font-display text-[28px] sm:text-[36px] font-medium uppercase tracking-[-0.04em]">
                  Prototype
                </h2>
              </div>
              <div className="min-[810px]:col-span-8 flex flex-col items-start gap-6">
                <p className="text-[16px] sm:text-[18px] leading-[1.55] text-[#6E6E6A]">
                  {project.prototype}
                </p>
                <a
                  href={project.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0E0E0E] hover:bg-[#FF4D17] hover:border-[#FF4D17] hover:text-white px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.02em] transition-colors"
                >
                  <span>Inspect full case study deck on Behance</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            {/* Real Behance Final UI Screens Showcase */}
            <VisualGallery
              images={project.prototypeImages}
              columns={project.prototypeImages.length === 1 ? 1 : 2}
            />
          </div>
        </section>

        {/* 05 Result + Animated Segmented KPI Bars + Scrubbable Hairline Trend Chart */}
        <section className="w-full border-t border-[#0E0E0E]/14 px-5 min-[810px]:px-6 min-[1200px]:px-10 py-16 min-[1200px]:py-24 flex justify-center">
          <div className="w-full max-w-[1280px] flex flex-col gap-12">
            <div className="grid grid-cols-1 min-[810px]:grid-cols-12 gap-8">
              <div className="min-[810px]:col-span-4 flex items-center gap-3 self-start">
                <span className="rounded-full border border-[#0E0E0E] px-3 py-1 text-[12px] font-medium tabular-nums">
                  05
                </span>
                <h2 className="font-display text-[28px] sm:text-[36px] font-medium uppercase tracking-[-0.04em]">
                  Result
                </h2>
              </div>
              <div className="min-[810px]:col-span-8">
                <p className="text-[18px] sm:text-[22px] leading-[1.45] tracking-[-0.02em] text-[#0E0E0E]">
                  {project.result}
                </p>
              </div>
            </div>

            {/* 3 Animated Segmented KPI Bar Meters */}
            <div className="grid grid-cols-1 min-[810px]:grid-cols-3 gap-8">
              {project.kpis.map((kpi) => (
                <SegmentedKpiBar
                  key={kpi.label}
                  percent={kpi.percent}
                  value={kpi.value}
                  label={kpi.label}
                />
              ))}
            </div>

            {/* Interactive Crosshair Scrubbable Vertical Hairline Trend Chart */}
            <ScrubbableTrendChart {...project.trend} />
          </div>
        </section>

        {/* Next Project Banner */}
        <section className="w-full border-t border-[#0E0E0E]/14 px-5 min-[810px]:px-6 min-[1200px]:px-10 py-16 flex justify-center">
          <Link
            href={`/work/${nextProject.slug}`}
            className="group w-full max-w-[1280px] flex items-center justify-between gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-medium uppercase tracking-[0.02em] text-[#6E6E6A]">
                Next project
              </span>
              <h2 className="font-display text-[36px] min-[810px]:text-[56px] min-[1200px]:text-[72px] font-medium uppercase leading-[0.95] tracking-[-0.05em] text-[#0E0E0E] group-hover:text-[#FF4D17] transition-colors">
                {nextProject.title}
              </h2>
            </div>
            <div className="w-[56px] h-[56px] sm:w-[72px] sm:h-[72px] rounded-full bg-[#FF4D17] group-hover:bg-[#0E0E0E] group-hover:rotate-45 transition-all duration-300 flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                className="w-6 h-6"
                aria-hidden="true"
              >
                <path d="M6 18L18 6M8 6h10v10" />
              </svg>
            </div>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
