"use client";
import { motion } from "framer-motion";
import { Sparkles, Brain, Code2, Server, Eye, FlaskConical } from "lucide-react";
import { FadeUp, StaggerGrid, AnimatedCard } from "./animations";

const categories = [
  {
    icon: <Sparkles size={18} />,
    color: "var(--accent-light)",
    title: "Generative AI",
    items: ["LLMs", "GenAI", "Multimodal ML", "RAG", "Agents", "LLMaaJ", "Diffusion Models", "Prompt Optimization", "Fine-tuning", "Inference Optimization"],
  },
  {
    icon: <Brain size={18} />,
    color: "var(--green)",
    title: "Machine Learning",
    items: ["PyTorch", "TensorFlow", "Keras", "scikit-learn", "NLP", "Computer Vision", "Time-Series", "Signal Processing", "Feature Engineering", "Classification"],
  },
  {
    icon: <Code2 size={18} />,
    color: "var(--cyan)",
    title: "Programming",
    items: ["Python", "SQL", "C/C++", "MATLAB", "NumPy", "Pandas", "C#"],
  },
  {
    icon: <Server size={18} />,
    color: "var(--amber)",
    title: "Systems & Infrastructure",
    items: ["FastAPI", "Kafka", "BigQuery", "Docker", "GCP", "Arize", "Git", "Jupyter", "MySQL", "Firebase"],
  },
  {
    icon: <Eye size={18} />,
    color: "var(--rose)",
    title: "Computer Vision & AR/VR",
    items: ["OpenCV", "Unity3D", "ARCore / ARKit", "WebRTC", "HoloLens"],
  },
  {
    icon: <FlaskConical size={18} />,
    color: "var(--green)",
    title: "Methods",
    items: ["Experimental Design", "A/B Testing", "Reinforcement Learning", "Quantization", "Model Compression", "R&D"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "6rem 2rem",
        maxWidth: 1200,
        margin: "0 auto",
        background: `linear-gradient(180deg, transparent, rgba(20,23,38,0.4) 30%, rgba(20,23,38,0.4) 70%, transparent)`,
      }}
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
          <Sparkles size={14} /> Skills
        </span>
        <h2
          style={{
            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            marginBottom: "3rem",
          }}
        >
          Technical toolkit
        </h2>
      </FadeUp>

      <StaggerGrid
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1rem",
        } as React.CSSProperties}
      >
        {categories.map((cat) => (
          <AnimatedCard key={cat.title}>
            <motion.div
              whileHover={{ borderColor: "var(--border-hover)", y: -2 }}
              transition={{ duration: 0.2 }}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                borderRadius: 16,
                padding: "1.5rem",
              }}
            >
              <h3
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  marginBottom: "1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  color: cat.color,
                }}
              >
                {cat.icon}
                <span style={{ color: "var(--text-primary)" }}>{cat.title}</span>
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                {cat.items.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{
                      borderColor: "var(--accent)",
                      color: "var(--accent-light)",
                      background: "var(--accent-glow)",
                    }}
                    style={{
                      padding: "0.3rem 0.7rem",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--border-color)",
                      borderRadius: 8,
                      fontSize: "0.8rem",
                      color: "var(--text-secondary)",
                      cursor: "default",
                      transition: "all 0.15s",
                    }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </AnimatedCard>
        ))}
      </StaggerGrid>
    </section>
  );
}
