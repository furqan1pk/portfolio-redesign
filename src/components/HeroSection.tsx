"use client";
import { HeroScrub } from "./ui/hero-scrub";
import { motion } from "framer-motion";
import { Layers, FileText } from "lucide-react";

const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const stats = [
  { number: "8+", label: "Years" },
  { number: "96%", label: "Cost cut" },
  { number: "$288K", label: "Saved/1M" },
  { number: "4", label: "Pipelines" },
];

export default function HeroSection() {
  return (
    <>
      {/* Cinematic scroll-scrub hero */}
      <HeroScrub
        frameCount={300}
        frameUrl={(i) =>
          `https://raw.githubusercontent.com/duthiljean/ferrari-hero-demo/main/${String(i + 1).padStart(4, "0")}.webp`
        }
        titleTop="Machine"
        titleBottom="Learning"
        accentHex="#1a1e35"
        bgClassName="bg-[#0c0e1a]"
      />

      {/* Info strip that appears after the scroll animation */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          padding: "5rem 2rem 3rem",
          maxWidth: 820,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {/* Status badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.4rem 1.1rem",
            background: "var(--accent-glow)",
            border: "1px solid rgba(99,102,241,0.25)",
            borderRadius: "50px",
            fontSize: "0.8rem",
            color: "var(--accent-light)",
            fontWeight: 500,
            marginBottom: "2rem",
          }}
        >
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: 7,
              height: 7,
              background: "var(--green)",
              borderRadius: "50%",
              display: "inline-block",
              boxShadow: "0 0 8px var(--green)",
            }}
          />
          Open to opportunities · ML Scientist II @ Wayfair
        </div>

        <h1
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.15,
            marginBottom: "1.2rem",
          }}
        >
          <span className="gradient-text">Scientist &amp; Engineer</span>
        </h1>

        <p
          style={{
            fontSize: "clamp(0.95rem, 1.8vw, 1.12rem)",
            color: "var(--text-secondary)",
            maxWidth: 580,
            margin: "0 auto 2.2rem",
            lineHeight: 1.8,
          }}
        >
          Building GenAI systems at scale — from LLM pipelines saving{" "}
          <strong style={{ color: "var(--accent-light)" }}>
            $288K per million products
          </strong>{" "}
          to neural decoders for brain-machine interfaces.
        </p>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "3rem",
          }}
        >
          {[
            { href: "#projects", label: "View Projects", icon: <Layers size={15} />, primary: true },
            { href: "/assets/resume/Furqan_Arshad_Resume.pdf", label: "Resume", icon: <FileText size={15} />, primary: false, target: "_blank" },
            { href: "https://github.com/furqan1pk/", label: "GitHub", icon: <GithubIcon />, primary: false, target: "_blank" },
          ].map((btn) => (
            <motion.a
              key={btn.label}
              href={btn.href}
              target={(btn as { target?: string }).target}
              rel={(btn as { target?: string }).target === "_blank" ? "noopener noreferrer" : undefined}
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                padding: "0.72rem 1.5rem",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "0.9rem",
                cursor: "pointer",
                border: btn.primary ? "none" : "1px solid var(--border-color)",
                background: btn.primary ? "var(--accent)" : "transparent",
                color: btn.primary ? "#fff" : "var(--text-secondary)",
                boxShadow: btn.primary ? "0 4px 20px rgba(99,102,241,0.3)" : "none",
              }}
            >
              {btn.icon}
              {btn.label}
            </motion.a>
          ))}
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "clamp(1.5rem, 5vw, 3rem)",
            flexWrap: "wrap",
            paddingTop: "2rem",
            borderTop: "1px solid var(--border-color)",
          }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08 }}
              style={{ textAlign: "center" }}
            >
              <div
                style={{
                  fontSize: "clamp(1.4rem, 3vw, 1.8rem)",
                  fontWeight: 800,
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "-0.02em",
                }}
              >
                {s.number}
              </div>
              <div
                style={{
                  fontSize: "0.7rem",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginTop: "0.2rem",
                }}
              >
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </>
  );
}
