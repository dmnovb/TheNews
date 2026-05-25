import { Readability } from "@mozilla/readability";
import { parseHTML } from "linkedom";
import type { RawArticle } from "./rss";
import { cleanArticleText } from "./text";

const GoogleNewsDecoder = require("google-news-decoder") as new () => {
  decodeGoogleNewsUrl: (url: string) => Promise<{ status: boolean; decodedUrl?: string; message?: string }>;
};

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const FETCH_TIMEOUT_MS = 10_000;
const DELAY_BETWEEN_REQUESTS_MS = 1_500;

async function fetchAndParse(url: string): Promise<string | null> {
  try {
    const articleUrl = await resolveGoogleNewsUrl(url);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    const res = await fetch(articleUrl, {
      signal: controller.signal,
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });

    clearTimeout(timer);

    if (!res.ok) return null;

    const html = await res.text();
    const { document } = parseHTML(html);
    const article = new Readability(document as any).parse();
    const text = article?.textContent ? cleanArticleText(article.textContent) : null;

    return text && text.length > 100 ? text : null;
  } catch {
    return null;
  }
}

async function resolveGoogleNewsUrl(url: string): Promise<string> {
  if (!url.includes("news.google.com")) return url;

  try {
    const decoder = new GoogleNewsDecoder();
    const decoded = await decoder.decodeGoogleNewsUrl(url);
    if (decoded.status && decoded.decodedUrl) return decoded.decodedUrl;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });
    clearTimeout(timer);

    return res.url && !res.url.includes("news.google.com") ? res.url : url;
  } catch {
    return url;
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fillBodyText(articles: RawArticle[]): Promise<RawArticle[]> {
  const readabilityArticles = articles.filter(
    (article) => article.source.bodyTier === "readability" && article.bodyText === null,
  );

  if (readabilityArticles.length === 0) return articles;

  console.log(`  Scraping body text for ${readabilityArticles.length} articles...`);

  const bySource = new Map<string, RawArticle[]>();
  for (const article of readabilityArticles) {
    const group = bySource.get(article.source.id) ?? [];
    group.push(article);
    bySource.set(article.source.id, group);
  }

  const bodyMap = new Map<string, string | null>();

  for (const [sourceId, sourceArticles] of bySource) {
    console.log(`  [${sourceId}] Fetching ${sourceArticles.length} articles...`);
    for (const article of sourceArticles) {
      const body = await fetchAndParse(article.url);
      bodyMap.set(article.url, body);
      await sleep(DELAY_BETWEEN_REQUESTS_MS);
    }
  }

  return articles.map((article) =>
    bodyMap.has(article.url) ? { ...article, bodyText: bodyMap.get(article.url) ?? null } : article,
  );
}
