export const Colors = {
  canvas: "#090909",
  surface1: "#141414",
  surface2: "#1c1c1c",
  ink: "#FFFFFF",
  inkMuted: "#999999",
  accent: "#0099ff",
  hairline: "rgba(255,255,255,0.08)",
  leanLeft: "#c0553a",
  leanCenter: "#8a8a78",
  leanRight: "#4a6887",
  gradViolet: "#6a4cf5",
  gradMagenta: "#d44df0",
  gradOrange: "#ff7a3d",
  gradCoral: "#ff5577",
} as const;

export const CategoryColors: Record<string, string> = {
  Politics: "#c0553a",
  Economy: "#4a7c59",
  World: "#4a6887",
  Climate: "#4a8a6a",
  Tech: "#6a4cf5",
  Labor: "#c07a3a",
  Housing: "#8a6a4a",
  Health: "#7a4a8a",
  Courts: "#4a6a8a",
  Education: "#5a7a4a",
} as const;

export const Space = {
  hair: 1,
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 15,
  lg: 20,
  xl: 30,
  xxl: 40,
} as const;

export const Radius = {
  xs: 4,
  sm: 6,
  md: 10,
  lg: 15,
  xl: 20,
  xxl: 30,
  pill: 9999,
} as const;

export const Fonts = {
  serif: "Newsreader_400Regular",
  serifItalic: "Newsreader_400Regular_Italic",
  serifMedium: "Newsreader_500Medium",
  serifSemi: "Newsreader_600SemiBold",
  sans: "Geist_400Regular",
  sansMedium: "Geist_500Medium",
  sansSemi: "Geist_600SemiBold",
} as const;

export const Gradients = {
  sunset: [Colors.gradOrange, Colors.gradCoral] as const,
  neutral: [Colors.gradViolet, Colors.gradMagenta] as const,
  right: [Colors.gradViolet, Colors.gradOrange] as const,
} as const;

export type LeanBucket = "far-left" | "left" | "center" | "right" | "far-right";

export function scoreToBucket(score: number): LeanBucket {
  if (score < -6) return "far-left";
  if (score < -2) return "left";
  if (score <= 2) return "center";
  if (score <= 6) return "right";
  return "far-right";
}

export function leanColor(score: number): string {
  if (score < -2) return Colors.leanLeft;
  if (score > 2) return Colors.leanRight;
  return Colors.leanCenter;
}
