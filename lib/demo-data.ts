import { RecentLook, OutfitAnalysis } from "./types";

export const RECENT_LOOKS: RecentLook[] = [
  {
    id: "weekend-streetwear",
    name: "Weekend Streetwear",
    category: "Casual",
    score: 84,
    feedback: "Add one warm accent to avoid looking washed out. The silhouette is clean.",
    shopPick: "Terracotta coach jacket",
    imagePlaceholder: "linear-gradient(135deg, #4A3728 0%, #2D2420 50%, #1E1B18 100%)",
    colors: ["#3D3530", "#6B5B47", "#8C7B6A", "#C4A882", "#F0E8D8"],
  },
  {
    id: "business-casual",
    name: "Business Casual",
    category: "Work",
    score: 71,
    feedback: "Analogous palette reads safe — elevate with a darker belt for contrast.",
    shopPick: "Dark cognac leather belt",
    imagePlaceholder: "linear-gradient(135deg, #2C3040 0%, #1A1E2A 50%, #12100E 100%)",
    colors: ["#1C2640", "#3D4F6B", "#6B7FA0", "#8C9BC0", "#C0C8E0"],
  },
  {
    id: "night-out",
    name: "Night Out",
    category: "Evening",
    score: 91,
    feedback: "Excellent silhouette. One silver accessory would soften the severity perfectly.",
    shopPick: "Thin silver chain necklace",
    imagePlaceholder: "linear-gradient(135deg, #1A0E1A 0%, #2D1A2D 50%, #3D2040 100%)",
    colors: ["#1A0E20", "#2D1A35", "#4A2850", "#8C5A8C", "#C88CC8"],
  },
  {
    id: "festival",
    name: "Festival",
    category: "Casual",
    score: 78,
    feedback: "Olive and faded black are natural companions. Wide leg balances the chunky sole.",
    shopPick: "Washed canvas crossbody bag",
    imagePlaceholder: "linear-gradient(135deg, #2A2D1A 0%, #1E2014 50%, #14160E 100%)",
    colors: ["#4A5028", "#6B7040", "#8C9058", "#A0A870", "#C8D0A0"],
  },
];

export const DEMO_ANALYSIS: OutfitAnalysis = {
  overallScore: 84,
  feedback:
    "Strong base — the neutral palette reads clean and intentional. The proportions work well for your silhouette. The only thing holding this back is the lack of a textural contrast; everything reads at the same weight, which flattens the look. One piece with visual interest (knitwear, suede, raw denim) would take this from good to great.",
  colorAnalysis: {
    palette: [
      { hex: "#2C2A28", name: "Charcoal" },
      { hex: "#5A5248", name: "Warm Grey" },
      { hex: "#8C7B6A", name: "Khaki" },
      { hex: "#C4A882", name: "Sand" },
      { hex: "#F0E8D8", name: "Cream" },
    ],
    harmony: "Analogous neutral palette — cohesive but risks monotony",
    suggestion: "Introduce one warm accent (terracotta, burnt orange, or olive) to break the monochrome.",
  },
  occasionScores: {
    work: 72,
    dateNight: 68,
    casual: 91,
    formal: 32,
  },
  shopPicks: [
    {
      item: "Suede bomber jacket in camel",
      reason: "Adds texture and a warm accent without disrupting the neutral base",
      priceRange: "$180–$320",
    },
    {
      item: "White leather low-top sneakers",
      reason: "Lightens the bottom half and sharpens the casual-clean aesthetic",
      priceRange: "$90–$180",
    },
    {
      item: "Slim leather watch in tan",
      reason: "Completes the warm neutral story with a finishing detail",
      priceRange: "$120–$250",
    },
  ],
};
