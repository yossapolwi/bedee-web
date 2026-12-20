import type { Metadata } from 'next'

export function buildListPagePath(
  basePath: string,
  opts: { category?: string | null; page?: number },
): string {
  const params = new URLSearchParams()
  if (opts.category) params.set('category', opts.category)
  const page = opts.page ?? 1
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return query ? `${basePath}?${query}` : basePath
}

/** Canonical for paginated list routes — never includes `page` (audit Part 1 URL params). */
export function buildListPageCanonicalPath(
  basePath: string,
  opts: { category?: string | null },
): string {
  return buildListPagePath(basePath, { category: opts.category, page: 1 })
}

export function listPageRobots(page: number): NonNullable<Metadata['robots']> {
  return { index: page === 1, follow: true }
}