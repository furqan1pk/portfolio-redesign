import Link from "next/link";

export const metadata = {
  title: "Publications",
  description:
    "Research output across neural decoding, atmospheric science, and medical imaging.",
};

type Status =
  | "Published"
  | "Accepted (minor revisions)"
  | "Preprint"
  | "Under peer review"
  | "Accepted"
  | "Abstract submitted"
  | "In preparation"
  | "Draft";

type Domain = "neural" | "atmospheric" | "medical" | "other";

type Pub = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  status: Status;
  domain: Domain;
  link?: string;
  note?: string;
};

const publications: Pub[] = [
  {
    title:
      "Multiscale Treatment Response Prediction with Calibrated Uncertainty for PET-Guided Adaptive Radiotherapy in Metastatic NSCLC",
    authors:
      "Faisal Yaseen, Daniel S. Hippe, Furqan Arshad, John Gennari, Stephen R. Bowen",
    venue: "RSNA 2026 — Radiological Society of North America",
    year: "2026",
    status: "Abstract submitted",
    domain: "medical",
    note:
      "Conformal-prediction framework for voxel-level PET response prediction. Variance-adaptive intervals (VarCP) cut interval width 8–10% at 90% coverage.",
  },
  {
    title:
      "Role of Sensory and Motor Local Field Potentials in the Encoding of Time Interval During a Voluntary Motor Timing Task",
    authors:
      "M. T. Ghodrati, K. Lebedev, F. Arshad, R. Morelli, K. Moxon",
    venue: "IEEE EMBS NER 2025, San Diego",
    year: "2025",
    status: "In preparation",
    domain: "neural",
    note: "Poster presented at NER 2025. Full manuscript under writing.",
  },
  {
    title:
      "INIMAP: Implantable Blood Pressure Monitoring Sensor for Long-Term In-Vivo Use",
    authors: "Furqan Arshad, et al.",
    venue: "DARPA-funded — manuscript draft ready",
    year: "2024",
    status: "Draft",
    domain: "neural",
    note: "99% benchtop and 80% live-subject accuracy in preliminary testing.",
  },
  {
    title:
      "Evaluation of Plant-Based Indoor Air Purification in Urban Environments in Pakistan",
    authors: "Usman Nazir, Furqan Arshad, et al.",
    venue: "Springer Nature — Discover Atmosphere",
    year: "2026",
    status: "Under peer review",
    domain: "atmospheric",
    note: "5 reviewers accepted; 1 reviewer report received.",
  },
  {
    title:
      "Remote Sensing of Urban Structure and Vegetation Effects on Atmospheric Pollutants",
    authors: "Usman Nazir, Furqan Arshad, et al.",
    venue: "IGARSS 2026 — IEEE Geoscience & Remote Sensing Symposium",
    year: "2026",
    status: "Accepted",
    domain: "atmospheric",
  },
  {
    title: "Urban Air-Quality Assessment in Pakistan",
    authors: "Usman Nazir, Furqan Arshad, et al.",
    venue: "AQI journal — revised manuscript submitted",
    year: "2026",
    status: "Accepted (minor revisions)",
    domain: "atmospheric",
  },
  {
    title: "Air-Quality Preprint (Lancet collection on SSRN)",
    authors: "Usman Nazir, Furqan Arshad, et al.",
    venue: "SSRN — The Lancet preprint collection",
    year: "2026",
    status: "Preprint",
    domain: "atmospheric",
    link: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6581360",
  },
  {
    title: "Gender Disparities in High-Quality Research of Pakistan",
    authors: "Furqan Arshad, et al.",
    venue: "Working draft — 1947–2020 bibliometric analysis",
    year: "2023",
    status: "Draft",
    domain: "other",
    note:
      "Large-scale analysis of 173,950 papers using NLP-based author classification (Namsor API).",
  },
  {
    title: "LiveDliver & HepOrganizer: A Digital No to Hepatitis in Pakistan",
    authors: "Abdul Ghafoor, M., et al. (incl. Furqan Arshad)",
    venue: "ACM CHI EA",
    year: "2017",
    status: "Published",
    domain: "other",
  },
];

const DOMAIN_ORDER: Domain[] = ["neural", "atmospheric", "medical", "other"];

const DOMAIN_META: Record<
  Domain,
  { label: string; sub: string; color: string }
