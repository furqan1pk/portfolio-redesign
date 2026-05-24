export type ExperienceEntry = {
  company: string;
  role: string;
  dates: string;
  where: string;
  bullets: string[];
  stack: string[];
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "Wayfair LLC",
    role: "Machine Learning Scientist II",
    dates: "Oct 2024 — Present",
    where: "Massachusetts, USA",
    bullets: [
      "Re-architected GenAI product-tag validation pipeline — 96% cost reduction, $288K saved per 1M products",
      "Built GenAI image-evaluation pipeline for catalog cleanup; +6% accuracy, 70% cost reduction via 50-image batching",
      "Built LLMaaJ evaluation framework adopted across 4 production GenAI pipelines",
      "Migrated customer-review ML service to FastAPI with Kafka, BigQuery logging, and Arize monitoring",
    ],
    stack: ["LLMs", "GenAI", "PyTorch", "FastAPI", "Kafka", "BigQuery", "GCP"],
  },
  {
    company: "Moxon Neurorobotics Lab, UC Davis",
    role: "Machine Learning Scientist",
    dates: "Jul 2023 — Sep 2024",
    where: "Davis, CA",
    bullets: [
      "Python neural data pipelines for preprocessing, feature extraction, PCA, PSTH analysis",
      "Applied ML and signal processing to multi-session neural recordings across 100+ recording conditions",
    ],
    stack: ["Python", "scikit-learn", "Signal Processing", "MATLAB"],
  },
  {
    company: "University of California, Davis",
    role: "Graduate Student Researcher",
    dates: "Sep 2022 — Jun 2023",
    where: "Davis, CA",
    bullets: ["High-throughput neural signal processing pipelines improving experiment validation accuracy"],
    stack: ["Python", "MATLAB"],
  },
  {
    company: "Facebook Innovation Lab",
    role: "Research Scientist",
    dates: "Oct 2019 — Aug 2021",
    where: "Lahore, Pakistan",
    bullets: [
      "Multimodal ML pipelines combining wearable signals and contextual signals for health prediction",
      "Trained LSTM models for migraine prediction using time-series physiological data",
    ],
    stack: ["PyTorch", "TensorFlow", "LSTM"],
  },
  {
    company: "Nxtbase Technologies",
    role: "Research Software Developer",
    dates: "Jul 2018 — Sep 2019",
    where: "Berlin, Germany",
    bullets: ["Remote assistance AR application for HoloLens using Unity3D, WebRTC, and ARCore"],
    stack: ["Unity3D", "C#", "WebRTC"],
  },
  {
    company: "ThinkUX",
    role: "AR/VR Software Engineer",
    dates: "Jul 2016 — Jun 2018",
    where: "Remote, UK",
    bullets: ["AR/VR applications using Unity3D, ARCore, ARKit across multiple headset platforms"],
    stack: ["Unity3D", "C#", "ARKit"],
  },
];
