import type { Article, NewsSource } from "./types";
import { NEWS_SOURCES } from "./source-meta";

export const MOCK_SOURCES: NewsSource[] = NEWS_SOURCES;

const sourceById = Object.fromEntries(MOCK_SOURCES.map((source) => [source.id, source]));

export const MOCK_ARTICLES: Article[] = [
  {
    id: "global-markets-policy-shift",
    title: "Markets steady as leaders signal a slower path on rate cuts",
    summary:
      "Global markets traded in a narrow range after central bank officials warned that inflation progress remains uneven. Investors are weighing resilient employment data against softer consumer spending signals.",
    body:
      "Global markets traded in a narrow range after central bank officials warned that inflation progress remains uneven.\n\nInvestors are weighing resilient employment data against softer consumer spending signals.",
    bodySource: "readability",
    imageUrl: "https://picsum.photos/seed/global-markets-policy-shift/800/500",
    source: sourceById.reuters,
    publishedAt: "2026-05-24T06:30:00.000Z",
    timeAgo: "2h ago",
    biasScore: 0,
    credibilityScore: sourceById.reuters.credibility ?? 70,
    url: "https://www.reuters.com/",
    category: "Economy",
  },
  {
    id: "climate-bill-cities",
    title: "Cities press Congress for faster climate resilience funding",
    summary:
      "Mayors from coastal and inland cities are asking lawmakers to accelerate grants for flood defenses, heat shelters, and grid upgrades as extreme weather costs strain local budgets.",
    body:
      "Mayors from coastal and inland cities are asking lawmakers to accelerate grants for flood defenses, heat shelters, and grid upgrades.\n\nThe coalition says extreme weather costs are straining local budgets and delaying long-term adaptation work.",
    bodySource: "readability",
    imageUrl: "https://picsum.photos/seed/climate-bill-cities/800/500",
    source: sourceById.cnn,
    publishedAt: "2026-05-24T05:10:00.000Z",
    timeAgo: "3h ago",
    biasScore: -4,
    credibilityScore: sourceById.cnn.credibility ?? 70,
    url: "https://www.cnn.com/",
    category: "Politics",
  },
  {
    id: "border-security-package",
    title: "Senators revive border security package after months of talks",
    summary:
      "A bipartisan group is circulating a revised border proposal that pairs new enforcement funding with narrower asylum processing changes, though House support remains uncertain.",
    body:
      "A bipartisan group is circulating a revised border proposal that pairs new enforcement funding with narrower asylum processing changes.\n\nHouse support remains uncertain as lawmakers debate implementation timelines and funding levels.",
    bodySource: "rss_encoded",
    imageUrl: "https://picsum.photos/seed/border-security-package/800/500",
    source: sourceById.fox,
    publishedAt: "2026-05-24T04:45:00.000Z",
    timeAgo: "4h ago",
    biasScore: 5,
    credibilityScore: sourceById.fox.credibility ?? 70,
    url: "https://www.foxnews.com/",
    category: "Politics",
  },
  {
    id: "ai-chip-export-rules",
    title: "New chip export rules reshape the race for AI infrastructure",
    summary:
      "Technology firms are reassessing supply chains after updated export rules expanded licensing requirements for advanced AI accelerators and related manufacturing equipment.",
    body: null,
    bodySource: "teaser_only",
    imageUrl: "https://picsum.photos/seed/ai-chip-export-rules/800/500",
    source: sourceById.wsj,
    publishedAt: "2026-05-23T22:20:00.000Z",
    timeAgo: "Yesterday",
    biasScore: 3,
    credibilityScore: sourceById.wsj.credibility ?? 70,
    url: "https://www.wsj.com/",
    category: "Tech",
  },
  {
    id: "public-health-access",
    title: "States expand public health clinics as insurance gaps widen",
    summary:
      "Several states are funding mobile clinics and extended-hours care to reach families caught between rising premiums and limited provider availability.",
    body:
      "Several states are funding mobile clinics and extended-hours care to reach families caught between rising premiums and limited provider availability.\n\nHealth officials say the programs are intended to reduce emergency-room reliance in underserved areas.",
    bodySource: "readability",
    imageUrl: "https://picsum.photos/seed/public-health-access/800/500",
    source: sourceById.ap,
    publishedAt: "2026-05-23T19:00:00.000Z",
    timeAgo: "Yesterday",
    biasScore: -1,
    credibilityScore: sourceById.ap.credibility ?? 70,
    url: "https://apnews.com/",
    category: "Health",
  },
  {
    id: "defense-spending-debate",
    title: "Defense spending fight tests fiscal hawks in budget talks",
    summary:
      "Lawmakers are split over whether to increase procurement budgets, with deficit concerns colliding with calls to replenish stockpiles and modernize deterrence systems.",
    body: null,
    bodySource: "teaser_only",
    imageUrl: "https://picsum.photos/seed/defense-spending-debate/800/500",
    source: sourceById.ft,
    publishedAt: "2026-05-23T16:15:00.000Z",
    timeAgo: "Yesterday",
    biasScore: 8,
    credibilityScore: sourceById.ft.credibility ?? 70,
    url: "https://www.ft.com/",
    category: "World",
  },
  {
    id: "housing-rent-controls",
    title: "Tenant groups seek national rent caps as housing costs climb",
    summary:
      "Advocates are pushing federal rent stabilization measures after another quarter of affordability pressure, while developers argue supply incentives would do more to lower prices.",
    body:
      "Advocates are pushing federal rent stabilization measures after another quarter of affordability pressure.\n\nDevelopers argue that supply incentives would do more to lower prices over the long run.",
    bodySource: "readability",
    imageUrl: "https://picsum.photos/seed/housing-rent-controls/800/500",
    source: sourceById.bbc,
    publishedAt: "2026-05-23T13:40:00.000Z",
    timeAgo: "Yesterday",
    biasScore: -8,
    credibilityScore: sourceById.bbc.credibility ?? 70,
    url: "https://www.bbc.com/news",
    category: "Economy",
  },
  {
    id: "energy-permitting-compromise",
    title: "Energy permitting compromise draws industry and labor support",
    summary:
      "A draft bill would shorten review timelines for transmission, natural gas, and renewable projects while adding funds for community oversight and environmental monitoring.",
    body:
      "A draft bill would shorten review timelines for transmission, natural gas, and renewable projects.\n\nThe proposal also adds funds for community oversight and environmental monitoring.",
    bodySource: "readability",
    imageUrl: "https://picsum.photos/seed/energy-permitting-compromise/800/500",
    source: sourceById.reuters,
    publishedAt: "2026-05-22T21:05:00.000Z",
    timeAgo: "2d ago",
    biasScore: 1,
    credibilityScore: sourceById.reuters.credibility ?? 70,
    url: "https://www.reuters.com/",
    category: "Climate",
  },
  {
    id: "education-tax-credits",
    title: "School choice tax credits gain momentum in state legislatures",
    summary:
      "Supporters say the proposals expand family options, while public school groups warn that broad credits could redirect money away from districts facing staffing shortages.",
    body:
      "Supporters say the proposals expand family options through tax credits for education expenses.\n\nPublic school groups warn that broad credits could redirect money away from districts facing staffing shortages.",
    bodySource: "rss_encoded",
    imageUrl: "https://picsum.photos/seed/education-tax-credits/800/500",
    source: sourceById.fox,
    publishedAt: "2026-05-22T18:25:00.000Z",
    timeAgo: "2d ago",
    biasScore: 4,
    credibilityScore: sourceById.fox.credibility ?? 70,
    url: "https://www.foxnews.com/",
    category: "Education",
  },
  {
    id: "privacy-antitrust-hearing",
    title: "Tech executives face questions on privacy and market power",
    summary:
      "Committee members pressed platform leaders on data portability, targeted advertising, and app store fees during a hearing that hinted at renewed antitrust action.",
    body:
      "Committee members pressed platform leaders on data portability, targeted advertising, and app store fees.\n\nThe hearing hinted at renewed antitrust action as lawmakers revisited platform accountability.",
    bodySource: "readability",
    imageUrl: "https://picsum.photos/seed/privacy-antitrust-hearing/800/500",
    source: sourceById.ap,
    publishedAt: "2026-05-22T14:55:00.000Z",
    timeAgo: "2d ago",
    biasScore: -3,
    credibilityScore: sourceById.ap.credibility ?? 70,
    url: "https://apnews.com/",
    category: "Tech",
  },
];
