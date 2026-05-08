"use client";
import { motion } from "framer-motion";
import { FolderOpen, ExternalLink } from "lucide-react";

const GithubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);
import { FadeUp, StaggerGrid, AnimatedCard } from "./animations";
import Image from "next/image";

const projects = [
  {
    gradient: "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)",
    emoji: "🧪",
    type: "Open Source · 2026",
    title: "neuro-judge",
    desc: "An LLM-as-Judge framework with multi-judge consensus, cost tracking, and HTML reports. Built from production experience evaluating four GenAI pipelines.",
    tags: ["Python", "Anthropic", "Pydantic", "CLI"],
    caseStudy: "/projects/neuro-judge/",
    links: [
      { href: "/projects/neuro-judge/", icon: <ExternalLink size={13} />, label: "Case study", internal: true },
      { href: "https://github.com/furqan1pk/neuro-judge", icon: <GithubIcon />, label: "Code" },
    ],
  },
  {
    gradient: "linear-gradient(135deg, #818cf8 0%, #ec4899 100%)",
    emoji: "🤖",
    type: "Multi-Agent · 2026",
    title: "aiden-risk",
    desc: "Multi-agent insurance assistant. Splits intent classification (Haiku) and complex policy reasoning (Sonnet) across two model tiers — pays for capability only when needed.",
    tags: ["FastAPI", "React", "Anthropic", "Multi-agent"],
    caseStudy: "/projects/aiden-risk/",
    links: [
      { href: "/projects/aiden-risk/", icon: <ExternalLink size={13} />, label: "Case study", internal: true },
      { href: "https://github.com/furqan1pk/aiden-risk", icon: <GithubIcon />, label: "Code" },
    ],
  },
  {
    gradient: "linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)",
    emoji: "📊",
    type: "Vibe Coded · 2026",
    title: "ml-job-agent",
    desc: "Scrapes ML/AI listings, batch-scores each one against my resume with Claude (8 jobs per call), outputs a color-coded Excel. ~$0.30 per 200-job run.",
    tags: ["Python", "Anthropic", "Apify", "Batch inference"],
    caseStudy: "/projects/ml-job-agent/",
    links: [
      { href: "/projects/ml-job-agent/", icon: <ExternalLink size={13} />, label: "Case study", internal: true },
      { href: "https://github.com/furqan1pk/ml-job-agent", icon: <GithubIcon />, label: "Code" },
    ],
  },
  {
    gradient: "linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)",
    emoji: "✨",
    type: "GenAI · Wayfair · 2024-Present",
    title: "GenAI Product Validation Pipeline",
    desc: "Re-architected tag validation from batch prompting to whole-product reasoning. 96% cost reduction, $288K saved per 1M products. Won Favorite Cost Reduction Model at internal hackathon.",
    tags: ["LLMs", "GenAI", "FastAPI", "GCP"],
    links: [
      { href: "/writing/llm-eval-cost-reduction/", icon: <ExternalLink size={13} />, label: "Write-up", internal: true },
    ],
  },
  {
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
    emoji: "🧠",
    type: "Neuroscience · UC Davis",
    title: "Neural Decoding for Brain-Machine Interfaces",
    desc: "Python-based neural data pipelines for preprocessing, feature extraction, PCA, and PSTH analysis. Scalable workflows across 100+ recording conditions for brain-machine interfaces.",
    tags: ["Python", "scikit-learn", "MATLAB", "Signal Processing"],
    links: [],
  },
  {
    img: "/assets/img/Furqan_projects/Migraine.webp",
    type: "Health ML · 2019-2021",
    title: "MigraineAid — Early Prediction System",
    desc: "Wearable-based migraine prediction combining smartwatch biomarkers, weather, sleep, and stress data. 87% accuracy using LSTM/CNN models deployed on AWS.",
    tags: ["TensorFlow", "LSTM", "CNN", "AWS", "Spark"],
    links: [
      { href: "https://github.com/furqan1pk/MigrainePrediction", icon: <GithubIcon />, label: "Code" },
      { href: "https://drive.google.com/file/d/11-zYOJeMWRIOArxo0_N6zneF7Wg1DmHt/view?usp=sharing", icon: <ExternalLink size={13} />, label: "Paper" },
    ],
  },
  {
    img: "/assets/img/Furqan_projects/inimap_poster.png",
    type: "DARPA · Medical Devices",
    title: "INIMAP — Implantable Blood Pressure Sensor",
    desc: "DARPA-funded project developing full-implantable blood pressure monitoring sensor. Achieved 99% benchtop and 80% live subject accuracy through real-time signal processing.",
    tags: ["Python", "Signal Processing", "A/B Testing", "Power BI"],
    links: [],
  },
  {
    gradient: "linear-gradient(135deg, #f59e0b 0%, #f43f5e 100%)",
    emoji: "📊",
    type: "Data Science · NLP",
    title: "Gender Disparities in Research",
    desc: "Large-scale analysis of 173,950 academic papers examining gender disparities in research output in Pakistan. NLP-powered author classification and trend analysis.",
    tags: ["NLP", "Pandas", "Data Visualization"],
    links: [],
  },
  {
    gradient: "linear-gradient(135deg, #f43f5e 0%, #6366f1 100%)",
    emoji: "📷",
    type: "Computer Vision",
    title: "Real-Time Aerial Face Recognition",
    desc: "Surveillance system with real-time face recognition on quadcopter-mounted camera using OpenCV, Haar cascades, and LBPH for aerial person identification.",
    tags: ["OpenCV", "Python", "Raspberry Pi"],
    links: [],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      style={{ padding: "6rem 2rem", maxWidth: 1200, margin: "0 auto" }}
    >
      <FadeUp>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            fontSize: "0.75rem",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--accent-light)",
            marginBottom: "1rem",
            fontFamily: "var(--font-mono)",
          }}
        >
          <FolderOpen size={14} /> Projects
        </span>
        <h2
          style={{
            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            marginBottom: "0.75rem",
          }}
        >
          Featured work
        </h2>
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "1.05rem",
            maxWidth: 600,
            marginBottom: "3rem",
          }}
        >
          A selection of research and engineering projects spanning ML,
          neuroscience, and production AI systems.
        </p>
      </FadeUp>

      <StaggerGrid
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))",
          gap: "1.25rem",
        } as React.CSSProperties}
      >
        {projects.map((p) => (
          <AnimatedCard key={p.title}>
            <motion.div
              whileHover={{ y: -6, boxShadow: "0 24px 60px rgba(0,0,0,0.35)" }}
              transition={{ duration: 0.25 }}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                borderRadius: 16,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                cursor: "default",
              }}
            >
              {/* Image / Gradient header */}
              <div
                style={{
                  height: 180,
                  position: "relative",
                  overflow: "hidden",
                  background: p.gradient ?? "var(--bg-secondary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {p.img ? (
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    style={{ objectFit: "cover", transition: "transform 0.5s" }}
                    sizes="400px"
                  />
                ) : (
                  <span style={{ fontSize: "3rem", opacity: 0.4 }}>{p.emoji}</span>
                )}
              </div>

              {/* Body */}
              <div
                style={{
                  padding: "1.4rem",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    color: "var(--accent-light)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "0.4rem",
                  }}
                >
                  {p.type}
                </div>
                <h3
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    marginBottom: "0.5rem",
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.87rem",
                    lineHeight: 1.65,
                    flex: 1,
                  }}
                >
                  {p.desc}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.4rem",
                    marginTop: "0.9rem",
                  }}
                >
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "0.2rem 0.55rem",
                        background: "var(--accent-glow)",
                        border: "1px solid rgba(99,102,241,0.15)",
                        borderRadius: 6,
                        fontSize: "0.7rem",
                        color: "var(--accent-light)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {p.links.length > 0 && (
                  <div
                    style={{
                      display: "flex",
                      gap: "0.5rem",
                      marginTop: "0.9rem",
                    }}
                  >
                    {p.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target={("internal" in l && l.internal) ? undefined : "_blank"}
                        rel={("internal" in l && l.internal) ? undefined : "noopener noreferrer"}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.3rem",
                          padding: "0.3rem 0.75rem",
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid var(--border-color)",
                          borderRadius: 6,
                          fontSize: "0.77rem",
                          color: "var(--text-secondary)",
                          transition: "border-color 0.2s, color 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                          (e.currentTarget as HTMLElement).style.color = "var(--accent-light)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor = "var(--border-color)";
                          (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                        }}
                      >
                        {l.icon} {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatedCard>
        ))}
      </StaggerGrid>
    </section>
  );
}
