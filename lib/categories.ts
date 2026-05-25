import type { Category } from "./types";

export interface CategoryMeta {
  label: Exclude<Category, "General">;
  color: string;
  keywords: string[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    label: "Politics",
    color: "#c0553a",
    keywords: [
      "senate",
      "congress",
      "election",
      "president",
      "democrat",
      "republican",
      "white house",
      "legislation",
      "vote",
      "bill",
      "policy",
    ],
  },
  {
    label: "Economy",
    color: "#4a7c59",
    keywords: [
      "gdp",
      "inflation",
      "fed",
      "interest rate",
      "market",
      "stocks",
      "recession",
      "employment",
      "jobs",
      "trade",
      "tariff",
    ],
  },
  {
    label: "World",
    color: "#4a6887",
    keywords: [
      "ukraine",
      "russia",
      "china",
      "eu",
      "nato",
      "united nations",
      "foreign",
      "international",
      "war",
      "diplomacy",
      "pakistan",
      "israel",
      "gaza",
    ],
  },
  {
    label: "Climate",
    color: "#4a8a6a",
    keywords: [
      "climate",
      "carbon",
      "emissions",
      "renewable",
      "fossil fuel",
      "environment",
      "epa",
      "weather",
      "temperature",
      "energy",
    ],
  },
  {
    label: "Tech",
    color: "#6a4cf5",
    keywords: [
      "ai",
      "artificial intelligence",
      "tech",
      "software",
      "apple",
      "google",
      "meta",
      "microsoft",
      "openai",
      "startup",
      "chip",
    ],
  },
  {
    label: "Labor",
    color: "#c07a3a",
    keywords: ["workers", "union", "strike", "wage", "employment", "layoff", "salary", "labor"],
  },
  {
    label: "Housing",
    color: "#8a6a4a",
    keywords: ["housing", "mortgage", "rent", "real estate", "home price", "eviction", "zoning"],
  },
  {
    label: "Health",
    color: "#7a4a8a",
    keywords: [
      "health",
      "fda",
      "drug",
      "hospital",
      "medicare",
      "medicaid",
      "pandemic",
      "vaccine",
      "mental health",
    ],
  },
  {
    label: "Courts",
    color: "#4a6a8a",
    keywords: ["supreme court", "judge", "ruling", "lawsuit", "trial", "conviction", "justice", "legal"],
  },
  {
    label: "Education",
    color: "#5a7a4a",
    keywords: ["school", "university", "college", "student", "education", "curriculum", "teacher"],
  },
];

export function categorizeArticle(title: string, summary: string): Category {
  const text = `${title} ${summary}`.toLowerCase();
  for (const category of CATEGORIES) {
    if (category.keywords.some((keyword) => text.includes(keyword))) {
      return category.label;
    }
  }
  return "General";
}

export function categoryColor(category: Category): string {
  return CATEGORIES.find((item) => item.label === category)?.color ?? "#999999";
}
