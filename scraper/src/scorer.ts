import type { RawArticle } from "./rss";

export interface ScoredArticle extends RawArticle {
  score: number;
}

export function scoreArticles(articles: RawArticle[]): ScoredArticle[] {
  return articles.map((article) => ({
    ...article,
    score: Math.max(-10, Math.min(10, article.source.biasBaseline)),
  }));
}
