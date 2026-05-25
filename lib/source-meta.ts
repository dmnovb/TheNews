import type { NewsSource } from "./types";

export const SOURCE_METADATA: Record<string, NewsSource> = {
  guardian: { id: "guardian", name: "The Guardian", handle: "@guardian", credibility: 78, biasBaseline: -4.5 },
  nytimes: { id: "nytimes", name: "NY Times", handle: "@nytimes", credibility: 82, biasBaseline: -3.5 },
  washpost: { id: "washpost", name: "Washington Post", handle: "@washingtonpost", credibility: 80, biasBaseline: -3 },
  cnn: { id: "cnn", name: "CNN", handle: "@cnn", credibility: 62, biasBaseline: -3.5 },
  bbc: { id: "bbc", name: "BBC", handle: "@bbc", credibility: 84, biasBaseline: -1.5 },
  npr: { id: "npr", name: "NPR", handle: "@npr", credibility: 81, biasBaseline: -2.5 },
  politico: { id: "politico", name: "Politico", handle: "@politico", credibility: 72, biasBaseline: -2 },
  reuters: { id: "reuters", name: "Reuters", handle: "@reuters", credibility: 92, biasBaseline: -0.5 },
  ap: { id: "ap", name: "AP", handle: "@ap", credibility: 91, biasBaseline: -0.5 },
  thehill: { id: "thehill", name: "The Hill", handle: "@thehill", credibility: 70, biasBaseline: -0.5 },
  ft: { id: "ft", name: "FT", handle: "@ft", credibility: 80, biasBaseline: 1 },
  wsj: { id: "wsj", name: "WSJ", handle: "@wsj", credibility: 74, biasBaseline: 3 },
  nationalreview: {
    id: "nationalreview",
    name: "National Review",
    handle: "@nationalreview",
    credibility: 58,
    biasBaseline: 3.5,
  },
  fox: { id: "fox", name: "Fox News", handle: "@foxnews", credibility: 44, biasBaseline: 6.5 },
  breitbart: { id: "breitbart", name: "Breitbart", handle: "@breitbartnews", credibility: 28, biasBaseline: 8 },
};

export const NEWS_SOURCES = Object.values(SOURCE_METADATA);

export function sourceMeta(sourceId: string, sourceName: string): NewsSource {
  return (
    SOURCE_METADATA[sourceId] ?? {
      id: sourceId,
      name: sourceName,
      handle: `@${sourceId}`,
    }
  );
}
