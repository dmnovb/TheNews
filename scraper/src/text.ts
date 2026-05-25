const AP_PLACEHOLDER_TIMESTAMP =
  /^(Updated?\s+)?\[(?:hour|minute)\]:\[(?:hour|minute)\]\s+\[AMPM\]\s+\[timezone\],\s+\[monthFull\]\s+\[day\],\s+\[year\]\s*/i;

export function cleanArticleText(text: string): string {
  return text
    .replace(AP_PLACEHOLDER_TIMESTAMP, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function stripHtml(html: string): string {
  return cleanArticleText(html.replace(/<[^>]*>/g, " "));
}
