"use client";
import { motion } from "framer-motion";
import { PenLine, ArrowRight, NotebookPen } from "lucide-react";
import { FadeUp, StaggerGrid, AnimatedCard } from "./animations";

const posts = [
  {
    date: "Apr 2026",
    tag: "AI Engineering",
    title: "Building Multi-Agent Systems with Claude: Lessons from Aiden Risk",
    excerpt:
      "How I architected a cost-optimized LLM pipeline using Haiku for intent classification and Sonnet for complex reasoning — and why model routing matters more than model size.",
  },
  {
    date: "Mar 2026",
    tag: "Neuroscience",
    title: "What Neural Spike Trains Taught Me About Feature Engineering",
    excerpt:
      "The surprising parallels between decoding motor intent from brain signals and building features for time-series ML models. PCA, PSTH, and the art of dimensionality reduction.",
  },
  {
    date: "Feb 2026",
    tag: "Deep Learning",
    title: "From Wearable Sensors to Migraine Predictions: Time-Series ML in Practice",
    excerpt:
      "A practical walkthrough of building a health prediction pipeline — data collection from smartwatches, feature extraction, LSTM training, and deployment challenges at scale.",
  },
];

export default function Blog() {
  return (
    <section
      id="blog"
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
          <PenLine size={14} /> Blog &amp; Learnings
        </span>
        <h2
          style={{
            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            marginBottom: "0.75rem",
          }}
        >
          Things I&apos;m learning
        </h2>
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "1.05rem",
            maxWidth: 600,
            marginBottom: "3rem",
          }}
        >
          Notes, reflections, and deep dives from my daily learning practice.
        </p>
      </FadeUp>

      <StaggerGrid
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1.25rem",
        } as React.CSSProperties}
      >
        {posts.map((p) => (
          <AnimatedCard key={p.title}>
            <motion.div
              whileHover={{ y: -4, boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}
              transition={{ duration: 0.25 }}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                borderRadius: 16,
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                cursor: "default",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "0.75rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    color: "var(--text-muted)",
                  }}
                >
                  {p.date}
                </span>
                <span
                  style={{
                    padding: "0.15rem 0.5rem",
                    background: "var(--accent-glow)",
                    border: "1px solid rgba(99,102,241,0.15)",
                    borderRadius: 4,
                    fontSize: "0.68rem",
                    color: "var(--accent-light)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {p.tag}
                </span>
              </div>
              <h3
                style={{
                  fontSize: "1.02rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                  lineHeight: 1.4,
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.875rem",
                  flex: 1,
                  lineHeight: 1.7,
                }}
              >
                {p.excerpt}
              </p>
              <a
                href="#"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.3rem",
                  marginTop: "1rem",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  color: "var(--accent-light)",
                  transition: "gap 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.gap = "0.6rem")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.gap = "0.3rem")
                }
              >
                Read more <ArrowRight size={14} />
              </a>
            </motion.div>
          </AnimatedCard>
        ))}

        {/* Coming soon card */}
        <AnimatedCard>
          <motion.div
            whileHover={{ borderColor: "var(--accent)" }}
            transition={{ duration: 0.2 }}
            style={{
              background: "var(--bg-card)",
              border: "2px dashed var(--border-color)",
              borderRadius: 16,
              padding: "2rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              minHeight: 200,
            }}
          >
            <NotebookPen
              size={32}
              style={{ color: "var(--text-muted)", marginBottom: "1rem" }}
            />
            <h3
              style={{
                color: "var(--text-muted)",
                fontSize: "0.95rem",
                marginBottom: "0.25rem",
              }}
            >
              More posts coming soon
            </h3>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.87rem",
              }}
            >
              I write about ML, neuroscience, and building AI products. Stay tuned.
            </p>
          </motion.div>
        </AnimatedCard>
      </StaggerGrid>
    </section>
  );
}
