"use client";

import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Send,
  RotateCcw,
  X,
  MapPin,
  Clock,
  FileText,
} from "lucide-react";
import { NIRAJ } from "@/data/niraj";
import { sfx } from "@/lib/sound";

interface ChatMsg {
  role: "user" | "assistant";
  content: string;
}

const QUICK_PROMPTS = [
  { label: "Experience", q: "Summarize Niraj's 3.5+ years UI/UX experience." },
  { label: "AI Apps", q: "Tell me about Niraj's Caregiver, BodyTrack & Litto AI apps." },
  { label: "Notice & Contact", q: "What is Niraj's notice period, location & contact info?" },
];

function GeminiSparkIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C12.7 7.1 16.9 11.3 22 12C16.9 12.7 12.7 16.9 12 22C11.3 16.9 7.1 12.7 2 12C7.1 11.3 11.3 7.1 12 2Z" />
    </svg>
  );
}

function renderInlineLinks(text: string, keyPrefix: string) {
  const linkTokens = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return linkTokens.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+\))$/);
    if (linkMatch) {
      const rawLabel = linkMatch[1];
      const href = linkMatch[2].slice(0, -1);
      const cleanLabel = rawLabel.replace(/^\*\*|\*\*$/g, "");
      const ext = href.startsWith("http");
      return (
        <a
          key={`${keyPrefix}-l-${idx}`}
          href={href}
          target={ext ? "_blank" : undefined}
          rel={ext ? "noopener noreferrer" : undefined}
          className="underline underline-offset-2 font-medium"
          style={{ color: "var(--sel)" }}
        >
          {cleanLabel}
        </a>
      );
    }
    return <span key={`${keyPrefix}-t-${idx}`}>{part}</span>;
  });
}

function renderFormattedChatText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, lIdx) => {
    const cleanLine = line.replace(/^\s*[\*\-]\s+/, "• ");
    const tokens = cleanLine.split(/(\*\*.*?\*\*|\[[^\]]+\]\([^)]+\))/g);
    return (
      <span key={lIdx} className="block">
        {tokens.map((tok, tIdx) => {
          if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
            return (
              <strong key={tIdx} className="font-semibold text-[var(--fg)]">
                {renderInlineLinks(tok.slice(2, -2), `${lIdx}-${tIdx}`)}
              </strong>
            );
          }
          if (/^\[[^\]]+\]\([^)]+\)$/.test(tok)) {
            return <span key={tIdx}>{renderInlineLinks(tok, `${lIdx}-${tIdx}`)}</span>;
          }
          return <span key={tIdx}>{tok}</span>;
        })}
      </span>
    );
  });
}

