/** Max page index for public list routes (Payload pagination). */
export const MAX_LIST_PAGE = 500

const CONTROL_OR_NULL = /[\0\r\n\u2028\u2029]/

const SQL_INJECTION_PROBE =
  /('|--|;|\/\*|\*\/|@\s|char\s*\(|concat\s*\(|union\s+select|drop\s+table|sleep\s*\()/i

export function parseListPageParam(raw: string | undefined): number {
  if (raw == null || raw === '') return 1
  const trimmed = raw.trim()
  if (!/^\d{1,9}$/.test(trimmed)) return 1
  const n = Number(trimmed)
  if (!Number.isFinite(n) || n < 1) return 1
  return Math.min(n, MAX_LIST_PAGE)
}

/**
 * Normalize a slug/category segment from a route or query string before it
 * is passed to Payload `where` operators (bound parameters — not SQL text).
 */
export function sanitizeSlugQueryValue(raw: string | undefined): string | null {
  if (raw == null) return null
  const trimmed = raw.trim()
  if (trimmed === '') return null

  let value: string
  try {
    value = decodeURIComponent(trimmed)
  } catch {
    return null
  }

  if (value.length > 256) return null
  if (CONTROL_OR_NULL.test(value)) return null
  if (SQL_INJECTION_PROBE.test(value)) return null

  return value
}