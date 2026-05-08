"use client";
import { motion } from "framer-motion";
import { Sparkles, Brain, Activity, Server, Eye } from "lucide-react";
import { FadeUp, StaggerGrid, AnimatedCard } from "./animations";

const cards = [
  {
    icon: <Sparkles size={20} />,
    iconColor: "purple",
    title: "GenAI & LLM Systems at Scale",
    desc: "At Wayfair, I re-architected GenAI validation pipelines from tag-batch prompting to whole-product reasoning — cutting cost 96% ($288K saved per 1M products). Built LLMaaJ evaluation frameworks adopted across 4 production pipelines, and GenAI image-evaluation systems with 50-image batching reducing inference cost 70%.",
    span: 2,
  },
  {
    icon: <Brain size={20} />,
    iconColor: "green",
    title: "Neural Decoding & BMI",
    desc: "At UC Davis, built Python-based neural data pipelines for preprocessing, feature extraction, PCA, and PSTH analysis across 100+ recording conditions for brain-machine interfaces.",
    span: 1,
  },
  {
    icon: <Activity size={20} />,
    iconColor: "cyan",
    title: "Multimodal ML & Health",
    desc: "Built multimodal ML pipelines combining wearable signals and contextual data for health prediction. LSTM-based migraine prediction using time-series physiological data.",
    span: 1,
  },
  {
    icon: <Server size={20} />,
    iconColor: "amber",
    title: "Production ML Engineering",
    desc: "FastAPI + Kafka + BigQuery production stacks. Arize monitoring dashboards. Docker deployments on GCP. Migrated and productionized customer-review ML services end-to-end.",
    span: 1,
  },
  {
    icon: <Eye size={20} />,
    iconColor: "rose",
    title: "Computer Vision & AR/VR",
    desc: "Image representation systems, catalog cleanup pipelines, and 3+ years building AR/VR apps for HoloLens, Quest, and Vive using Unity3D across multiple platforms.",
    span: 1,
  },
];

const iconColors: Record<string, { bg: string; color: string }> = {
  purple: { bg: "var(--accent-glow)", color: "var(--accent-light)" },
  green: { bg: "var(--green-glow)", color: "var(--green)" },
  cyan: { bg: "rgba(6,182,212,0.15)", color: "var(--cyan)" },
  amber: { bg: "rgba(245,158,11,0.15)", color: "var(--amber)" },
  rose: { bg: "rgba(244,63,94,0.15)", color: "var(--rose)" },
};

export default function About() {
  return (
    <section
      id="about"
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
          <Sparkles size={14} /> About
        </span>
        <h2
          style={{
            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            marginBottom: "1rem",
          }}
        >
          From GenAI at scale to
          <br />
          neural decoding
        </h2>
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "1.05rem",
            maxWidth: 600,
            marginBottom: "3rem",
          }}
        >
          ML Scientist shipping production GenAI systems at Wayfair. Background
          spanning LLMs, neuroscience, computer vision, and AR/VR.
        </p>
      </FadeUp>

      <StaggerGrid
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1rem",
        } as React.CSSProperties}
        className="bento-grid"
      >
        {cards.map((card) => (
          <AnimatedCard
            key={card.title}
            style={{
              gridColumn: `span ${card.span}`,
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: 16,
              padding: "1.5rem",
              cursor: "default",
            } as React.CSSProperties}
          >
            <motion.div
              whileHover={{ y: -4, borderColor: "var(--border-hover)" }}
              transition={{ duration: 0.2 }}
              style={{ height: "100%" }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 10,
                  marginBottom: "1rem",
                  background: iconColors[card.iconColor].bg,
                  color: iconColors[card.iconColor].color,
                }}
              >
                {card.icon}
              </div>
              <h3
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {card.title}
              </h3>
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.88rem",
                  lineHeight: 1.6,
                }}
              >
                {card.desc}
              </p>
            </motion.div>
          </AnimatedCard>
        ))}
      </StaggerGrid>

      <style>{`
        @media (max-width: 768px) {
          .bento-grid { grid-template-columns: 1fr !important; }
          .bento-grid > div { grid-column: span 1 !important; }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .bento-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .bento-grid > div[style*="span 2"] { grid-column: span 2 !important; }
        }
      `}</style>
    </section>
  );
}