function LiveIstClock() {
  const [timeStr, setTimeStr] = useState("");
  useEffect(() => {
    const update = () => {
      try {
        setTimeStr(
          new Date()
            .toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              timeZone: NIRAJ.timeZone,
              hour12: true,
            })
            .toUpperCase() + " IST"
        );
      } catch {
        setTimeStr("");
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{timeStr || "01:30:00 PM IST"}</span>;
}

export default function HeroSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [headlineText, setHeadlineText] = useState<string>(NIRAJ.eyebrow);
  const [editingHeadline, setEditingHeadline] = useState(false);

  // Simplified compact AI chat inside the exact 300px canvas frame
  const [aiOpen, setAiOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      content: "Hi! Ask me anything about Niraj’s UX case studies, AI apps, or availability.",
    },
  ]);

  const [roleIdx, setRoleIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      setRoleIdx((i) => (i + 1) % NIRAJ.roles.length);
    }, 2600);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAiOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (aiOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [aiOpen]);

  const askNirajAI = async (presetText?: string) => {
    const q = (presetText ?? input).trim();
    if (!q || loading) return;

    const nextHistory: ChatMsg[] = [...messages, { role: "user", content: q }];
    setMessages(nextHistory);
    if (!presetText) setInput("");
    setLoading(true);
    sfx.play("sparkle");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "Niraj is a Senior UI/UX & Product Designer (3.5+ yrs, Bengaluru, 15-day notice). Email: withraaj@gmail.com.",
        },
      ]);
      sfx.play("place");
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Niraj Kumar is an AI Product Designer in Bengaluru (3.5+ yrs, Immediate Joiner). Email: withraaj@gmail.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        role: "assistant",
        content: "Hi! Ask me anything about Niraj’s UX case studies, AI apps, or availability.",
      },
    ]);
    sfx.play("tap");
  };

  return (
    <section id="banner" className="band">
      <div className="col">
        <span className="reg-dot tl" />
        <span className="reg-dot tr" />
        <span className="reg-dot bl" />
        <span className="reg-dot br" />

        {/* Fixed 300px Dot-Grid Frame (never blows up tall when AI opens) */}
        <div className="relative w-full h-[300px] hero-dots border-b border-[var(--line)] overflow-hidden flex flex-col">
          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between px-4 pt-3 pb-2 text-[11px] font-mono select-none shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--soft)]">#</span>
              <span className="text-[var(--muted)]">Frame 1</span>
              <span className="text-[var(--soft)]">· portfolio / home</span>
            </div>

            {aiOpen && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Clear chat"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer text-[10.5px]"
                >
                  <RotateCcw size={10} />
                  <span>Clear</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAiOpen(false);
                    sfx.play("close");
                  }}
                  title="Back to Canvas"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer text-[10.5px]"
                >
                  <X size={11} />
                  <span>Close</span>
                </button>
              </div>
            )}
          </div>

          {!aiOpen ? (
            <>
              {/* Centered Figma Selection Frame ("Design, craft, ship.") */}
              <div className="flex-1 flex items-center justify-center px-4 pb-8">
                <div
                  data-hero-headline
                  onDoubleClick={() => setEditingHeadline(true)}
                  title="Double-click to edit text"
                  className="relative px-4 py-2 border-[1.5px] cursor-text"
                  style={{ borderColor: "var(--sel)" }}
                >
                  <span className="absolute -top-1 -left-1 w-2 h-2 bg-white border-[1.5px]" style={{ borderColor: "var(--sel)" }} />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-white border-[1.5px]" style={{ borderColor: "var(--sel)" }} />
                  <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border-[1.5px]" style={{ borderColor: "var(--sel)" }} />
                  <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border-[1.5px]" style={{ borderColor: "var(--sel)" }} />

                  {editingHeadline ? (
                    <input
                      autoFocus
                      value={headlineText}
                      onChange={(e) => setHeadlineText(e.target.value)}
                      onBlur={() => setEditingHeadline(false)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === "Escape") {
                          setEditingHeadline(false);
                        }
                      }}
                      className="font-serif text-[36px] sm:text-[46px] font-normal leading-[1.1] text-[var(--fg)] bg-transparent outline-none text-center w-[300px] sm:w-[420px]"
                    />
                  ) : (
                    <div className="font-serif text-[36px] sm:text-[46px] font-normal leading-[1.1] text-[var(--fg)] select-none whitespace-nowrap">
                      {headlineText}
                    </div>
                  )}

                  <span
                    className="absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-[2px] text-[10px] font-mono text-white rounded-[4px] whitespace-nowrap shadow-sm"
                    style={{ backgroundColor: "var(--sel)" }}
                  >
                    Text · Instrument Serif 46
                  </span>
                </div>
              </div>

              {/* Clean Single Bottom-Right "Ask Niraj AI" Trigger (Left icons removed) */}
              <div className="absolute right-4 bottom-4 z-20">
                <button
                  type="button"
                  onClick={() => {
                    setAiOpen(true);
                    sfx.play("open");
                  }}
                  className="px-3.5 py-2 rounded-full border border-[var(--line)] bg-[var(--card)]/95 backdrop-blur-md shadow-md text-[12px] font-medium text-[var(--fg)] hover:border-[var(--sel)] inline-flex items-center gap-2 cursor-pointer transition-all"
                >
                  <GeminiSparkIcon className="w-3.5 h-3.5 text-[var(--sel)]" />
                  <span>Ask Niraj AI</span>
                </button>
              </div>
            </>
          ) : (
            /* Simplified, Compact AI Chat (Fits cleanly inside 300px frame) */
            <div className="flex-1 min-h-0 px-4 pb-3 flex flex-col">
              <div className="flex-1 min-h-0 rounded-xl border border-[var(--line)] bg-[var(--card)] shadow-sm flex flex-col overflow-hidden">
                {/* Scrollable compact messages */}
                <div
                  ref={scrollRef}
                  className="flex-1 min-h-0 overflow-y-auto px-3.5 py-2.5 space-y-2 text-[12.5px] leading-[1.5]"
                >
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-xl px-3 py-1.5 whitespace-pre-wrap ${
                          m.role === "user"
                            ? "bg-[var(--fg)] text-[var(--bg)] font-medium"
                            : "bg-[var(--chip)] border border-[var(--line)] text-[var(--fg)]"
                        }`}
                      >
                        {m.role === "assistant" ? (
                          <div className="space-y-0.5">{renderFormattedChatText(m.content)}</div>
                        ) : (
                          <span>{m.content}</span>
                        )}
                      </div>
                    </div>
                  ))}

                  {loading && (
                    <div className="flex justify-start">
                      <div className="rounded-xl px-3 py-1.5 bg-[var(--chip)] border border-[var(--line)] text-[11.5px] font-mono text-[var(--muted)] flex items-center gap-1.5">
                        <Sparkles size={11} className="animate-spin text-[var(--sel)]" />
                        <span>Thinking...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick 3-chip bar + clean single-line input */}
                <div className="px-3 py-1.5 border-t border-[var(--line)] bg-[var(--bg)]/60 flex items-center gap-1.5 overflow-x-auto shrink-0">
                  {QUICK_PROMPTS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      disabled={loading}
                      onClick={() => askNirajAI(item.q)}
                      className="px-2.5 py-0.5 rounded-full border border-[var(--line)] bg-[var(--card)] text-[11px] font-mono text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--fg)] whitespace-nowrap cursor-pointer transition-colors disabled:opacity-50"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    askNirajAI();
                  }}
                  className="flex items-center gap-2 px-3 py-2 border-t border-[var(--line)] bg-[var(--card)] shrink-0"
                >
                  <GeminiSparkIcon className="w-3.5 h-3.5 text-[var(--sel)] shrink-0" />
                  <input
                    ref={inputRef}
                    id="niraj-ai-input"
                    name="niraj-ai-input"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Niraj’s projects, skills, or availability..."
                    className="flex-1 min-w-0 bg-transparent text-[12.5px] text-[var(--fg)] placeholder:text-[var(--soft)] outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    aria-label="Send message"
                    className="w-7 h-7 rounded-lg bg-[var(--fg)] text-[var(--bg)] inline-flex items-center justify-center cursor-pointer disabled:opacity-35 transition-opacity shrink-0"
                  >
                    <Send size={12} />
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Hero Profile Identity Block — with Right-Corner Resume, LinkedIn, GitHub [ADD] & Behance */}
        <div className="pad flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-start gap-4">
            <img
              src={NIRAJ.avatar}
              alt={NIRAJ.name}
              className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-[12px] object-cover border border-[var(--line)] shrink-0"
            />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif text-[34px] sm:text-[40px] font-normal leading-none tracking-[-0.01em] text-[var(--fg)] m-0">
                  {NIRAJ.name}
                </h1>
                <span className="pill pill-live">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
                  Immediate Joiner
                </span>
              </div>
              <p className="text-[13.5px] leading-[1.55] text-[var(--fg)] font-medium max-w-[520px] m-0">
                AI Product Designer — I design, vibe-code and ship live products. 3.5+ years, 10 live products, Figma design systems with 100+ components.
              </p>
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[var(--soft)]">
                <MapPin size={11} className="opacity-70 shrink-0" />
                <span>Bengaluru | Open to relocation, remote/hybrid and contract roles</span>
                <span>·</span>
                <Clock size={11} className="opacity-70 shrink-0" />
                <LiveIstClock />
              </div>
            </div>
          </div>

          {/* Right Corner: Resume, LinkedIn, GitHub [ADD], Behance (last) */}
          <div className="flex items-center gap-2 self-start shrink-0">
            <a
              href={NIRAJ.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Resume"
              title="Download Resume"
              onClick={() => sfx.play("open")}
              className="group relative w-9 h-9 rounded-[10px] border border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--fg)] hover:-translate-y-0.5 flex items-center justify-center transition-all no-underline"
            >
              <FileText size={16} />
              <span className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-[var(--fg)] text-[var(--bg)] font-mono text-[10px] font-medium shadow-md">
                Download Resume
              </span>
            </a>

            <a
              href={NIRAJ.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              onClick={() => sfx.play("open")}
              className="group relative w-9 h-9 rounded-[10px] border border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--fg)] hover:-translate-y-0.5 flex items-center justify-center transition-all no-underline"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              <span className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-[var(--fg)] text-[var(--bg)] font-mono text-[10px] font-medium shadow-md">
                LinkedIn
              </span>
            </a>

            <a
              href="#contact"
              aria-label="[ADD: GitHub link]"
              title="[ADD: GitHub link]"
              onClick={() => sfx.play("tap")}
              className="group relative h-9 px-2.5 rounded-[10px] border border-dashed border-[var(--line)] bg-[var(--card)] text-[var(--soft)] hover:text-[var(--fg)] hover:border-[var(--fg)] flex items-center justify-center font-mono text-[10px] transition-all no-underline whitespace-nowrap"
            >
              [ADD: GitHub link]
            </a>

            <a
              href={NIRAJ.behance}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Behance"
              title="Behance"
              onClick={() => sfx.play("open")}
              className="group relative w-9 h-9 rounded-[10px] border border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--fg)] hover:-translate-y-0.5 flex items-center justify-center transition-all no-underline"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[17px] h-[17px]" aria-hidden="true">
                <path d="M8.84 10.835h-3.8v-2.75h3.8c1.14 0 1.8.46 1.8 1.37 0 .93-.66 1.38-1.8 1.38m.22 5.08H5.04v-3.07h4.02c1.24 0 1.98.54 1.98 1.54 0 1.03-.74 1.53-1.98 1.53m2.27-4.32c.98-.54 1.48-1.45 1.48-2.61 0-2.06-1.56-3.18-4.08-3.18H2.5v12.4h6.52c2.78 0 4.54-1.31 4.54-3.6 0-1.45-.77-2.55-2.23-3.01m4.64-4.74h5.13v1.36h-5.13v-1.36m2.59 4.52c-1.43 0-2.34.86-2.55 2.13h4.98c-.14-1.29-.97-2.13-2.43-2.13m4.42 3.55h-7.01c.14 1.45 1.15 2.29 2.66 2.29 1.04 0 1.84-.41 2.26-1.15h2.01c-.62 1.81-2.12 2.86-4.3 2.86-2.92 0-4.88-1.96-4.88-4.82 0-2.85 1.94-4.83 4.8-4.83 2.97 0 4.55 2.13 4.46 5.65Z" />
              </svg>
              <span className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-[var(--fg)] text-[var(--bg)] font-mono text-[10px] font-medium shadow-md">
                Behance
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
