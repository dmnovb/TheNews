import { createClient } from "@supabase/supabase-js";
import { categorizeArticle } from "./categorize";
import type { ScoredArticle } from "./scorer";

function getSupabaseClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  }

  return createClient(url, key);
}

function toDbRow(article: ScoredArticle) {
  return {
    url: article.url,
    title: article.title,
    summary: article.summary,
    body_text: article.bodyText,
    body_source: article.source.bodyTier,
    image_url: article.imageUrl,
    source_id: article.source.id,
    source_name: article.source.name,
    published_at: article.publishedAt.toISOString(),
    bias_score: article.score,
    credibility_score: article.source.credibilityScore,
    category: categorizeArticle(article.title, article.summary),
    scraped_at: new Date().toISOString(),
  };
}

export async function upsertArticles(articles: ScoredArticle[]): Promise<void> {
  if (articles.length === 0) return;

  const rows = articles.map(toDbRow);
  const supabase = getSupabaseClient();
  const { error, count } = await supabase
    .from("articles")
    .upsert(rows, {
      onConflict: "url",
      ignoreDuplicates: false,
    })
    .select("id");

  if (error) {
    throw new Error(`Supabase upsert failed: ${error.message}`);
  }

  console.log(`  Upserted ${count ?? rows.length} articles to Supabase`);
}
