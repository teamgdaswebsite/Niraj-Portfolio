"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Copy, Check, ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { NIRAJ, QUOTES } from "@/data/niraj";
import { sfx } from "@/lib/sound";

type DitherMode = "bayer" | "floyd" | "atkinson" | "noise";

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export default function Footer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [mode, setMode] = useState<DitherMode>("bayer");
  const [pixelSize, setPixelSize] = useState(2);
  const [contrast, setContrast] = useState(12);
  const [brightness, setBrightness] = useState(0);
  const [invert, setInvert] = useState(false);

  const [quoteIdx, setQuoteIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: NIRAJ.timeZone,
            hour12: false,
          }) + " IST"
        );
      } catch {
        setIstTime("");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const q = QUOTES[quoteIdx];

  // Load current quote author's portrait and render live dithering
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = q.image;
    img.onload = () => {
      if (!active) return;
      imgRef.current = img;
      drawDither();
    };
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quoteIdx]);

  const drawDither = () => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;

    const size = 180;
    const step = Math.max(1, pixelSize);
    const cols = Math.floor(size / step);
    const rows = Math.floor(size / step);

    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const off = document.createElement("canvas");
    off.width = cols;
    off.height = rows;
    const octx = off.getContext("2d");
    if (!octx) return;
    // Center-crop square ("cover") so portrait proportions never squash
    const sw = img.naturalWidth || img.width;
    const sh = img.naturalHeight || img.height;
    const side = Math.min(sw, sh);
    const sx = (sw - side) / 2;
    const sy = Math.max(0, (sh - side) * 0.25);
    octx.drawImage(img, sx, sy, side, side, 0, 0, cols, rows);

    const imgData = octx.getImageData(0, 0, cols, rows);
    const d = imgData.data;
    const gray = new Float32Array(cols * rows);
    const cFactor = (259 * (contrast + 255)) / (255 * (259 - contrast));

    for (let i = 0; i < cols * rows; i++) {
      const r = d[i * 4];
      const g = d[i * 4 + 1];
      const b = d[i * 4 + 2];
      let lum = 0.299 * r + 0.587 * g + 0.114 * b;
      lum = cFactor * (lum - 128) + 128 + brightness;
      if (invert) lum = 255 - lum;
      gray[i] = Math.max(0, Math.min(255, lum));
    }

    const out = new Uint8Array(cols * rows);
    if (mode === "bayer") {
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x;
          const thresh = (BAYER_4X4[y % 4][x % 4] / 16) * 255;
          out[idx] = gray[idx] > thresh ? 1 : 0;
        }
      }
    } else if (mode === "noise") {
      for (let i = 0; i < cols * rows; i++) {
        out[i] = gray[i] > Math.random() * 255 ? 1 : 0;
      }
    } else {
      // Floyd-Steinberg or Atkinson error diffusion
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const oldVal = gray[i];
          const newVal = oldVal >= 128 ? 255 : 0;
          out[i] = newVal === 255 ? 1 : 0;
          const err = oldVal - newVal;

          const push = (nx: number, ny: number, w: number) => {
            if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) {
              gray[ny * cols + nx] += err * w;
            }
          };

          if (mode === "floyd") {
            push(x + 1, y, 7 / 16);
            push(x - 1, y + 1, 3 / 16);
            push(x, y + 1, 5 / 16);
            push(x + 1, y + 1, 1 / 16);
          } else {
            const w = 1 / 8;
            push(x + 1, y, w);
            push(x + 2, y, w);
            push(x - 1, y + 1, w);
            push(x, y + 1, w);
            push(x + 1, y + 1, w);
            push(x, y + 2, w);
          }
        }
      }
    }

    const styles = getComputedStyle(document.documentElement);
    const fg = styles.getPropertyValue("--fg").trim() || "#f5f5f4";
    const bg = styles.getPropertyValue("--bg").trim() || "#0a0a0a";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = fg;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (out[y * cols + x]) {
          ctx.fillRect(x * step, y * step, step, step);
        }
      }
    }
  };

  useEffect(() => {
    drawDither();
    const obs = new MutationObserver(() => drawDither());
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, pixelSize, contrast, brightness, invert]);

  const copyEmail = () => {
    navigator.clipboard?.writeText(NIRAJ.email);
    setCopied(true);
    sfx.play("copy");
    setTimeout(() => setCopied(false), 1800);
  };

  const resetDither = () => {
    setMode("bayer");
    setPixelSize(2);
    setContrast(12);
    setBrightness(0);
    setInvert(false);
    sfx.play("tap");
  };

  return (
    <footer className="w-full">
      <div className="spacer" />

      {/* Interactive Dithered Quote Playground */}
      <section className="band">
        <div className="col">
          <span className="reg-dot tl" />
          <span className="reg-dot tr" />
          <span className="reg-dot bl" />
          <span className="reg-dot br" />

          <div className="pad grid grid-cols-1 md:grid-cols-[190px_1fr] gap-6 items-start">
            {/* Live Dithered Author Portrait */}
            <div className="space-y-2">
              <div className="w-[180px] h-[180px] rounded-xl border border-[var(--line)] overflow-hidden bg-[var(--card)]">
                <canvas
                  ref={canvasRef}
                  role="img"
                  aria-label={`Dithered portrait of ${q.author}`}
                  className="w-full h-full block"
                />
              </div>
              <div className="font-mono text-[10px] text-[var(--soft)] leading-relaxed">
                <a
                  href={q.creditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-dotted underline-offset-2 hover:text-[var(--fg)]"
                >
                  {q.credit}
                </a>{" "}
                · {q.license} · dithered
              </div>
            </div>

            {/* Quote Carousel + Live Dither Controls */}
            <div className="space-y-4 min-w-0">
              <div className="space-y-2">
                <blockquote
                  id="qt"
                  className="font-serif italic text-[23px] sm:text-[25px] leading-[1.35] text-[var(--fg)] m-0"
                >
                  &ldquo;{q.text}&rdquo;
                </blockquote>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="font-mono text-[11.5px] text-[var(--muted)]">
                    — {q.author}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setQuoteIdx((i) => (i - 1 + QUOTES.length) % QUOTES.length);
                        sfx.play("tap");
                      }}
                      aria-label="Previous quote"
                      className="ibtn w-7 h-7"
                    >
                      <ArrowLeft size={12} />
                    </button>
                    <span className="font-mono text-[11px] tabular-nums text-[var(--soft)] px-1">
                      0{quoteIdx + 1} / 0{QUOTES.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setQuoteIdx((i) => (i + 1) % QUOTES.length);
                        sfx.play("tap");
                      }}
                      aria-label="Next quote"
                      className="ibtn w-7 h-7"
                    >
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Dither Controls */}
              <div className="bp-card p-3 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {(["bayer", "floyd", "atkinson", "noise"] as DitherMode[]).map(
                      (m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => {
                            setMode(m);
                            sfx.play("tap");
                          }}
                          className={`px-2.5 py-1 rounded text-[11px] font-mono uppercase cursor-pointer ${
                            mode === m
                              ? "bg-[var(--fg)] text-[var(--bg)] font-semibold"
                              : "bg-[var(--chip)] text-[var(--muted)]"
                          }`}
                        >
                          {m}
                        </button>
                      )
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setInvert((v) => !v);
                        sfx.play("tap");
                      }}
                      className={`px-2 py-1 rounded text-[10.5px] font-mono border border-[var(--line)] cursor-pointer ${
                        invert
                          ? "bg-[var(--fg)] text-[var(--bg)]"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      Invert
                    </button>
                    <button
                      type="button"
                      onClick={resetDither}
                      title="Reset dither"
                      className="p-1 rounded border border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                    >
                      <RotateCcw size={12} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-[10.5px] font-mono text-[var(--soft)]">
                  <label className="flex flex-col gap-1">
                    <span>Pixel ({pixelSize}px)</span>
                    <input
                      type="range"
                      min={1}
                      max={8}
                      value={pixelSize}
                      onChange={(e) => setPixelSize(Number(e.target.value))}
                      className="accent-[var(--fg)]"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span>Contrast ({contrast})</span>
                    <input
                      type="range"
                      min={-100}
                      max={100}
                      value={contrast}
                      onChange={(e) => setContrast(Number(e.target.value))}
                      className="accent-[var(--fg)]"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span>Bright ({brightness})</span>
                    <input
                      type="range"
                      min={-100}
                      max={100}
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      className="accent-[var(--fg)]"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="spacer" />

      {/* Contact & 4-Column Social Strip */}
      <section id="contact" className="band band-bottom">
        <div className="col">
          <span className="reg-dot tl" />
          <span className="reg-dot tr" />
          <span className="reg-dot bl" />
          <span className="reg-dot br" />

          <div className="sec-head border-b border-[var(--line)] flex-wrap gap-3">
            <div className="space-y-0.5">
              <h2>Contact</h2>
              <div className="font-mono text-[11px] text-[var(--soft)]">
                Bengaluru | Open to relocation, remote/hybrid and contract roles · Immediate Joiner
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${NIRAJ.email}`}
                className="font-mono text-[12.5px] text-[var(--fg)] hover:underline no-underline"
              >
                {NIRAJ.email}
              </a>
              <span className="text-[var(--soft)]">·</span>
              <a
                href={`tel:${NIRAJ.phone}`}
                className="font-mono text-[12.5px] text-[var(--fg)] hover:underline no-underline"
              >
                {NIRAJ.phone}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                title="Copy email"
                aria-label="Copy email"
                className="ibtn w-7 h-7"
              >
                {copied ? (
                  <Check size={12} style={{ color: "var(--green)" }} />
                ) : (
                  <Copy size={12} />
                )}
              </button>
              <a
                href={NIRAJ.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sfx.play("open")}
                className="btn-bp btn-bp-accent no-underline text-[12px]"
              >
                <span>Download Resume</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-[var(--line)] border-b border-[var(--line)]">
            {[
              { label: "Portfolio", href: "/", icon: "↗", ext: false },
              { label: "LinkedIn", href: NIRAJ.linkedin, icon: "↗", ext: true },
              { label: "[ADD: GitHub link]", href: "#contact", icon: "·", ext: false },
              { label: "Behance", href: NIRAJ.behance, icon: "↗", ext: true },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.ext ? "_blank" : undefined}
                rel={item.ext ? "noopener noreferrer" : undefined}
                onClick={() => sfx.play("open")}
                className="px-5 py-5 flex items-center justify-between text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
              >
                <span>{item.label}</span>
                <ArrowUpRight size={14} className="text-[var(--soft)]" />
              </a>
            ))}
          </div>

          {/* Colophon */}
          <div className="px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-mono text-[var(--soft)]">
            <span>{NIRAJ.name} · AI Product Designer</span>
            <span>{NIRAJ.copyright}</span>
            <span>
              {NIRAJ.city} · {istTime}
            </span>
          </div>
        </div>
      </section>
    </footer>
  );
}
