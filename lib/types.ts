export interface ColorSwatch {
  hex: string;
  name: string;
}

export interface OccasionScores {
  work: number;
  dateNight: number;
  casual: number;
  formal: number;
}

export interface ShopPick {
  item: string;
  reason: string;
  priceRange: string;
}

export interface OutfitAnalysis {
  overallScore: number;
  feedback: string;
  colorAnalysis: {
    palette: ColorSwatch[];
    harmony: string;
    suggestion: string;
  };
  occasionScores: OccasionScores;
  shopPicks: ShopPick[];
}

export interface RecentLook {
  id: string;
  name: string;
  category: string;
  score: number;
  feedback: string;
  shopPick: string;
  imagePlaceholder: string; // gradient CSS
  colors: string[];
}
