export type BiasScore = number;
export type BodySource = "rss_encoded" | "readability" | "teaser_only";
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

export interface NewsSource {
  id: string;
  name: string;
  handle: string;
  logoUrl?: string;
  credibility?: number;
  biasBaseline?: number;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  body: string | null;
  bodySource: BodySource;
  imageUrl: string;
  source: NewsSource;
  publishedAt: string;
  timeAgo: string;
  biasScore: BiasScore;
  credibilityScore: number;
  url: string;
  category: Category;
  readingTimeMinutes?: number;
  saved?: boolean;
}
