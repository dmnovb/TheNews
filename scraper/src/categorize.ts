export type Category =
  | "Politics"
  | "Economy"
  | "World"
  | "Climate"
  | "Tech"
  | "Labor"
  | "Housing"
  | "Health"
  | "Courts"
  | "Education"
  | "General";

const CATEGORIES: Array<{ label: Exclude<Category, "General">; keywords: string[] }> = [
  {
    label: "Politics",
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
    keywords: ["workers", "union", "strike", "wage", "employment", "layoff", "salary", "labor"],
  },
  {
    label: "Housing",
    keywords: ["housing", "mortgage", "rent", "real estate", "home price", "eviction", "zoning"],
  },
  {
    label: "Health",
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
    keywords: ["supreme court", "judge", "ruling", "lawsuit", "trial", "conviction", "justice", "legal"],
  },
  {
    label: "Education",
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
