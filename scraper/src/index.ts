import * as dotenv from "dotenv";
dotenv.config();

import { upsertArticles } from "./db";
import { fillBodyText } from "./readability";
import { fetchArticlesFromSource } from "./rss";
import { scoreArticles } from "./scorer";
import { MAX_ARTICLES_PER_SOURCE, SOURCES } from "./sources";

async function run() {
  console.log("\nActual News Scraper");
  console.log(`   ${new Date().toISOString()}\n`);

  let totalFetched = 0;
  let totalUpserted = 0;

  for (const source of SOURCES) {
    try {
      console.log(`[${source.id}] Fetching RSS...`);
      const raw = await fetchArticlesFromSource(source, MAX_ARTICLES_PER_SOURCE);
      console.log(`[${source.id}] Fetched ${raw.length} articles`);

      if (raw.length === 0) continue;

      const withBody = await fillBodyText(raw);
      const scored = scoreArticles(withBody);

      console.log(`[${source.id}] Writing to Supabase...`);
      await upsertArticles(scored);

      totalFetched += raw.length;
      totalUpserted += scored.length;
      console.log(`[${source.id}] Done.\n`);
    } catch (err) {
      console.warn(`[${source.id}] Source failed; continuing with next source:`, err);
    }
  }

  console.log(`Run complete: ${totalFetched} fetched, ${totalUpserted} upserted\n`);
}

run().catch((err) => {
  console.error("Scraper failed:", err);
  process.exit(1);
});
