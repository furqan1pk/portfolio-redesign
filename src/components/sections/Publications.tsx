"use client";

import { PUBS } from "@/lib/data/publications";

/** Render an authors string with `**...**` segments wrapped in <strong>. */
function renderAuthors(s: string) {
  const parts = s.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} style={{ color: "var(--qd-ink)", fontWeight: 600 }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function Publications() {
  return (
    <section className="qd-section" id="publications">
      <div className="qd-wrap">
        <div className="qd-section-head">
          <div className="qd-tag">Publications</div>
          <h2 className="qd-h2">Research, <em>in flight</em>.</h2>
          <p className="qd-sub">Peer review, preprints, conference papers, drafts.</p>
        </div>

        <ul className="space-y-0">
          {PUBS.map((p, i) => (
            <li
              key={i}
              className="grid grid-cols-1 md:grid-cols-[140px_1fr_140px] gap-x-6 gap-y-2 py-6 border-t"
              style={{ borderColor: "var(--qd-rule)" }}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] pt-1" style={{ color: "var(--qd-accent)" }}>
                {p.status}
              </div>
              <div>
                <h3 className="text-[16px] font-semibold leading-snug tracking-tight" style={{ color: "var(--qd-ink)" }}>
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="border-b" style={{ borderColor: "var(--qd-rule-strong)" }}>
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )}
                </h3>
                <p className="mt-1 text-[13px] italic" style={{ color: "var(--qd-ink-2)", fontFamily: "var(--qd-serif)" }}>
                  {p.venue}
                </p>
                <p className="mt-1 text-[12px]" style={{ color: "var(--qd-ink-3)" }}>
                  {renderAuthors(p.authors)}
                </p>
              </div>
              <div className="font-mono text-[12px] tabular-nums md:text-right pt-1" style={{ color: "var(--qd-ink-3)" }}>
                {p.year}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
