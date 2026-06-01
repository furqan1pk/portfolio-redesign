"use client";

import { motion } from "framer-motion";

export function Lede() {
  return (
    <section className="qd-section" id="about">
      <div className="qd-wrap">
        <div className="flex items-baseline justify-between mb-14">
          <span className="qd-tag inline-flex items-center gap-3">
            <span className="relative inline-block h-2 w-2 rounded-full bg-[var(--qd-accent)]">
              <motion.span
                className="absolute inset-0 rounded-full bg-[var(--qd-accent)]"
                animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              />
            </span>
            Available · Massachusetts, USA
          </span>
          <span
            className="font-mono text-[11px] uppercase tracking-[0.18em]"
            style={{ color: "var(--qd-ink-3)" }}
          >
            2026 · Volume IV
          </span>
        </div>

        <h2
          className="font-medium leading-[1] tracking-[-0.04em]"
          style={{
            fontFamily: "var(--qd-display)",
            fontSize: "clamp(40px, 6vw, 84px)",
            color: "var(--qd-ink)",
          }}
        >
          I make GenAI systems
          <br />
          <em
            className="not-italic"
            style={{
              fontFamily: "var(--qd-serif)",
              fontStyle: "italic",
              color: "var(--qd-accent-deep)",
              fontWeight: 400,
            }}
          >
            cheap and reliable
          </em>
          <br />
          in production.
        </h2>

        <div className="mt-14 grid gap-12 md:grid-cols-[1.4fr_1fr] items-start">
          <p
            className="text-[clamp(17px,1.6vw,22px)] leading-relaxed"
            style={{
              fontFamily: "var(--qd-serif)",
              color: "var(--qd-ink-2)",
              maxWidth: "62ch",
            }}
          >
            ML Scientist II at Wayfair. Background spans LLMs, neural decoding, and
            AR/VR — building production AI that&apos;s measured, evaluated, and
            unreasonably efficient.
          </p>

          <div
            className="grid grid-cols-3 gap-6 border-t pt-5"
            style={{ borderColor: "var(--qd-rule)" }}
          >
            {[
              { label: "Now", value: "Production GenAI\nat Wayfair" },
              { label: "Past", value: "Neural decoding\nat UC Davis" },
              { label: "Specialty", value: "LLM evaluation\n& cost optimization" },
            ].map((m) => (
              <div key={m.label}>
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.16em] mb-2"
                  style={{ color: "var(--qd-ink-3)" }}
                >
                  {m.label}
                </div>
                <div
                  className="text-[14px] font-medium leading-snug whitespace-pre-line"
                  style={{ color: "var(--qd-ink)" }}
                >
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
