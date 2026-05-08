"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Layers, FileText } from "lucide-react";

const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const stats = [
  { number: "8+", label: "Years Experience" },
  { number: "96%", label: "Cost Reduction (GenAI)" },
  { number: "$288K", label: "Saved / 1M Products" },
  { number: "4", label: "Production Pipelines" },
];

function AnimatedCounter({ target }: { target: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef(false);

  useEffect(() => {
    if (ref.current) return;
    ref.current = true;
    const num = parseFloat(target.replace(/[^0-9.]/g, ""));
    const prefix = target.match(/^\$/) ? "$" : "";
    const suffix = target.match(/[^0-9.$]$/) ? target.slice(-1) : "";
    const duration = 1200;
    const steps = 40;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * num * 10) / 10;
      setDisplay(`${prefix}${current % 1 === 0 ? current : current}${suffix}`);
      if (step >= steps) {
        setDisplay(target);
        clearInterval(interval);
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [target]);

  return <>{display}</>;
}

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });
  const bgX = useTransform(springX, [-500, 500], ["-3%", "3%"]);
  const bgY = useTransform(springY, [-500, 500], ["-3%", "3%"]);

  const handleMouse = (e: React.MouseEvent) => {
    mouseX.set(e.clientX - window.innerWidth / 2);
    mouseY.set(e.clientY - window.innerHeight / 2);
  };

  return (
    <section
      onMouseMove={handleMouse}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        padding: "8rem 2rem 4rem",
        overflow: "hidden",
      }}
    >
      {/* Parallax background glows */}
      <motion.div
        style={{ x: bgX, y: bgY, position: "absolute", inset: 0 }}
        aria-hidden
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `
              radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.14), transparent),
              radial-gradient(ellipse 60% 40% at 80% 60%, rgba(6,182,212,0.07), transparent),
              radial-gradient(ellipse 60% 40% at 20% 80%, rgba(244,63,94,0.05), transparent)
            `,
          }}
        />
      </motion.div>

      {/* Animated grid */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 50%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 50%, black, transparent)",
        }}
      />

      {/* Floating orbs */}
      {[
        { top: "20%", left: "10%", size: 300, color: "rgba(99,102,241,0.06)", delay: 0 },
        { top: "60%", right: "8%", size: 200, color: "rgba(6,182,212,0.05)", delay: 1.5 },
        { bottom: "15%", left: "30%", size: 150, color: "rgba(16,185,129,0.04)", delay: 0.8 },
      ].map((orb, i) => (
        <motion.div
          key={i}
          aria-hidden
          animate={{ y: [0, -16, 0], scale: [1, 1.05, 1] }}
          transition={{
            duration: 5 + i,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: orb.color,
            filter: "blur(60px)",
            top: (orb as { top?: string }).top,
            left: (orb as { left?: string }).left,
            right: (orb as { right?: string }).right,
            bottom: (orb as { bottom?: string }).bottom,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Content */}
      <div
        style={{
          maxWidth: 820,
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          width: "100%",
        }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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
            animate={{ opacity: [1, 0.3, 1], scale: [1, 0.9, 1] }}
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
          Open to opportunities
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: "clamp(2.8rem, 6vw, 4.8rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.04em",
            marginBottom: "1.5rem",
          }}
        >
          Machine Learning
          <br />
          <span className="gradient-text">Scientist &amp; Engineer</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: "clamp(1rem, 2vw, 1.18rem)",
            color: "var(--text-secondary)",
            maxWidth: 600,
            margin: "0 auto 2.5rem",
            lineHeight: 1.8,
          }}
        >
          ML Scientist II at Wayfair building GenAI systems at scale — from LLM
          pipelines saving <strong style={{ color: "var(--accent-light)" }}>$288K per million products</strong> to
          neural decoders for brain-machine interfaces.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "flex",
            gap: "0.75rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {[
            {
              href: "#projects",
              label: "View Projects",
              icon: <Layers size={15} />,
              primary: true,
            },
            {
              href: "/assets/resume/Furqan_Arshad_Resume.pdf",
              label: "Resume",
              icon: <FileText size={15} />,
              primary: false,
              target: "_blank",
            },
            {
              href: "https://github.com/furqan1pk/",
              label: "GitHub",
              icon: <GithubIcon />,
              primary: false,
              target: "_blank",
            },
          ].map((btn) => (
            <motion.a
              key={btn.label}
              href={btn.href}
              target={(btn as { target?: string }).target}
              rel={
                (btn as { target?: string }).target === "_blank"
                  ? "noopener noreferrer"
                  : undefined
              }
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
                border: btn.primary
                  ? "none"
                  : "1px solid var(--border-color)",
                background: btn.primary ? "var(--accent)" : "transparent",
                color: btn.primary ? "#fff" : "var(--text-secondary)",
                boxShadow: btn.primary
                  ? "0 4px 20px rgba(99,102,241,0.3)"
                  : "none",
                transition: "box-shadow 0.2s, border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                if (!btn.primary)
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border-hover)";
              }}
              onMouseLeave={(e) => {
                if (!btn.primary)
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border-color)";
              }}
            >
              {btn.icon}
              {btn.label}
            </motion.a>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "clamp(1.5rem, 5vw, 3.5rem)",
            marginTop: "4rem",
            flexWrap: "wrap",
          }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
              style={{ textAlign: "center" }}
            >
              <div
                style={{
                  fontSize: "clamp(1.4rem, 3vw, 1.9rem)",
                  fontWeight: 800,
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "-0.02em",
                }}
              >
                <AnimatedCounter target={s.number} />
              </div>
              <div
                style={{
                  fontSize: "0.72rem",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginTop: "0.25rem",
                }}
              >
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          style={{
            marginTop: "4rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.4rem",
          }}
        >
          <span
            style={{ fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}
          >
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: 1.5,
              height: 28,
              background:
                "linear-gradient(to bottom, var(--accent-light), transparent)",
              borderRadius: 2,
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
