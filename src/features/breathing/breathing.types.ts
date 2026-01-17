export type PatternId = "box" | "478" | "calm";

export type Phase = {
  name: "Inhale" | "Hold" | "Exhale";
  secs: number;
  scale: number;
};

export const PATTERNS: Record<PatternId, Phase[]> = {
  box: [
    { name: "Inhale", secs: 4, scale: 1.15 },
    { name: "Hold", secs: 4, scale: 1.15 },
    { name: "Exhale", secs: 4, scale: 0.85 },
    { name: "Hold", secs: 4, scale: 0.85 },
  ],
  "478": [
    { name: "Inhale", secs: 4, scale: 1.15 },
    { name: "Hold", secs: 7, scale: 1.15 },
    { name: "Exhale", secs: 8, scale: 0.85 },
  ],
  calm: [
    { name: "Inhale", secs: 5, scale: 1.12 },
    { name: "Exhale", secs: 5, scale: 0.86 },
  ],
};
