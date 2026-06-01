"use client";

import { EXPERIENCE } from "@/lib/data/experience";

export function Experience() {
  return (
    <section className="qd-section" id="experience" style={{ background: "var(--qd-paper-2)" }}>
      <div className="qd-wrap">
        <div className="qd-section-head">
          <div className="qd-tag">Trajectory</div>
          <h2 className="qd-h2">Where I&apos;ve <em>contributed</em>.</h2>
        </div>
        <ol className="list-none p-0 m-0">
          {EXPERIENCE.map((e, i) => (
            <li
              key={i}
              className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-14 py-9 border-t last:border-b"
              style={{ borderColor: "var(--qd-rule)" }}
            >
              <div>
                <div className="font-mono text-[12px] leading-relaxed" style={{ color: "var(--qd-ink-2)" }}>
                  {e.dates}
                </div>
                <div className="font-mono text-[11px] mt-1" style={{ color: "var(--qd-ink-3)" }}>
                  {e.where}
                </div>
              </div>
              <div>
                <h3 className="text-[26px] font-semibold tracking-[-0.02em] leading-tight" style={{ color: "var(--qd-ink)" }}>
                  {e.company}
                </h3>
                <div
                  className="text-[15px] italic mt-1 mb-4"
                  style={{ color: "var(--qd-accent-deep)", fontFamily: "var(--qd-serif)" }}
                >
                  {e.role}
                </div>
                <ul className="list-none p-0 m-0 space-y-2 mb-4">
                  {e.bullets.map((b, j) => (
                    <li key={j} className="relative pl-6 text-[15px] leading-relaxed" style={{ color: "var(--qd-ink-2)" }}>
                      <span className="absolute left-0" style={{ color: "var(--qd-accent)" }}>→</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {e.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[10px] uppercase tracking-[0.08em] rounded-full px-2.5 py-0.5"
                      style={{ color: "var(--qd-ink-2)", background: "rgba(225,224,204,0.04)" }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
