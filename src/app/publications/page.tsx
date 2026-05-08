import Link from "next/link";

export const metadata = {
  title: "Publications",
  description:
    "Research output across neural decoding, atmospheric science, and applied ML.",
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

type Pub = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  status: Status;
  link?: string;
  note?: string;
};

const publications: Pub[] = [
  {
    title:
      "Multiscale Treatment Response Prediction with Calibrated Uncertainty for PET-Guided Adaptive Radiotherapy in Metastatic NSCLC",
    authors:
      "Faisal Yaseen, Daniel S. Hippe, Furqan Arshad, John Gennari, Stephen R. Bowen",
    venue:
      "RSNA 2026 — Radiological Society of North America Annual Meeting (Scientific Presentations)",
    year: "2026",
    status: "Abstract submitted",
    note:
      "Conformal-prediction framework for voxel-level PET response prediction (PET-BRIGHT, n=29; 97 lesions; 199K voxels). Variance-adaptive intervals (VarCP) cut interval width 8–10% at 90% coverage vs. fixed-width baselines.",
  },
  {
    title:
      "Role of Sensory and Motor Local Field Potentials in the Encoding of Time Interval During a Voluntary Motor Timing Task",
    authors:
      "Mohammad Taghi Ghodrati, Kristina Lebedev, Furqan Arshad, Ryan Morelli, Karen Moxon",
    venue:
      "12th International IEEE EMBS Conference on Neural Engineering (NER 2025), San Diego",
    year: "2025",
    status: "In preparation",
    note: "Poster presented at NER 2025. Full manuscript under writing.",
  },
  {
    title:
      "Evaluation of plant-based indoor air purification in urban environments in Pakistan",
    authors: "Usman Nazir, Furqan Arshad, et al.",
    venue: "Springer Nature — Discover Atmosphere",
    year: "2026",
    status: "Under peer review",
    note: "5 reviewers accepted; 1 reviewer report received.",
  },
  {
    title:
      "Remote Sensing of Urban Structure and Vegetation Effects on Atmospheric Pollutants",
    authors: "Usman Nazir, Furqan Arshad, et al.",
    venue: "IGARSS 2026 — IEEE International Geoscience and Remote Sensing Symposium",
    year: "2026",
    status: "Accepted",
  },
  {
    // TODO(furqan): replace with the exact AQI paper title + venue
    title: "Urban air-quality assessment in Pakistan",
    authors: "Usman Nazir, Furqan Arshad, et al.",
    venue: "AQI journal (revised manuscript submitted)",
    year: "2026",
    status: "Accepted (minor revisions)",
  },
  {
    // TODO(furqan): drop the SSRN paper title in here
    title: "Air-quality preprint (Lancet collection on SSRN)",
    authors: "Usman Nazir, Furqan Arshad, et al.",
    venue: "SSRN — The Lancet preprint collection",
    year: "2026",
    status: "Preprint",
    link: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6581360",
  },
  {
    title:
      "INIMAP: Implantable Blood Pressure Monitoring Sensor for Long-Term In-Vivo Use",
    authors: "Furqan Arshad, et al.",
    venue: "DARPA-funded research — manuscript draft ready",
    year: "2024",
    status: "Draft",
    note:
      "Abstract written. Achieved 99% benchtop and 80% live-subject accuracy in preliminary testing.",
  },
  {
    title:
      "Gender Disparities in High-Quality Research of Pakistan",
    authors: "Furqan Arshad, et al.",
    venue: "Working draft (1947–2020 bibliometric analysis)",
    year: "2023",
    status: "Draft",
    note:
      "Large-scale analysis of 173,950 academic papers using NLP-based author classification (Namsor API).",
  },
  {
    title:
      "LiveDliver & HepOrganizer: A Digital No to Hepatitis in Pakistan",
    authors: "Abdul Ghafoor, M., et al. (incl. Furqan Arshad)",
    venue: "ACM CHI EA",
    year: "2017",
    status: "Published",
  },
];

// Order: most active first, oldest last.
const STATUS_ORDER: Record<Status, number> = {
  "Under peer review": 0,
  "Abstract submitted": 1,
  "Accepted (minor revisions)": 2,
  Accepted: 3,
  Preprint: 4,
  "In preparation": 5,
  Draft: 6,
  Published: 7,
};

function statusColor(s: Status) {
  switch (s) {
    case "Under peer review":
    case "Abstract submitted":
    case "Accepted (minor revisions)":
    case "Accepted":
      return "rgba(255, 220, 100, 0.95)"; // warm — in-flight
    case "Preprint":
    case "Published":
      return "rgba(120, 230, 180, 0.95)"; // green — out the door
    case "In preparation":
    case "Draft":
      return "rgba(225, 224, 204, 0.55)"; // muted — pre-submission
  }
}

const sorted = [...publications].sort((a, b) => {
  const s = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
  if (s !== 0) return s;
  return Number(b.year) - Number(a.year);
});

export default function Publications() {
  return (
    <main className="min-h-screen bg-[#0c0e1a] px-6 py-20 text-[#f0f0f8]">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-xs tracking-widest"
          style={{ color: "rgba(225, 224, 204, 0.6)" }}
        >
          ← Home
        </Link>

        <header className="mt-6 mb-14">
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
            Research output across neural decoding, atmospheric science, and
            applied ML — published, in peer review, and in writing.
          </p>
        </header>

        <ul className="space-y-10">
          {sorted.map((p) => (
            <li
              key={p.title}
              className="border-b pb-10"
              style={{ borderColor: "rgba(225, 224, 204, 0.08)" }}
            >
              <div className="flex items-baseline justify-between gap-6">
                <span
                  className="text-[10px] uppercase tracking-[0.18em]"
                  style={{ color: statusColor(p.status) }}
                >
                  {p.status}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "rgba(225, 224, 204, 0.45)" }}
                >
                  {p.year}
                </span>
              </div>
              <h2
                className="mt-2 text-xl font-medium leading-snug tracking-tight"
                style={{ color: "#E1E0CC" }}
              >
                {p.link ? (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                    style={{ textDecorationColor: "rgba(225, 224, 204, 0.3)" }}
                  >
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
              </h2>
              <p
                className="mt-2 text-sm"
                style={{ color: "rgba(225, 224, 204, 0.65)" }}
              >
                {p.authors}
              </p>
              <p
                className="mt-1 text-sm italic"
                style={{ color: "rgba(225, 224, 204, 0.5)" }}
              >
                {p.venue}
              </p>
              {p.note && (
                <p
                  className="mt-3 text-sm"
                  style={{ color: "rgba(225, 224, 204, 0.55)" }}
                >
                  {p.note}
                </p>
              )}
            </li>
          ))}
        </ul>

        <p
          className="mt-12 text-xs"
          style={{ color: "rgba(225, 224, 204, 0.4)" }}
        >
          For full text or copies of any in-preparation manuscript, email{" "}
          <a
            href="mailto:furqaan.arshad@gmail.com"
            className="underline"
            style={{ textDecorationColor: "rgba(225, 224, 204, 0.35)" }}
          >
            furqaan.arshad@gmail.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}
