export type Pub = {
  title: string;
  /** Authors as an array. Wrap your own surname in `**...**` to bold it. */
  authors: string;
  venue: string;
  year: string;
  status: string;
  link?: string;
};

export const PUBS: Pub[] = [
  {
    title: "Evaluation of Plant-Based Indoor Air Purification in Urban Environments in Pakistan",
    authors: "Abubakar, Yusuf, Saghir, Ahmad, Awais, Khan, **Arshad**, Ali, Khalid, Nazir",
    venue: "Springer Nature — Discover Atmosphere",
    year: "2026",
    status: "Published",
    link: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6581360",
  },
  {
    title: "Remote Sensing of Urban Structure and Vegetation Effects on Atmospheric Pollutants",
    authors: "Nazir, **Arshad**, et al.",
    venue: "IEEE IGARSS 2026 (Manuscript #2186)",
    year: "2026",
    status: "Accepted",
  },
  {
    title: "Role of Sensory and Motor Local Field Potentials in the Encoding of Time Interval During a Voluntary Motor Timing Task",
    authors: "Ghodrati, Lebedev, **Arshad**, Morelli, Moxon",
    venue: "IEEE EMBS NER 2025",
    year: "2025",
    status: "Accepted (poster)",
  },
  {
    title: "PET-Guided Adaptive Radiotherapy in Metastatic NSCLC",
    authors: "Yaseen, Hippe, Gennari, **Arshad**, Bowen",
    venue: "UW Institute for Medical Data Science (IMDS) Symposium",
    year: "2026",
    status: "Poster + oral presentation",
  },
  {
    title: "Multiscale Treatment Response Prediction with Calibrated Uncertainty for PET-Guided Adaptive Radiotherapy in Metastatic NSCLC",
    authors: "Yaseen, Hippe, Gennari, **Arshad**, Bowen",
    venue: "RSNA 2026",
    year: "2026",
    status: "Submitted",
  },
  {
    title: "LiveDliver & HepOrganizer: A Digital No to Hepatitis in Pakistan",
    authors: "Abdul Ghafoor M., et al. (incl. **Arshad**)",
    venue: "ACM CHI EA",
    year: "2017",
    status: "Published",
    link: "https://dl.acm.org/doi/10.1145/3027063.3053241",
  },
];
