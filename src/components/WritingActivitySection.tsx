"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WRITING_POSTS } from "@/data/niraj";
import { sfx } from "@/lib/sound";

export default function WritingActivitySection() {
  return (
    <>
      <div className="spacer" />

      {/* Writing Section */}
      <section id="writing" className="band">
        <div className="col">
          <span className="reg-dot tl" />
          <span className="reg-dot tr" />
          <span className="reg-dot bl" />
          <span className="reg-dot br" />

          <div className="sec-head border-b border-[var(--line)]">
            <h2>Writing</h2>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--soft)]">
              NOTES &amp; POSTS
            </span>
          </div>

          <div className="divide-y divide-[var(--line)]">
            {WRITING_POSTS.map((post) => {
              const isExternal = post.href.startsWith("http");
              const content = (
                <>
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="pill">{post.tag}</span>
                      <span className="font-mono text-[11px] text-[var(--soft)]">
                        {post.date}
                      </span>
                    </div>
                    <h3 className="text-[15.5px] font-semibold text-[var(--fg)] group-hover:underline m-0">
                      {post.title}
                    </h3>
                    <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                      {post.subtitle}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-[var(--soft)] group-hover:text-[var(--fg)] shrink-0 mt-1"
                  />
                </>
              );

              if (isExternal) {
                return (
                  <a
                    key={post.title}
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sfx.play("open")}
                    className="flex items-start justify-between gap-4 px-5 sm:px-8 py-5 hover:bg-[var(--hover)] transition-colors no-underline group"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <Link
                  key={post.title}
                  href={post.href}
                  onClick={() => sfx.play("open")}
                  className="flex items-start justify-between gap-4 px-5 sm:px-8 py-5 hover:bg-[var(--hover)] transition-colors no-underline group"
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
