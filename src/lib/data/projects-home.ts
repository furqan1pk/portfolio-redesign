export type Project = {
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

export const PROJECTS: Project[] = [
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
