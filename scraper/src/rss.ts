import Parser from "rss-parser";
import type { Source } from "./sources";
import { stripHtml } from "./text";

const parser = new Parser({
  customFields: {
    item: ["media:content", "media:thumbnail", "enclosure", ["content:encoded", "contentEncoded"]],
  },
});

export interface RawArticle {
  url: string;
  title: string;
  summary: string;
  bodyText: string | null;
  imageUrl: string | null;
  publishedAt: Date;
  source: Source;
}

export async function fetchArticlesFromSource(source: Source, limit: number): Promise<RawArticle[]> {
  let feed;
  try {
    feed = await parser.parseURL(source.rssUrl);
  } catch (err) {
    console.warn(`[${source.id}] RSS fetch failed:`, err);
    return [];
  }

  return feed.items
    .slice(0, limit)
    .filter((item) => item.link && item.title)
    .map((item) => ({
      url: item.link!.trim(),
      title: item.title!.trim(),
      summary: stripHtml(item.contentSnippet || item.summary || ""),
      bodyText:
        source.bodyTier === "rss_encoded"
          ? stripHtml((item as any).contentEncoded || item.content || "") || null
          : null,
      imageUrl: extractImageUrl(item),
      publishedAt: parsePublishedAt(item.pubDate),
      source,
    }));
}

function parsePublishedAt(pubDate: string | undefined): Date {
  const date = pubDate ? new Date(pubDate) : new Date();
  return Number.isNaN(date.getTime()) ? new Date() : date;
}

function extractImageUrl(item: any): string | null {
  const mediaContent = Array.isArray(item["media:content"])
    ? item["media:content"][0]
    : item["media:content"];
  const mediaThumbnail = Array.isArray(item["media:thumbnail"])
    ? item["media:thumbnail"][0]
    : item["media:thumbnail"];
  const enclosure = Array.isArray(item.enclosure) ? item.enclosure[0] : item.enclosure;

  return mediaContent?.$.url || mediaContent?.url || mediaThumbnail?.$.url || mediaThumbnail?.url || enclosure?.url || null;
}
