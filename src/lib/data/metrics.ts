export type Metric = {
  num: string;
  label: string;
  caption: string;
};

export const METRICS: Metric[] = [
  { num: "$288K", label: "saved per 1M products", caption: "GenAI tag-validation @ Wayfair" },
  { num: "96%", label: "cost reduction", caption: "Whole-product reasoning refactor" },
  { num: "70%", label: "image inference cut", caption: "50-image batching, catalog cleanup" },
  { num: "4", label: "production pipelines", caption: "Adopting my LLMaaJ framework" },
];
