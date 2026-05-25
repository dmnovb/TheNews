import { hasSupabaseConfig, supabase } from "./supabase";
import { sourceMeta } from "./source-meta";
import type { Article, Category } from "./types";

type ArticleRow = {
  id: string;
  url: string;
  title: string;
  summary: string;
  body_text: string | null;
  body_source: "rss_encoded" | "readability" | "teaser_only" | null;
  image_url: string | null;
  source_id: string;
  source_name: string;
  published_at: string;
  bias_score: number;
  credibility_score: number | null;
  category: Category | string | null;
};

export interface FeedParams {
  sourceId?: string;
  category?: string;
  biasRange?: [number, number];
  query?: string;
}

function dbRowToArticle(row: ArticleRow): Article {
  const body = row.body_text ?? null;
  const readingBasis = body ?? row.summary;
  const source = sourceMeta(row.source_id, row.source_name);
  const credibilityScore = row.credibility_score ?? source.credibility ?? 70;

  return {
    id: row.id,
    title: row.title,
    summary: row.summary,
    body: row.body_text ?? null,
    bodySource: row.body_source ?? "teaser_only",
    imageUrl: row.image_url ?? `https://picsum.photos/seed/${row.id}/800/500`,
    source: { ...source, credibility: credibilityScore },
    publishedAt: row.published_at,
    timeAgo: formatTimeAgo(new Date(row.published_at)),
    biasScore: row.bias_score,
    credibilityScore,
    url: row.url,
    category: normalizeCategory(row.category),
    readingTimeMinutes: estimateReadingTime(readingBasis),
  };
}

export async function getArticles(params?: FeedParams): Promise<Article[]> {
  if (!hasSupabaseConfig) {
    throw new Error("Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY");
  }

  let query = supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false })
    .limit(50);

  if (params?.sourceId) {
    query = query.eq("source_id", params.sourceId);
  }
  if (params?.category) {
    query = query.eq("category", params.category);
  }
  if (params?.biasRange) {
    const [min, max] = params.biasRange;
    query = query.gte("bias_score", min).lte("bias_score", max);
  }
  if (params?.query?.trim()) {
    const search = params.query.trim().replace(/[,%]/g, " ");
    query = query.or(`title.ilike.%${search}%,summary.ilike.%${search}%,source_name.ilike.%${search}%`);
  }

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return ((data ?? []) as ArticleRow[]).map(dbRowToArticle);
}

export async function getArticleById(id: string): Promise<Article | undefined> {
  if (!hasSupabaseConfig) {
    throw new Error("Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY");
  }

  const { data, error } = await supabase.from("articles").select("*").eq("id", id).single();

  if (error || !data) return undefined;
  return dbRowToArticle(data as ArticleRow);
}

export function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 172800) return "Yesterday";
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function normalizeCategory(category: string | null): Category {
  switch (category) {
    case "Politics":
    case "Economy":
    case "World":
    case "Climate":
    case "Tech":
    case "Labor":
    case "Housing":
    case "Health":
    case "Courts":
    case "Education":
      return category;
    default:
      return "General";
  }
}
