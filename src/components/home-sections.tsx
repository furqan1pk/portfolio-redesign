"use client";

import Link from "next/link";
import { motion } from "framer-motion";

/* ────────────────────────────────────────────────────────────
   Lede — intro statement + meta strip
──────────────────────────────────────────────────────────── */

export function Lede() {
  return (
    <section className="qd-section" id="about">
      <div className="qd-wrap">
        <div className="flex items-baseline justify-between mb-14">
          <span className="qd-tag inline-flex items-center gap-3">
            <span className="relative inline-block h-2 w-2 rounded-full bg-[#8FB39E]">
              <motion.span
                className="absolute inset-0 rounded-full bg-[#8FB39E]"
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
            AR/VR — building production AI that's measured, evaluated, and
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

/* ────────────────────────────────────────────────────────────
   Metrics — 4-up stat strip
──────────────────────────────────────────────────────────── */

const METRICS = [
  { num: "$288K", label: "saved per 1M products", caption: "GenAI tag-validation @ Wayfair" },
  { num: "96%", label: "cost reduction", caption: "Whole-product reasoning refactor" },
  { num: "70%", label: "image inference cut", caption: "50-image batching, catalog cleanup" },
  { num: "4", label: "production pipelines", caption: "Adopting my LLMaaJ framework" },
];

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

/* ────────────────────────────────────────────────────────────
   Cost study — featured Wayfair narrative with simple chart
──────────────────────────────────────────────────────────── */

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
                background: "linear-gradient(135deg, #E1E0CC 0%, #8FB39E 100%)",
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

/* ────────────────────────────────────────────────────────────
   Work — project grid with custom glyphs per slug
──────────────────────────────────────────────────────────── */

type Project = {
  slug: string;
  kind: string;
  year: string;
  title: string;
  blurb: string;
  stack: string[];
  links: { case?: string; code?: string; writeup?: string; paper?: string; live?: string };
  hue: number;
  tier: "production" | "vibe";
};

const PROJECTS: Project[] = [
  {
    slug: "neuro-judge",
    kind: "Open Source",
    year: "2026",
    title: "neuro-judge",
    blurb: "An LLM-as-Judge framework with multi-judge consensus, cost tracking, and HTML reports. Built from production experience evaluating four GenAI pipelines.",
    stack: ["Python", "Anthropic", "Pydantic", "CLI"],
    links: { case: "/projects/neuro-judge/", code: "https://github.com/furqan1pk/neuro-judge" },
    hue: 160,
    tier: "vibe",
  },
  {
    slug: "aiden-risk",
    kind: "Multi-Agent",
    year: "2026",
    title: "aiden-risk",
    blurb: "Multi-agent insurance assistant. Splits intent classification (Haiku) and complex policy reasoning (Sonnet) across two model tiers.",
    stack: ["FastAPI", "React", "Anthropic", "Multi-agent"],
    links: { case: "/projects/aiden-risk/", code: "https://github.com/furqan1pk/aiden-risk" },
    hue: 200,
    tier: "vibe",
  },
  {
    slug: "ml-job-agent",
    kind: "Vibe Coded",
    year: "2026",
    title: "ml-job-agent",
    blurb: "Scrapes ML/AI listings, batch-scores each one against my resume with Claude (8 jobs per call). ~$0.30 per 200-job run.",
    stack: ["Python", "Anthropic", "Apify"],
    links: { case: "/projects/ml-job-agent/", code: "https://github.com/furqan1pk/ml-job-agent" },
    hue: 30,
    tier: "vibe",
  },
  {
    slug: "wayfair-genai",
    kind: "GenAI · Wayfair",
    year: "2024 — Present",
    title: "GenAI Product Validation Pipeline",
    blurb: "Re-architected tag validation from batch prompting to whole-product reasoning. 96% cost reduction, $288K saved per 1M products.",
    stack: ["LLMs", "GenAI", "FastAPI", "GCP"],
    links: { writeup: "/writing/llm-eval-cost-reduction/" },
    hue: 130,
    tier: "production",
  },
  {
    slug: "neural-decoding",
    kind: "Neuroscience · UC Davis",
    year: "2022 — 2024",
    title: "Neural Decoding for Brain-Machine Interfaces",
    blurb: "Python neural data pipelines for preprocessing, feature extraction, PCA, and PSTH analysis across 100+ recording conditions.",
    stack: ["Python", "scikit-learn", "MATLAB", "Signal Processing"],
    links: {},
    hue: 280,
    tier: "production",
  },
  {
    slug: "migraineaid",
    kind: "Health ML",
    year: "2019 — 2021",
    title: "MigraineAid",
    blurb: "Wearable-based migraine prediction combining smartwatch biomarkers, weather, sleep, and stress data. 87% accuracy with LSTM/CNN on AWS.",
    stack: ["TensorFlow", "LSTM", "CNN", "AWS"],
    links: { code: "https://github.com/furqan1pk/MigrainePrediction" },
    hue: 0,
    tier: "production",
  },
];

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
            <h2 className="qd-h2">A handful of projects I'm <em>proud of</em>.</h2>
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

/* ────────────────────────────────────────────────────────────
   Compact publications list
──────────────────────────────────────────────────────────── */

type Pub = {
  title: string;
  /** Authors as an array. Wrap your own surname in `**...**` to bold it. */
  authors: string;
  venue: string;
  year: string;
  status: string;
  link?: string;
};

const PUBS: Pub[] = [
  { title: "Multiscale Treatment Response Prediction with Calibrated Uncertainty for PET-Guided Adaptive Radiotherapy in Metastatic NSCLC", authors: "Yaseen, Hippe, **Arshad**, Gennari, Bowen", venue: "RSNA 2026", year: "2026", status: "Abstract submitted" },
  { title: "Evaluation of Plant-Based Indoor Air Purification in Urban Environments in Pakistan", authors: "Nazir, **Arshad**, et al.", venue: "Springer Nature — Discover Atmosphere", year: "2026", status: "Under peer review" },
  { title: "Remote Sensing of Urban Structure and Vegetation Effects on Atmospheric Pollutants", authors: "Nazir, **Arshad**, et al.", venue: "IGARSS 2026", year: "2026", status: "Accepted" },
  { title: "Urban Air-Quality Assessment in Pakistan", authors: "Nazir, **Arshad**, et al.", venue: "AQI journal", year: "2026", status: "Accepted (minor revisions)" },
  { title: "Air-Quality Preprint", authors: "Nazir, **Arshad**, et al.", venue: "SSRN — Lancet collection", year: "2026", status: "Preprint", link: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6581360" },
  { title: "Role of Sensory and Motor LFPs in Encoding Time Interval", authors: "Ghodrati, Lebedev, **Arshad**, Morelli, Moxon", venue: "IEEE EMBS NER 2025", year: "2025", status: "In preparation" },
  { title: "INIMAP: Implantable Blood Pressure Sensor", authors: "**Arshad**, et al.", venue: "DARPA-funded — manuscript draft", year: "2024", status: "Draft" },
  { title: "LiveDliver & HepOrganizer: A Digital No to Hepatitis in Pakistan", authors: "Abdul Ghafoor M., et al. (incl. **Arshad**)", venue: "ACM CHI EA", year: "2017", status: "Published" },
];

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

/* ────────────────────────────────────────────────────────────
   Experience timeline
──────────────────────────────────────────────────────────── */

const EXPERIENCE = [
  {
    company: "Wayfair LLC",
    role: "Machine Learning Scientist II",
    dates: "Oct 2024 — Present",
    where: "Massachusetts, USA",
    bullets: [
      "Re-architected GenAI product-tag validation pipeline — 96% cost reduction, $288K saved per 1M products",
      "Built GenAI image-evaluation pipeline for catalog cleanup; +6% accuracy, 70% cost reduction via 50-image batching",
      "Built LLMaaJ evaluation framework adopted across 4 production GenAI pipelines",
      "Migrated customer-review ML service to FastAPI with Kafka, BigQuery logging, and Arize monitoring",
    ],
    stack: ["LLMs", "GenAI", "PyTorch", "FastAPI", "Kafka", "BigQuery", "GCP"],
  },
  {
    company: "Moxon Neurorobotics Lab, UC Davis",
    role: "Machine Learning Scientist",
    dates: "Jul 2023 — Sep 2024",
    where: "Davis, CA",
    bullets: [
      "Python neural data pipelines for preprocessing, feature extraction, PCA, PSTH analysis",
      "Applied ML and signal processing to multi-session neural recordings across 100+ recording conditions",
    ],
    stack: ["Python", "scikit-learn", "Signal Processing", "MATLAB"],
  },
  {
    company: "University of California, Davis",
    role: "Graduate Student Researcher",
    dates: "Sep 2022 — Jun 2023",
    where: "Davis, CA",
    bullets: ["High-throughput neural signal processing pipelines improving experiment validation accuracy"],
    stack: ["Python", "MATLAB"],
  },
  {
    company: "Facebook Innovation Lab",
    role: "Research Scientist",
    dates: "Oct 2019 — Aug 2021",
    where: "Lahore, Pakistan",
    bullets: [
      "Multimodal ML pipelines combining wearable signals and contextual signals for health prediction",
      "Trained LSTM models for migraine prediction using time-series physiological data",
    ],
    stack: ["PyTorch", "TensorFlow", "LSTM"],
  },
  {
    company: "Nxtbase Technologies",
    role: "Research Software Developer",
    dates: "Jul 2018 — Sep 2019",
    where: "Berlin, Germany",
    bullets: ["Remote assistance AR application for HoloLens using Unity3D, WebRTC, and ARCore"],
    stack: ["Unity3D", "C#", "WebRTC"],
  },
  {
    company: "ThinkUX",
    role: "AR/VR Software Engineer",
    dates: "Jul 2016 — Jun 2018",
    where: "Remote, UK",
    bullets: ["AR/VR applications using Unity3D, ARCore, ARKit across multiple headset platforms"],
    stack: ["Unity3D", "C#", "ARKit"],
  },
];

export function Experience() {
  return (
    <section className="qd-section" id="experience" style={{ background: "var(--qd-paper-2)" }}>
      <div className="qd-wrap">
        <div className="qd-section-head">
          <div className="qd-tag">Trajectory</div>
          <h2 className="qd-h2">Where I've <em>contributed</em>.</h2>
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

/* ────────────────────────────────────────────────────────────
   Photography placeholder
──────────────────────────────────────────────────────────── */

export function Photography() {
  const tiles = [
    { hue: 30, label: "Lahore — golden hour" },
    { hue: 215, label: "Davis — winter light" },
    { hue: 145, label: "Berlin — architecture" },
    { hue: 280, label: "Boston — harbor dusk" },
  ];
  return (
    <section className="qd-section" id="photo">
      <div className="qd-wrap">
        <div className="qd-section-head">
          <div className="qd-tag">Off-hours</div>
          <h2 className="qd-h2">When I'm not training models, I'm <em>shooting</em>.</h2>
          <p className="qd-sub">A second discipline I take seriously.</p>
        </div>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4 mb-10">
          {tiles.map((t, i) => (
            <div key={i} className="flex flex-col">
              <div
                className="aspect-[4/5] rounded-2xl flex items-center justify-center text-white/60"
                style={{
                  background: `linear-gradient(135deg, hsl(${t.hue} 25% 32%), hsl(${(t.hue + 30) % 360} 18% 22%))`,
                }}
              >
                <svg viewBox="0 0 60 60" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <rect x="6" y="12" width="48" height="36" rx="3" />
                  <circle cx="30" cy="30" r="9" />
                  <circle cx="44" cy="20" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <div className="mt-3 font-mono text-[11px] flex items-baseline gap-2" style={{ color: "var(--qd-ink-2)" }}>
                <span className="rounded px-1.5 py-0.5 text-[9px]" style={{ background: "var(--qd-ink)", color: "var(--qd-paper)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {t.label}
              </div>
            </div>
          ))}
        </div>
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center text-[20px] italic border-b py-2 max-w-md mx-auto"
          style={{
            color: "var(--qd-ink)",
            fontFamily: "var(--qd-serif)",
            borderColor: "var(--qd-rule-strong)",
          }}
        >
          View the full feed on Instagram →
        </a>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Contact
──────────────────────────────────────────────────────────── */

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
          Let's build{" "}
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
