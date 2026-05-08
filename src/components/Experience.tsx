"use client";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { FadeUp } from "./animations";
import { useRef } from "react";
import { useInView } from "framer-motion";

const jobs = [
  {
    date: "Oct 2024 — Present · Massachusetts, USA",
    company: "Wayfair LLC",
    role: "Machine Learning Scientist II",
    bullets: [
      "Re-architected GenAI product-tag validation pipeline from tag-batch prompting to whole-product reasoning; reduced cost 96% ($288K saved per 1M products)",
      "Won Favorite Cost Reduction Model in internal hackathon for business impact",
      "Built GenAI image-evaluation pipeline for catalog cleanup; +6% accuracy, 70% cost reduction via 50-image batching",
      "Productionized product image representation checker improving duplicate-candidate precision and reducing offshore review workload ~40%",
      "Built LLMaaJ evaluation framework adopted across 4 production GenAI pipelines",
      "Migrated customer-review ML service to FastAPI with Kafka, BigQuery logging, and Arize monitoring",
    ],
    tags: ["LLMs", "GenAI", "PyTorch", "FastAPI", "Kafka", "BigQuery", "GCP", "Docker", "Arize"],
  },
  {
    date: "Jul 2023 — Sep 2024 · Davis, CA",
    company: "Moxon Neurorobotics Lab, UC Davis",
    role: "Machine Learning Scientist",
    bullets: [
      "Developed Python-based neural data pipelines for preprocessing, feature extraction, PCA, and PSTH analysis",
      "Applied ML and signal processing to multi-session neural recordings across behavioral tasks",
      "Built scalable experimental workflows supporting benchmarking across 100+ recording conditions",
    ],
    tags: ["Python", "scikit-learn", "Signal Processing", "PCA", "PSTH", "MATLAB"],
  },
  {
    date: "Sep 2022 — Jun 2023 · Davis, CA",
    company: "University of California, Davis",
    role: "Graduate Student Researcher",
    bullets: [
      "Built high-throughput neural signal processing pipelines improving experiment validation accuracy",
      "Coordinated annotation workflows and presented research to technical and non-technical audiences",
    ],
    tags: ["Python", "MATLAB", "Signal Processing"],
  },
  {
    date: "Oct 2019 — Aug 2021 · Lahore, Pakistan",
    company: "Facebook Innovation Lab",
    role: "Research Scientist",
    bullets: [
      "Developed multimodal ML pipelines combining wearable signals and contextual signals for health prediction",
      "Trained LSTM models for migraine prediction using time-series physiological data",
    ],
    tags: ["PyTorch", "TensorFlow", "LSTM", "Time-Series"],
  },
  {
    date: "Jul 2018 — Sep 2019 · Berlin, Germany",
    company: "Nxtbase Technologies",
    role: "Research Software Developer",
    bullets: [
      "Developed remote assistance AR application for HoloLens using Unity3D, WebRTC, and ARCore",
    ],
    tags: ["Unity3D", "C#", "WebRTC", "ARCore"],
  },
  {
    date: "Jul 2016 — Jun 2018 · Remote, UK",
    company: "ThinkUX",
    role: "AR/VR Software Engineer",
    bullets: [
      "Built AR/VR applications using Unity3D, ARCore, and ARKit across multiple headset platforms",
    ],
    tags: ["Unity3D", "C#", "ARKit"],
  },
];

function TimelineItem({ job, index }: { job: (typeof jobs)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: "relative", paddingLeft: "2.5rem", marginBottom: "2.5rem" }}
    >
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: index * 0.08 + 0.2, type: "spring", stiffness: 300 }}
        style={{
          position: "absolute",
          left: -6,
          top: 6,
          width: 13,
          height: 13,
          background: "var(--accent)",
          borderRadius: "50%",
          border: "3px solid var(--bg-primary)",
          boxShadow: "0 0 0 3px var(--accent-glow)",
        }}
      />

      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          color: "var(--accent-light)",
          marginBottom: "0.5rem",
        }}
      >
        {job.date}
      </div>

      <motion.div
        whileHover={{ x: 4, borderColor: "var(--border-hover)" }}
        transition={{ duration: 0.2 }}
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-color)",
          borderRadius: 16,
          padding: "1.5rem",
        }}
      >
        <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.2rem" }}>
          {job.company}
        </h3>
        <div
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.9rem",
            marginBottom: "0.8rem",
          }}
        >
          {job.role}
        </div>
        <ul style={{ listStyle: "none" }}>
          {job.bullets.map((b, i) => (
            <li
              key={i}
              style={{
                position: "relative",
                paddingLeft: "1.2rem",
                color: "var(--text-secondary)",
                fontSize: "0.875rem",
                marginBottom: "0.45rem",
                lineHeight: 1.6,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: "0.6rem",
                  width: 4,
                  height: 4,
                  background: "var(--accent)",
                  borderRadius: "50%",
                  display: "inline-block",
                }}
              />
              {b}
            </li>
          ))}
        </ul>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.4rem",
            marginTop: "1rem",
          }}
        >
          {job.tags.map((t) => (
            <span
              key={t}
              style={{
                padding: "0.2rem 0.6rem",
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
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      style={{
        padding: "6rem 2rem",
        maxWidth: 1200,
        margin: "0 auto",
        background: `linear-gradient(180deg, transparent, rgba(20,23,38,0.5) 30%, rgba(20,23,38,0.5) 70%, transparent)`,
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
          <Briefcase size={14} /> Experience
        </span>
        <h2
          style={{
            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            marginBottom: "3rem",
          }}
        >
          Where I&apos;ve contributed
        </h2>
      </FadeUp>

      {/* Timeline */}
      <div
        style={{
          position: "relative",
          maxWidth: 800,
        }}
      >
        {/* Vertical line */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 2,
            background:
              "linear-gradient(to bottom, var(--accent), var(--cyan), transparent)",
          }}
        />
        {jobs.map((job, i) => (
          <TimelineItem key={job.company + job.date} job={job} index={i} />
        ))}
      </div>
    </section>
  );
}
