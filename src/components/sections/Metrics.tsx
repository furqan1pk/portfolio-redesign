"use client";

import { METRICS } from "@/lib/data/metrics";

export function Metrics() {
  return (
    <section
      className="border-b"
      style={{
        background: "var(--qd-paper)",
        borderColor: "var(--qd-rule)",
        padding: "0",
      }}
    >
      <div className="qd-wrap">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {METRICS.map((m, i) => (
            <div
              key={m.num}
              className="px-6 py-9 md:px-8 md:py-12"
              style={{
                borderLeft:
                  i === 0
                    ? "none"
                    : i % 2 === 0
                    ? "1px solid var(--qd-rule)"
                    : "1px solid var(--qd-rule)",
                borderTop:
                  i >= 2 ? "1px solid var(--qd-rule)" : "none",
              }}
            >
              <div
                className="font-medium leading-none tracking-[-0.04em]"
                style={{
                  fontFamily: "var(--qd-display)",
                  fontSize: "clamp(38px, 5vw, 64px)",
                  color: "var(--qd-ink)",
                }}
              >
                {m.num}
              </div>
              <div
                className="mt-3 text-[13px]"
                style={{
                  color: "var(--qd-accent-deep)",
                  fontFamily: "var(--qd-serif)",
                  fontStyle: "italic",
                }}
              >
                {m.label}
              </div>
              <div
                className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em]"
                style={{ color: "var(--qd-ink-3)" }}
              >
                {m.caption}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
