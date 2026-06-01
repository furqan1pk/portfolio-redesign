"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PROJECTS, type Project } from "@/lib/data/projects-home";

function Glyph({ slug, hue }: { slug: string; hue: number }) {
  const ink = `hsl(${hue} 35% 70%)`;
  const fill = `hsl(${hue} 30% 55%)`;

  if (slug === "neuro-judge")
    return (
      <svg viewBox="0 0 240 100" className="h-full w-full p-7">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(20, ${20 + i * 22})`}>
            <rect x="0" y="0" width={50 + i * 25} height="10" fill={fill} opacity="0.85" rx="2" />
            <rect x={54 + i * 25} y="0" width={120 - i * 20} height="10" fill={fill} opacity="0.18" rx="2" />
          </g>
        ))}
      </svg>
    );

  if (slug === "aiden-risk")
    return (
      <svg viewBox="0 0 240 100" className="h-full w-full p-7">
        <circle cx="60" cy="50" r="22" fill="none" stroke={ink} strokeWidth="1.5" />
        <text x="60" y="55" textAnchor="middle" fill={ink} fontSize="13" fontFamily="ui-monospace, monospace" fontWeight="700">H</text>
        <circle cx="180" cy="50" r="32" fill="none" stroke={ink} strokeWidth="1.5" />
        <text x="180" y="56" textAnchor="middle" fill={ink} fontSize="16" fontFamily="ui-monospace, monospace" fontWeight="700">S</text>
        <line x1="82" y1="50" x2="148" y2="50" stroke={ink} strokeWidth="1" strokeDasharray="3 3" />
      </svg>
    );

  if (slug === "ml-job-agent")
    return (
      <svg viewBox="0 0 240 100" className="h-full w-full p-7">
        {Array.from({ length: 40 }).map((_, i) => {
          const x = (i % 10) * 22 + 12;
          const y = Math.floor(i / 10) * 18 + 12;
          const o = (Math.sin(i * 1.3) + 1) / 2;
          return <rect key={i} x={x} y={y} width="18" height="14" fill={fill} opacity={0.15 + o * 0.7} rx="2" />;
        })}
      </svg>
    );

  if (slug === "wayfair-genai")
    return (
      <svg viewBox="0 0 480 100" className="h-full w-full p-7">
        {[80, 56, 30, 14, 6].map((h, i) => (
          <rect key={i} x={40 + i * 82} y={90 - h} width="60" height={h} fill={fill} opacity={0.85 - i * 0.13} rx="3" />
        ))}
        <text x="450" y="20" textAnchor="end" fill={ink} fontSize="12" fontFamily="ui-monospace, monospace" fontWeight="700">−96%</text>
      </svg>
    );

  if (slug === "neural-decoding")
    return (
      <svg viewBox="0 0 480 100" className="h-full w-full p-7">
        {[20, 50, 80].map((y, row) =>
          Array.from({ length: 28 }).map((_, i) => {
            const fire = Math.sin(i * (1.7 + row * 0.4)) > 0.3;
            if (!fire) return null;
            return <line key={`${row}-${i}`} x1={14 + i * 16} y1={y - 8} x2={14 + i * 16} y2={y + 8} stroke={ink} strokeWidth="1.5" />;
          })
        )}
      </svg>
    );

  if (slug === "migraineaid")
    return (
      <svg viewBox="0 0 240 100" className="h-full w-full p-7">
        <path d="M 0 50 L 40 50 L 50 50 L 55 30 L 60 70 L 65 10 L 70 90 L 75 50 L 110 50 L 125 35 L 132 65 L 140 50 L 240 50" stroke={ink} strokeWidth="2" fill="none" />
      </svg>
    );

  return null;
}

function ProjectTile({ p }: { p: Project }) {
  const isWide = p.slug === "wayfair-genai" || p.slug === "neural-decoding";
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border ${isWide ? "md:col-span-2" : ""}`}
      style={{
        borderColor: "var(--qd-rule)",
        background: "rgba(225, 224, 204, 0.02)",
      }}
    >
      <div
        className={`relative ${isWide ? "h-60" : "h-48"} border-b`}
        style={{
          background: `linear-gradient(135deg, hsl(${p.hue} 25% 12%) 0%, hsl(${(p.hue + 40) % 360} 30% 18%) 100%)`,
          borderColor: "var(--qd-rule)",
        }}
      >
        <Glyph slug={p.slug} hue={p.hue} />
        <div className="absolute top-4 left-5 right-5 flex justify-between font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: "rgba(225,224,204,0.6)" }}>
          <span>{p.kind}</span>
          <span>{p.year}</span>
        </div>
      </div>
      <div className="flex flex-col flex-1 p-7">
        <h3 className="text-[22px] font-semibold tracking-[-0.015em] leading-tight" style={{ color: "var(--qd-ink)" }}>
          {p.title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed" style={{ color: "var(--qd-ink-2)" }}>
          {p.blurb}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span
              key={s}
              className="font-mono text-[10px] uppercase tracking-[0.08em] rounded-full px-2.5 py-0.5"
              style={{
                color: "var(--qd-ink-2)",
                background: "rgba(225,224,204,0.04)",
              }}
            >
              {s}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px]" style={{ color: "var(--qd-ink)" }}>
          {p.links.case && (
            <Link href={p.links.case} className="border-b pb-px" style={{ borderColor: "var(--qd-rule-strong)" }}>
              Case study →
            </Link>
          )}
          {p.links.writeup && (
            <Link href={p.links.writeup} className="border-b pb-px" style={{ borderColor: "var(--qd-rule-strong)" }}>
              Write-up →
            </Link>
          )}
          {p.links.code && (
            <a href={p.links.code} target="_blank" rel="noopener noreferrer" className="border-b pb-px" style={{ borderColor: "var(--qd-rule-strong)" }}>
              Code →
            </a>
          )}
          {p.links.paper && (
            <a href={p.links.paper} target="_blank" rel="noopener noreferrer" className="border-b pb-px" style={{ borderColor: "var(--qd-rule-strong)" }}>
              Paper →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const production = PROJECTS.filter((p) => p.tier === "production");
  const vibe = PROJECTS.filter((p) => p.tier === "vibe");
  return (
    <>
      <section className="qd-section" id="work">
        <div className="qd-wrap">
          <div className="qd-section-head">
            <div className="qd-tag">Selected work</div>
            <h2 className="qd-h2">A handful of projects I&apos;m <em>proud of</em>.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {production.map((p) => (
              <ProjectTile key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="qd-section" id="vibe" style={{ background: "var(--qd-paper-2)" }}>
        <div className="qd-wrap">
          <div className="qd-section-head">
            <div className="qd-tag">Vibe-coded</div>
            <h2 className="qd-h2">Weekend builds.</h2>
            <p className="qd-sub">
              Quick, opinionated tools — Claude in the loop, fewer abstractions, ship in a weekend.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {vibe.map((p) => (
              <ProjectTile key={p.slug} p={p} />
            ))}
            <article
              className="flex flex-col justify-center rounded-2xl border p-7"
              style={{
                borderColor: "var(--qd-accent-soft)",
                background: "var(--qd-accent-soft)",
              }}
            >
              <span className="relative inline-block h-2.5 w-2.5 rounded-full mb-4" style={{ background: "var(--qd-accent)" }}>
                <motion.span
                  className="absolute inset-0 rounded-full"
                  style={{ background: "var(--qd-accent)" }}
                  animate={{ scale: [1, 2.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                />
              </span>
              <h3 className="text-[22px] font-semibold" style={{ color: "var(--qd-ink)" }}>
                More soon.
              </h3>
              <p className="mt-2 text-sm" style={{ color: "var(--qd-ink-2)" }}>
                Building in public — write-ups posted as builds ship.
              </p>
              <a
                href="https://github.com/furqan1pk"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-mono text-[12px] border-b pb-px"
                style={{ color: "var(--qd-accent-deep)", borderColor: "var(--qd-accent)" }}
              >
                github.com/furqan1pk →
              </a>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
