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
  { title: "Multiscale Treatment Response Prediction with Calibrated Uncertainty for PET-Guided Adaptive Radiotherapy in Metastatic NSCLC", authors: "Yaseen, Hippe, **Arshad**, Gennari, Bowen", venue: "RSNA 2026", year: "2026", status: "Abstract submitted" },
  { title: "Evaluation of Plant-Based Indoor Air Purification in Urban Environments in Pakistan", authors: "Nazir, **Arshad**, et al.", venue: "Springer Nature — Discover Atmosphere", year: "2026", status: "Under peer review" },
  { title: "Remote Sensing of Urban Structure and Vegetation Effects on Atmospheric Pollutants", authors: "Nazir, **Arshad**, et al.", venue: "IGARSS 2026", year: "2026", status: "Accepted" },
  { title: "Urban Air-Quality Assessment in Pakistan", authors: "Nazir, **Arshad**, et al.", venue: "AQI journal", year: "2026", status: "Accepted (minor revisions)" },
  { title: "Air-Quality Preprint", authors: "Nazir, **Arshad**, et al.", venue: "SSRN — Lancet collection", year: "2026", status: "Preprint", link: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6581360" },
  { title: "Role of Sensory and Motor LFPs in Encoding Time Interval", authors: "Ghodrati, Lebedev, **Arshad**, Morelli, Moxon", venue: "IEEE EMBS NER 2025", year: "2025", status: "In preparation" },
  { title: "INIMAP: Implantable Blood Pressure Sensor", authors: "**Arshad**, et al.", venue: "DARPA-funded — manuscript draft", year: "2024", status: "Draft" },
  { title: "LiveDliver & HepOrganizer: A Digital No to Hepatitis in Pakistan", authors: "Abdul Ghafoor M., et al. (incl. **Arshad**)", venue: "ACM CHI EA", year: "2017", status: "Published" },
];
