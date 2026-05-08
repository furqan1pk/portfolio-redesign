"use client";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { FadeUp, StaggerGrid, AnimatedCard } from "./animations";

const degrees = [
  {
    type: "M.S. Computer Science · 2021-2023",
    school: "University of California, Davis",
    focus: "Focus: Biological Decoding & Neural Interfaces",
    gpa: "GPA: 3.88 / 4.0",
  },
  {
    type: "M.S. Computer Science · 2015-2017",
    school: "Lahore University of Management Sciences",
    focus: "LUMS — Top research university in Pakistan",
    gpa: null,
  },
  {
    type: "B.S. Electrical Engineering · 2010-2014",
    school: "University of Management and Technology",
    focus: "Foundation in signals, embedded systems, and hardware",
    gpa: null,
  },
];

export default function Education() {
  return (
    <section
      id="education"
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
          <GraduationCap size={14} /> Education
        </span>
        <h2
          style={{
            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            marginBottom: "3rem",
          }}
        >
          Academic background
        </h2>
      </FadeUp>

      <StaggerGrid
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1rem",
        } as React.CSSProperties}
      >
        {degrees.map((d) => (
          <AnimatedCard key={d.school}>
            <motion.div
              whileHover={{ y: -4, borderColor: "var(--border-hover)" }}
              transition={{ duration: 0.2 }}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                borderRadius: 16,
                padding: "1.5rem",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  color: "var(--accent-light)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "0.3rem",
                }}
              >
                {d.type}
              </div>
              <h3
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  marginBottom: "0.3rem",
                }}
              >
                {d.school}
              </h3>
              <div
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.9rem",
                  marginBottom: d.gpa ? "0.3rem" : 0,
                }}
              >
                {d.focus}
              </div>
              {d.gpa && (
                <div
                  style={{
                    color: "var(--green)",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                  }}
                >
                  {d.gpa}
                </div>
              )}
            </motion.div>
          </AnimatedCard>
        ))}
      </StaggerGrid>
    </section>
  );
}
