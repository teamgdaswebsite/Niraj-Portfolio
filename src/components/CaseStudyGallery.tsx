"use client";

import { useState } from "react";
import { X, Maximize2 } from "lucide-react";
import type { CaseStudyVisual } from "@/data/niraj";
import { sfx } from "@/lib/sound";

export default function CaseStudyGallery({
  images,
  columns = 2,
}: {
  images: CaseStudyVisual[];
  columns?: 1 | 2;
}) {
  const [active, setActive] = useState<CaseStudyVisual | null>(null);

  if (!images.length) return null;
  const gridClass =
    images.length === 1 || columns === 1
      ? "grid-cols-1"
      : "grid-cols-1 sm:grid-cols-2";

  return (
    <>
      <div className={`grid ${gridClass} gap-4`}>
        {images.map((img) => (
          <figure key={img.src} className="group flex flex-col gap-2 m-0">
            <button
              type="button"
              onClick={() => {
                setActive(img);
                sfx.play("open");
              }}
              className="relative w-full rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--card)] cursor-pointer p-0 text-left"
            >
              <img
                src={img.src}
                alt={img.alt}
                width={1200}
                height={800}
                loading="lazy"
                className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute top-2.5 right-2.5 ibtn w-7 h-7 opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={12} />
              </span>
            </button>
            <figcaption className="font-mono text-[11px] leading-[1.45] text-[var(--soft)] px-0.5">
              {img.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => {
            setActive(null);
            sfx.play("close");
          }}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11.5px] text-[var(--muted)]">
                {active.caption}
              </span>
              <button
                type="button"
                onClick={() => {
                  setActive(null);
                  sfx.play("close");
                }}
                className="ibtn"
                aria-label="Close lightbox"
              >
                <X size={14} />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto rounded-xl border border-[var(--line)] bg-[var(--bg)]">
              <img
                src={active.src}
                alt={active.alt}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
