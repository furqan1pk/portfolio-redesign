"use client";

import Link from "next/link";

export function Contact() {
  return (
    <section className="qd-section" id="contact" style={{ borderBottom: "none" }}>
      <div className="qd-wrap text-center max-w-3xl">
        <div className="qd-tag">Contact</div>
        <h2
          className="font-medium leading-[1] tracking-[-0.04em] my-6"
          style={{
            fontFamily: "var(--qd-display)",
            fontSize: "clamp(48px, 6vw, 88px)",
            color: "var(--qd-ink)",
          }}
        >
          Let&apos;s build{" "}
          <em
            className="not-italic"
            style={{
              fontFamily: "var(--qd-serif)",
              fontStyle: "italic",
              color: "var(--qd-accent-deep)",
              fontWeight: 400,
            }}
          >
            something
          </em>
          .
        </h2>
        <p className="qd-sub mx-auto mb-8" style={{ maxWidth: "48ch" }}>
          Open to research collaborations, ML engineering roles, and startup opportunities.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href="mailto:furqaan.arshad@gmail.com"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors"
            style={{ background: "var(--qd-ink)", color: "var(--qd-paper)" }}
          >
            furqaan.arshad@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/furqaanarshad/" target="_blank" rel="noopener noreferrer" className="text-[14px] border-b pb-px" style={{ color: "var(--qd-ink-2)", borderColor: "var(--qd-rule)" }}>
            LinkedIn ↗
          </a>
          <a href="https://github.com/furqan1pk/" target="_blank" rel="noopener noreferrer" className="text-[14px] border-b pb-px" style={{ color: "var(--qd-ink-2)", borderColor: "var(--qd-rule)" }}>
            GitHub ↗
          </a>
          <Link href="/writing/" className="text-[14px] border-b pb-px" style={{ color: "var(--qd-ink-2)", borderColor: "var(--qd-rule)" }}>
            Writing →
          </Link>
          <Link href="/resume/" className="text-[14px] border-b pb-px" style={{ color: "var(--qd-ink-2)", borderColor: "var(--qd-rule)" }}>
            Resume →
          </Link>
        </div>
        <p
          className="mt-10 text-[15px] italic"
          style={{
            color: "var(--qd-ink-3)",
            fontFamily: "var(--qd-serif)",
          }}
        >
          Off-hours: portrait photography. <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="border-b pb-px" style={{ color: "var(--qd-ink-2)", borderColor: "var(--qd-rule-strong)" }}>Instagram →</a>
        </p>
      </div>
      <div
        className="mt-20 pt-6 flex flex-wrap justify-between font-mono text-[11px] uppercase tracking-[0.1em] qd-wrap"
        style={{ color: "var(--qd-ink-3)", borderTop: "1px solid var(--qd-rule)" }}
      >
        <span>Designed & built by Furqan Arshad · © 2026</span>
        <span>Vibe-coded with Claude</span>
      </div>
    </section>
  );
}