> = {
  neural: {
    label: "Neural decoding & BMI",
    sub: "Spike-train analysis, motor cortex, brain-machine interfaces.",
    color: "#9aa3ff",
  },
  atmospheric: {
    label: "Atmospheric & environmental",
    sub: "Air quality, remote sensing, urban pollution.",
    color: "#a3e0c1",
  },
  medical: {
    label: "Medical imaging & clinical ML",
    sub: "PET response prediction, conformal uncertainty for clinical decision-making.",
    color: "#f4c1a3",
  },
  other: {
    label: "Earlier work",
    sub: "Bibliometrics, public-health design.",
    color: "#cfcfd6",
  },
};

const STATUS_TIER: Record<Status, "active" | "shipped" | "early"> = {
  "Under peer review": "active",
  "Abstract submitted": "active",
  "Accepted (minor revisions)": "active",
  Accepted: "active",
  Preprint: "shipped",
  Published: "shipped",
  "In preparation": "early",
  Draft: "early",
};

function statusColor(s: Status) {
  switch (STATUS_TIER[s]) {
    case "active":
      return "rgba(255, 220, 100, 0.95)";
    case "shipped":
      return "rgba(120, 230, 180, 0.95)";
    case "early":
      return "rgba(225, 224, 204, 0.55)";
  }
}

/* ──────────── Generative motifs (one per domain) ──────────── */

function NeuralMotif() {
  // Spike-train raster — 4 channels of irregularly-spaced dots
  const channels = 4;
  const dotsPerChannel = 60;
  const rows = Array.from({ length: channels }).map((_, ci) => {
    const dots = Array.from({ length: dotsPerChannel })
      .map((_, i) => {
        // deterministic pseudo-random spacing per channel
        const seed = (ci + 1) * 31 + i * 7;
        const jitter = Math.abs(Math.sin(seed)) * 1.5;
        return i * 1.5 + jitter;
      })
      .filter((x) => x < 100);
    return { y: 18 + ci * 18, dots };
  });

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      {rows.map((row) =>
        row.dots.map((x, i) => (
          <circle
            key={`${row.y}-${i}`}
            cx={x}
            cy={row.y}
            r={0.6}
            fill="rgba(225, 224, 204, 0.35)"
          />
        ))
      )}
    </svg>
  );
}

function AtmosphericMotif() {
  // Soft horizontal gradient bands like layered atmosphere
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="atmosG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(163, 224, 193, 0.15)" />
          <stop offset="50%" stopColor="rgba(163, 224, 193, 0.06)" />
          <stop offset="100%" stopColor="rgba(163, 224, 193, 0)" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#atmosG)" />
      {[20, 35, 48, 60, 72, 84].map((y, i) => (
        <ellipse
          key={y}
          cx={50 + (i % 2 === 0 ? 8 : -10)}
          cy={y}
          rx={62 + i * 4}
          ry={1 + i * 0.15}
          fill="rgba(225, 224, 204, 0.06)"
        />
      ))}
    </svg>
  );
}

function MedicalMotif() {
  // Concentric crosshair / scan-like pattern
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      {[10, 18, 28, 40, 54, 70].map((r) => (
        <circle
          key={r}
          cx={50}
          cy={50}
          r={r}
          fill="none"
          stroke="rgba(244, 193, 163, 0.12)"
          strokeWidth={0.4}
        />
      ))}
      <line
        x1={0}
        y1={50}
        x2={100}
        y2={50}
        stroke="rgba(244, 193, 163, 0.08)"
        strokeWidth={0.3}
      />
      <line
        x1={50}
        y1={0}
        x2={50}
        y2={100}
        stroke="rgba(244, 193, 163, 0.08)"
        strokeWidth={0.3}
      />
    </svg>
  );
}

function OtherMotif() {
  // Sparse dot grid, neutral
  const cols = 12;
  const rows = 6;
  const dots = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dots.push({ x: 6 + c * 8, y: 12 + r * 14 });
    }
  }
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={0.4}
          fill="rgba(207, 207, 214, 0.18)"
        />
      ))}
    </svg>
  );
}

function Motif({ domain }: { domain: Domain }) {
  switch (domain) {
    case "neural":
      return <NeuralMotif />;
    case "atmospheric":
      return <AtmosphericMotif />;
    case "medical":
      return <MedicalMotif />;
    case "other":
      return <OtherMotif />;
  }
}

/* ──────────── Card ──────────── */

