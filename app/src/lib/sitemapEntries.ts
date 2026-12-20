export type SitemapRow = { url: string; lastModified: string }

/** One URL per entry — pages and services often share slugs (e.g. telepharmacy). */
export function dedupeSitemapEntries(entries: SitemapRow[]): SitemapRow[] {
  const byUrl = new Map<string, SitemapRow>()
  for (const entry of entries) {
    const prev = byUrl.get(entry.url)
    if (!prev || entry.lastModified > prev.lastModified) {
      byUrl.set(entry.url, entry)
    }
  }
  return [...byUrl.values()].sort((a, b) => a.url.localeCompare(b.url))
}

export function collectSitemapUrls(entries: SitemapRow[]): string[] {
  return dedupeSitemapEntries(entries).map((e) => e.url)
}