"use client";

import Link from "next/link";

export function CostStudy() {
  return (
    <section className="qd-section" id="study" style={{ background: "var(--qd-paper-2)" }}>
      <div className="qd-wrap">
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] items-center">
          <div>
            <div className="qd-tag mb-3">Featured · Wayfair GenAI</div>
            <h2 className="qd-h2">
              From{" "}
              <span
                className="relative inline-block"
                style={{ color: "var(--qd-ink-3)" }}
              >
                tag-batch prompting
                <span
                  className="absolute left-0 right-0 top-[55%] h-[3px]"
                  style={{
                    background: "var(--qd-accent)",
                    transform: "rotate(-1deg)",
                  }}
                />
              </span>
              <br />
              to <em>whole-product reasoning</em>.
            </h2>
            <p className="qd-sub">A cost study, in one page.</p>

            <div className="mt-8 flex flex-col gap-2.5 font-mono text-[12px]" style={{ color: "var(--qd-ink-2)" }}>
              {[
                "Re-architected prompting strategy",
                "Whole-product reasoning",
                "Adopted across 4 production pipelines",
                "Won internal hackathon",
              ].map((s, i) => (
                <div key={i} className="flex items-baseline gap-3">
                  <span style={{ color: "var(--qd-accent)", fontWeight: 600, minWidth: 24 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s}
                </div>
              ))}
            </div>

            <Link
              href="/writing/llm-eval-cost-reduction/"
              className="inline-block mt-8 text-sm font-medium underline"
              style={{
                color: "var(--qd-ink)",
                textDecorationColor: "var(--qd-rule-strong)",
                textUnderlineOffset: 4,
              }}
            >
              Read the write-up →
            </Link>
          </div>

          <div
            className="rounded-xl border p-6"
            style={{
              background: "var(--qd-paper)",
              borderColor: "var(--qd-rule)",
            }}
          >
            <div className="flex items-baseline justify-between mb-2">
              <span
                className="font-mono text-[10px] uppercase tracking-[0.16em]"
                style={{ color: "var(--qd-accent)" }}
              >
                Cost reduction
              </span>
              <span className="font-mono text-[10px]" style={{ color: "var(--qd-ink-3)" }}>
                per 1M products
              </span>
            </div>
            <div
              className="font-medium leading-[0.9] tracking-[-0.04em]"
              style={{
                fontFamily: "var(--qd-display)",
                fontSize: "clamp(72px, 10vw, 128px)",
                background: "linear-gradient(135deg, var(--qd-ink) 0%, var(--qd-accent) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              −96%
            </div>
            <div className="font-mono text-[12px] mt-2" style={{ color: "var(--qd-ink-2)" }}>
              $288K saved per 1M products
            </div>

            <svg viewBox="0 0 320 180" className="mt-6 w-full" aria-hidden>
              <line x1="40" y1="20" x2="40" y2="160" stroke="rgba(225,224,204,0.15)" strokeWidth="1" />
              <line x1="40" y1="160" x2="300" y2="160" stroke="rgba(225,224,204,0.15)" strokeWidth="1" />
              <rect x="80" y="40" width="60" height="120" fill="rgba(225,224,204,0.18)" />
              <text x="110" y="32" textAnchor="middle" fill="rgba(225,224,204,0.55)" fontSize="10" fontFamily="ui-monospace, monospace">BEFORE</text>
              <text x="110" y="178" textAnchor="middle" fill="#8FB39E" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="600">$300K</text>
              <rect x="200" y="152" width="60" height="8" fill="#8FB39E" />
              <text x="230" y="32" textAnchor="middle" fill="rgba(225,224,204,0.55)" fontSize="10" fontFamily="ui-monospace, monospace">AFTER</text>
              <text x="230" y="178" textAnchor="middle" fill="#8FB39E" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="600">$12K</text>
              <path d="M 144 70 Q 175 70 196 145" stroke="#8FB39E" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
              <text x="170" y="105" fill="#8FB39E" fontSize="11" fontFamily="ui-monospace, monospace">−96%</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