function PubCard({ pub }: { pub: Pub }) {
  return (
    <article
      className="rounded-xl border p-5 transition-colors hover:border-[rgba(225,224,204,0.25)]"
      style={{ borderColor: "rgba(225, 224, 204, 0.1)" }}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span
          className="text-[9px] uppercase tracking-[0.16em]"
          style={{ color: statusColor(pub.status) }}
        >
          {pub.status}
        </span>
        <span
          className="text-[10px] tabular-nums"
          style={{ color: "rgba(225, 224, 204, 0.4)" }}
        >
          {pub.year}
        </span>
      </div>
      <h3
        className="mt-2 text-base font-medium leading-snug tracking-tight"
        style={{ color: "#E1E0CC" }}
      >
        {pub.link ? (
          <a
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[rgba(225,224,204,0.25)] hover:decoration-[rgba(225,224,204,0.7)]"
          >
            {pub.title}
          </a>
        ) : (
          pub.title
        )}
      </h3>
      <p
        className="mt-3 text-xs italic"
        style={{ color: "rgba(225, 224, 204, 0.5)" }}
      >
        {pub.venue}
      </p>
      <p
        className="mt-1 text-xs"
        style={{ color: "rgba(225, 224, 204, 0.45)" }}
      >
        {pub.authors}
      </p>
      {pub.note && (
        <p
          className="mt-3 text-xs leading-relaxed"
          style={{ color: "rgba(225, 224, 204, 0.55)" }}
        >
          {pub.note}
        </p>
      )}
    </article>
  );
}

/* ──────────── Page ──────────── */

export default function Publications() {
  const grouped: Record<Domain, Pub[]> = {
    neural: [],
    atmospheric: [],
    medical: [],
    other: [],
  };
  publications.forEach((p) => grouped[p.domain].push(p));

  // Within each domain, sort by tier (active → shipped → early), then year desc.
  const tierRank: Record<"active" | "shipped" | "early", number> = {
    active: 0,
    shipped: 1,
    early: 2,
  };
  for (const d of DOMAIN_ORDER) {
    grouped[d].sort((a, b) => {
      const t = tierRank[STATUS_TIER[a.status]] - tierRank[STATUS_TIER[b.status]];
      if (t !== 0) return t;
      return Number(b.year) - Number(a.year);
    });
  }

  return (
    <main className="min-h-screen bg-[#0c0e1a] px-6 py-16 text-[#f0f0f8]">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="text-xs tracking-widest"
          style={{ color: "rgba(225, 224, 204, 0.6)" }}
        >
          ← Home
        </Link>

        <header className="mt-6 mb-12">
          <h1
            className="text-5xl font-medium tracking-[-0.04em]"
            style={{ color: "#E1E0CC" }}
          >
            Publications
          </h1>
          <p
            className="mt-4 max-w-xl text-base"
            style={{ color: "rgba(225, 224, 204, 0.65)" }}
          >
            Research grouped by domain — neural decoding, atmospheric science,
            medical imaging. Active work first.
          </p>
        </header>

        <div className="space-y-14">
          {DOMAIN_ORDER.map((d) => {
            const pubs = grouped[d];
            if (pubs.length === 0) return null;
            const meta = DOMAIN_META[d];
            return (
              <section key={d}>
                {/* Domain banner */}
                <div
                  className="relative mb-5 overflow-hidden rounded-2xl border px-6 py-7"
                  style={{
                    borderColor: "rgba(225, 224, 204, 0.1)",
                    background: "rgba(225, 224, 204, 0.02)",
                  }}
                >
                  <Motif domain={d} />
                  <div className="relative">
                    <div
                      className="text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: meta.color }}
                    >
                      {pubs.length} {pubs.length === 1 ? "paper" : "papers"}
                    </div>
                    <h2
                      className="mt-1 text-2xl font-medium tracking-tight"
                      style={{ color: "#E1E0CC" }}
                    >
                      {meta.label}
                    </h2>
                    <p
                      className="mt-2 max-w-xl text-sm"
                      style={{ color: "rgba(225, 224, 204, 0.55)" }}
                    >
                      {meta.sub}
                    </p>
                  </div>
                </div>

                {/* Cards */}
                <div className="grid gap-4 sm:grid-cols-2">
                  {pubs.map((p) => (
                    <PubCard key={p.title} pub={p} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <p
          className="mt-16 text-xs"
          style={{ color: "rgba(225, 224, 204, 0.4)" }}
        >
          For full text or copies of any in-preparation manuscript, email{" "}
          <a
            href="mailto:furqaan.arshad@gmail.com"
            className="underline decoration-[rgba(225,224,204,0.35)]"
          >
            furqaan.arshad@gmail.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}
