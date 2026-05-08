import type { Metadata } from "next";
import NeuralCanvas from "@/components/v2/NeuralCanvas";
import ProjectThumb, { type ThumbKind } from "@/components/v2/ProjectThumb";
import V2Effects from "@/components/v2/V2Effects";
import "./v2.css";

export const metadata: Metadata = {
  title: "Furqan Arshad — ML Scientist",
  description:
    "I build GenAI systems at scale and neural decoders for brain–machine interfaces. Eight years moving research-grade ideas into production.",
};

type Project = {
  num: string;
  meta: string;
  title: React.ReactNode;
  desc: React.ReactNode;
  tags: string[];
  thumb: ThumbKind;
};

const projects: Project[] = [
  {
    num: "01",
    meta: "GenAI · Wayfair · 2024 → now",
    title: (
      <>
        GenAI Product Validation <em>Pipeline</em>
      </>
    ),
    desc: (
      <>
        Re-architected tag validation from batch prompting to whole-product
        reasoning.{" "}
        <b>96% cost reduction, $288K saved per 1M products.</b> Won Favorite
        Cost Reduction Model at internal hackathon.
      </>
    ),
    tags: ["LLMs", "GenAI", "FastAPI", "GCP"],
    thumb: "grid",
  },
  {
    num: "02",
    meta: "ML Engineering · Wayfair",
    title: (
      <>
        LLMaaJ Evaluation <em>Framework</em>
      </>
    ),
    desc: (
      <>
        LLM-as-a-Judge framework for systematic model quality assessment.{" "}
        <b>Adopted across 4 production GenAI pipelines</b> at Wayfair for
        benchmarking.
      </>
    ),
    tags: ["LLMaaJ", "Arize", "BigQuery", "Python"],
    thumb: "bars",
  },
  {
    num: "03",
    meta: "Neuroscience · UC Davis",
    title: (
      <>
        Neural Decoding for <em>BMI</em>
      </>
    ),
    desc: (
      <>
        Python pipelines for preprocessing, feature extraction, PCA, and PSTH
        analysis across <b>100+ recording conditions</b>. Translating spike
        trains to motor intent.
      </>
    ),
    tags: ["Python", "scikit-learn", "DSP", "MATLAB"],
    thumb: "spikes",
  },
  {
    num: "04",
    meta: "Health ML · 2019 – 2021",
    title: (
      <>
        MigraineAid — <em>early prediction</em>
      </>
    ),
    desc: (
      <>
        Wearable-based migraine prediction combining smartwatch biomarkers,
        weather, sleep, and stress signals. <b>87% accuracy</b> via LSTM/CNN
        models deployed on AWS.
      </>
    ),
    tags: ["TensorFlow", "LSTM", "CNN", "AWS"],
    thumb: "wave",
  },
  {
    num: "05",
    meta: "Medical Devices · DARPA",
    title: (
      <>
        INIMAP — implantable <em>BP sensor</em>
      </>
    ),
    desc: (
      <>
        DARPA-funded fully-implantable blood-pressure monitor.{" "}
        <b>99% benchtop, 80% live-subject accuracy</b> via real-time DSP
        pipeline.
      </>
    ),
    tags: ["DSP", "C/C++", "Embedded"],
    thumb: "pulse",
  },
  {
    num: "06",
    meta: "NLP · Data Science",
    title: (
      <>
        Gender Disparities in <em>Research Output</em>
      </>
    ),
    desc: (
      <>
        Large-scale NLP analysis of <b>173,950 academic papers</b> examining
        structural disparities in research production.
      </>
    ),
    tags: ["NLP", "Pandas", "Statistics"],
    thumb: "dots",
  },
];

const experience = [
  { yr: "2024 — now", co: "Wayfair", role: "ML Scientist II · Boston, MA" },
  { yr: "2023 — 2024", co: "Moxon Neurorobotics Lab, UC Davis", role: "ML Scientist · Davis, CA" },
  { yr: "2022 — 2023", co: "UC Davis", role: "Graduate Student Researcher" },
  { yr: "2019 — 2021", co: "Facebook Innovation Lab", role: "Research Scientist · Lahore, PK" },
  { yr: "2018 — 2019", co: "Nxtbase Technologies", role: "Research Software Developer · Berlin, DE" },
  { yr: "2016 — 2018", co: "ThinkUX", role: "AR/VR Software Engineer · Remote, UK" },
];

const skills = [
  {
    h: "GenAI & LLMs",
    items: ["LLMs", "RAG", "Agents", "LLMaaJ", "Multimodal", "Fine-tuning"],
  },
  {
    h: "Machine Learning",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "NLP", "CV", "Time-Series", "DSP"],
  },
  {
    h: "Languages",
    items: ["Python", "SQL", "C/C++", "MATLAB", "C#"],
  },
  {
    h: "Systems & Infra",
    items: ["FastAPI", "Kafka", "BigQuery", "Docker", "GCP", "AWS", "Arize"],
  },
];

