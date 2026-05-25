export type BodyTier = "rss_encoded" | "readability" | "teaser_only";

export interface Source {
  id: string;
  name: string;
  rssUrl: string;
  biasBaseline: number;
  bodyTier: BodyTier;
  credibilityScore: number;
}

export const SOURCES: Source[] = [
  {
    id: "guardian",
    name: "The Guardian",
    rssUrl: "https://www.theguardian.com/world/rss",
    biasBaseline: -4.5,
    bodyTier: "readability",
    credibilityScore: 78,
  },
  {
    id: "nytimes",
    name: "NY Times",
    rssUrl: "https://news.google.com/rss/search?q=site:nytimes.com&hl=en-US&gl=US&ceid=US:en",
    biasBaseline: -3.5,
    bodyTier: "teaser_only",
    credibilityScore: 82,
  },
  {
    id: "washpost",
    name: "Washington Post",
    rssUrl: "https://news.google.com/rss/search?q=site:washingtonpost.com&hl=en-US&gl=US&ceid=US:en",
    biasBaseline: -3.0,
    bodyTier: "teaser_only",
    credibilityScore: 80,
  },
  {
    id: "cnn",
    name: "CNN",
    rssUrl: "http://rss.cnn.com/rss/edition.rss",
    biasBaseline: -3.5,
    bodyTier: "readability",
    credibilityScore: 62,
  },
  {
    id: "bbc",
    name: "BBC",
    rssUrl: "https://feeds.bbci.co.uk/news/rss.xml",
    biasBaseline: -1.5,
    bodyTier: "readability",
    credibilityScore: 84,
  },
  {
    id: "npr",
    name: "NPR",
    rssUrl: "https://feeds.npr.org/1001/rss.xml",
    biasBaseline: -2.5,
    bodyTier: "readability",
    credibilityScore: 81,
  },
  {
    id: "politico",
    name: "Politico",
    rssUrl: "https://www.politico.com/rss/politicopicks.xml",
    biasBaseline: -2.0,
    bodyTier: "readability",
    credibilityScore: 72,
  },
  {
    id: "reuters",
    name: "Reuters",
    rssUrl: "https://news.google.com/rss/search?q=site:reuters.com&hl=en-US&gl=US&ceid=US:en",
    biasBaseline: -0.5,
    bodyTier: "readability",
    credibilityScore: 92,
  },
  {
    id: "ap",
    name: "AP",
    rssUrl: "https://news.google.com/rss/search?q=site:apnews.com&hl=en-US&gl=US&ceid=US:en",
    biasBaseline: -0.5,
    bodyTier: "readability",
    credibilityScore: 91,
  },
  {
    id: "thehill",
    name: "The Hill",
    rssUrl: "https://thehill.com/feed/",
    biasBaseline: -0.5,
    bodyTier: "readability",
    credibilityScore: 70,
  },
  {
    id: "ft",
    name: "FT",
    rssUrl: "https://www.ft.com/rss/home",
    biasBaseline: 1.0,
    bodyTier: "teaser_only",
    credibilityScore: 80,
  },
  {
    id: "wsj",
    name: "WSJ",
    rssUrl: "https://feeds.a.dj.com/rss/RSSWorldNews.xml",
    biasBaseline: 3.0,
    bodyTier: "teaser_only",
    credibilityScore: 74,
  },
  {
    id: "nationalreview",
    name: "National Review",
    rssUrl: "https://www.nationalreview.com/feed/",
    biasBaseline: 3.5,
    bodyTier: "readability",
    credibilityScore: 58,
  },
  {
    id: "fox",
    name: "Fox News",
    rssUrl: "https://moxie.foxnews.com/google-publisher/latest.xml",
    biasBaseline: 6.5,
    bodyTier: "rss_encoded",
    credibilityScore: 44,
  },
  {
    id: "breitbart",
    name: "Breitbart",
    rssUrl: "https://feeds.feedburner.com/breitbart",
    biasBaseline: 8.0,
    bodyTier: "rss_encoded",
    credibilityScore: 28,
  },
];

export const MAX_ARTICLES_PER_SOURCE = 10;
