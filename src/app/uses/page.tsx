import Link from "next/link";

export const metadata = {
  title: "Uses",
  description: "Tools, languages, and AI gear I reach for daily.",
};

type Group = { heading: string; items: { name: string; note: string }[] };

const groups: Group[] = [
  {
    heading: "Editor / IDE",
    items: [
      { name: "VS Code", note: "Daily driver. Customized ~/.vscode for ML work." },
      { name: "Claude Code", note: "Primary agent for non-trivial work — multi-file edits, refactors, building features." },
      { name: "Cursor", note: "Reach for it when I want fast inline edits." },
    ],
  },
  {
    heading: "Languages",
    items: [
      { name: "Python", note: "Day-job. Backend, ML, data, glue." },
      { name: "TypeScript", note: "Whenever there's a UI involved. Next.js + React." },
      { name: "SQL", note: "BigQuery dialect at work, Postgres at home." },
    ],
  },
  {
    heading: "AI tools",
    items: [
      { name: "Claude (Sonnet 4.6)", note: "Default model for engineering work — best speed/quality ratio I've found." },
      { name: "Claude (Opus 4.7)", note: "Reserved for hard reasoning tasks — code archaeology, gnarly debugging." },
      { name: "Anthropic API", note: "Direct from Python for prototyping and production tools." },
      { name: "GPT-5", note: "Occasional second opinion on technical writing." },
    ],
  },
  {
    heading: "ML stack",
    items: [
      { name: "PyTorch", note: "Default deep-learning framework." },
      { name: "Hugging Face Transformers", note: "When I need pretrained anything." },
      { name: "scikit-learn", note: "For everything that does not need a GPU." },
      { name: "Arize", note: "Production ML monitoring at work." },
    ],
  },
  {
    heading: "Infra",
    items: [
      { name: "FastAPI", note: "Python services. Pairs nicely with Pydantic + uvicorn." },
      { name: "Docker", note: "Local + production." },
      { name: "GCP", note: "Cloud at work — BigQuery, GKE, Cloud Run." },
      { name: "Kafka", note: "Event streaming for ML services." },
    ],
  },
  {
    heading: "Frontend",
    items: [
      { name: "Next.js", note: "App Router on the static-export path. This site." },
      { name: "Tailwind CSS", note: "v4 in this project. CSS-first config." },
      { name: "Framer Motion", note: "Reach-for animation library." },
    ],
  },
  {
    heading: "Writing / notes",
    items: [
      { name: "Obsidian", note: "Personal lab notebook + post drafts." },
      { name: "Apple Notes", note: "Quick capture on phone." },
    ],
  },
  {
    heading: "Hardware",
    items: [
      { name: "MacBook Pro M3", note: "Daily driver. 18 GB RAM." },
      { name: "External 27\" 4K display", note: "Work-from-home setup." },
    ],
  },
];

export default function Uses() {
  return (
    <main className="min-h-screen bg-[var(--qd-paper)] px-6 py-20 text-[#f0f0f8]">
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
            style={{ color: "var(--qd-ink)" }}
          >
            Uses
          </h1>
          <p
            className="mt-4 max-w-xl text-base"
            style={{ color: "var(--qd-ink-2)" }}
          >
            Tools, languages, and AI gear I reach for daily. Inspired by the{" "}
            <a
              href="https://uses.tech/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{ textDecorationColor: "rgba(225, 224, 204, 0.35)" }}
            >
              uses.tech
            </a>{" "}
            convention.
          </p>
        </header>

        <div className="space-y-12">
          {groups.map((g) => (
            <section key={g.heading}>
              <h2
                className="mb-4 text-[10px] uppercase tracking-[0.18em]"
                style={{ color: "rgba(225, 224, 204, 0.5)" }}
              >
                {g.heading}
              </h2>
              <dl className="space-y-3">
                {g.items.map((it) => (
                  <div
                    key={it.name}
                    className="grid grid-cols-1 gap-1 sm:grid-cols-[180px_1fr] sm:gap-6"
                  >
                    <dt className="font-medium" style={{ color: "var(--qd-ink)" }}>
                      {it.name}
                    </dt>
                    <dd style={{ color: "rgba(225, 224, 204, 0.7)" }}>
                      {it.note}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>

        <p
          className="mt-16 text-xs"
          style={{ color: "var(--qd-ink-3)" }}
        >
          Last updated 2026-05-08.
        </p>
      </div>
    </main>
  );
}