export default function V2Page() {
  return (
    <div className="v2-page">
      <V2Effects />

      <nav className="v2-nav" id="v2-nav">
        <div className="brand">
          <span className="num">01 /</span> Furqan Arshad
        </div>
        <ul>
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <header className="v2-hero">
        <NeuralCanvas />
        <div className="hero-content">
          <div className="hero-tag">
            <span className="pip"></span>
            Open to opportunities · ML Scientist II @ Wayfair
          </div>
          <h1>
            Spike trains
            <br />
            to <em>large&nbsp;language models</em>.
          </h1>
          <p className="hero-sub">
            I build <b>GenAI systems at scale</b> and{" "}
            <b>neural decoders for brain–machine interfaces</b>. Eight years
            moving research-grade ideas into production.
          </p>
          <div className="hero-cta">
            <a className="v2-btn primary" href="#work">
              Selected work →
            </a>
            <a
              className="v2-btn"
              href="/assets/resume/Furqan_Arshad_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </div>
        </div>
        <div className="scroll-hint">
          <span>scroll</span>
          <div className="line"></div>
        </div>
      </header>

      {/* METRICS */}
      <section
        className="v2-section"
        style={{ paddingTop: 60, paddingBottom: 60 }}
      >
        <div className="metrics r">
          <div className="metric">
            <div className="metric-num">8+</div>
            <div className="metric-lbl">Years shipping ML</div>
          </div>
          <div className="metric">
            <div className="metric-num">96%</div>
            <div className="metric-lbl">Inference cost cut</div>
          </div>
          <div className="metric">
            <div className="metric-num">$288K</div>
            <div className="metric-lbl">Saved per 1M products</div>
          </div>
          <div className="metric">
            <div className="metric-num">4</div>
            <div className="metric-lbl">Production GenAI pipelines</div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="v2-section projects">
        <div className="r">
          <div className="eyebrow">§ 02 — Selected Work</div>
          <h2>
            Six projects, in order of <em>impact</em>.
          </h2>
          <p className="lede">
            Production systems and research artifacts spanning LLMs, neural
            decoding, multimodal health, and computer vision.
          </p>
        </div>

        <div className="proj-list">
          {projects.map((p) => (
            <a key={p.num} className="proj r" href="#">
              <div className="proj-num">{p.num}</div>
              <div className="proj-body">
                <div className="proj-meta">{p.meta}</div>
                <h3 className="proj-title">{p.title}</h3>
                <p className="proj-desc">{p.desc}</p>
                <div className="proj-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="v2-tag">{t}</span>
                  ))}
                </div>
              </div>
              <div className="proj-thumb">
                <ProjectThumb kind={p.thumb} />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="v2-section">
        <div className="r">
          <div className="eyebrow">§ 03 — About</div>
          <h2>
            From <em>genAI at scale</em> to neural decoding.
          </h2>
        </div>
        <div className="about" style={{ marginTop: 64 }}>
          <div className="about-copy r">
            <p>
              I&apos;m a Machine Learning Scientist at <b>Wayfair</b> shipping
              production GenAI systems — most recently re-architecting tag
              validation into whole-product reasoning, cutting LLM cost by{" "}
              <b>96%</b>.
            </p>
            <p>
              Before that, I built neural-decoding pipelines at <b>UC Davis</b>{" "}
              for brain–machine interfaces, multimodal health-prediction
              systems, and AR/VR applications across{" "}
              <b>three continents and four industries</b>.
            </p>
            <p>
              The thread is the same: take messy biological or generative
              signal, find the structure, ship the system.
            </p>
          </div>
          <div className="about-stack r">
            <div className="stack-row">
              <span className="k">Now</span>
              <span className="v">Boston, MA · ML Scientist II, Wayfair</span>
            </div>
            <div className="stack-row">
              <span className="k">Stack</span>
              <span className="v">
                Python · PyTorch · LLMs · FastAPI · Kafka · GCP
              </span>
            </div>
            <div className="stack-row">
              <span className="k">Studied</span>
              <span className="v">UC Davis — MS Neuroscience &amp; Behavior</span>
            </div>
            <div className="stack-row">
              <span className="k">Reading</span>
              <span className="v">
                Anthropic interp papers · transformer mech-interp
              </span>
            </div>
            <div className="stack-row">
              <span className="k">Open to</span>
              <span className="v">Research · ML Eng · Founding roles</span>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="v2-section">
        <div className="r">
          <div className="eyebrow">§ 04 — Experience</div>
          <h2>
            Where I&apos;ve <em>contributed</em>.
          </h2>
        </div>
        <div className="exp-list">
          {experience.map((e) => (
            <a key={e.yr} className="exp r" href="#">
              <div className="exp-yr">{e.yr}</div>
              <div>
                <div className="exp-co">{e.co}</div>
                <div className="exp-role">{e.role}</div>
              </div>
              <div className="exp-arrow">→</div>
            </a>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="v2-section">
        <div className="r">
          <div className="eyebrow">§ 05 — Toolkit</div>
          <h2>
            Tools I <em>actually</em> use.
          </h2>
        </div>
        <div className="skills-grid r">
          {skills.map((s) => (
            <div key={s.h} className="skill-cell">
              <h4>{s.h}</h4>
              <div className="items">
                {s.items.map((it) => (
                  <span key={it} className="v2-tag">{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="v2-section contact">
        <div className="r">
          <div
            className="eyebrow"
            style={{ justifyContent: "center" }}
          >
            § 06 — Contact
          </div>
          <h2>
            Let&apos;s build something <em>worth shipping</em>.
          </h2>
          <p className="lede">
            Open to research, ML engineering, and founding roles. The inbox is
            read.
          </p>
          <div className="contact-row">
            <a
              className="v2-btn primary"
              href="mailto:furqaan.arshad@gmail.com"
            >
              furqaan.arshad@gmail.com →
            </a>
            <a
              className="v2-btn"
              href="https://github.com/furqan1pk"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="v2-btn"
              href="https://www.linkedin.com/in/furqaanarshad/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
          <div className="contact-meta">
            <span>Boston, MA</span>
            <span className="dot"></span>
            <span>(279) 386-8580</span>
            <span className="dot"></span>
            <span>UTC−5</span>
          </div>
        </div>
      </section>

      <footer className="v2-footer">
        <span>© 2026 Furqan Arshad</span>
        <span>Crafted in HTML · the network is the message</span>
      </footer>
    </div>
  );
}
