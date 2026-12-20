import {
  SEO_AUDIT_HEADER_NAV,
  SEO_AUDIT_HEADER_SERVICE_LINKS,
  type NavChildSeed,
} from '@/lib/seoAuditNav'

export type NavChildLike = { label?: string | null; url?: string | null }
export type NavItemLike = { label?: string | null; url?: string | null; children?: NavChildLike[] | null }

const SERVICES_LABEL = 'บริการของเรา'

function normalizeNavUrl(url: string | null | undefined): string {
  if (!url) return ''
  if (url.startsWith('http')) {
    try {
      return new URL(url).pathname
    } catch {
      return url
    }
  }
  return url
}

function hasTopLevelUrl(items: NavItemLike[], path: string): boolean {
  return items.some((item) => normalizeNavUrl(item.url) === path)
}

function mergeServiceChildren(existing: NavChildLike[], auditChildren: NavChildSeed[]): NavChildLike[] {
  const seen = new Set(existing.map((child) => normalizeNavUrl(child.url)))
  const merged = [...existing]
  for (const child of auditChildren) {
    if (seen.has(child.url)) continue
    merged.push({ label: child.label, url: child.url })
    seen.add(child.url)
  }
  return merged
}

function auditItemToNav(item: (typeof SEO_AUDIT_HEADER_NAV)[number]): NavItemLike {
  return {
    label: item.label,
    url: item.url,
    children: item.children?.map((child) => ({ label: child.label, url: child.url })),
  }
}

/** CMS header is source of truth; append Part I audit links editors have not added yet. */
export function mergeHeaderNavWithSeoAudit(cmsNav: NavItemLike[]): NavItemLike[] {
  if (!cmsNav.length) {
    return SEO_AUDIT_HEADER_NAV.map(auditItemToNav)
  }

  const nav: NavItemLike[] = cmsNav.map((item) => ({
    ...item,
    children: item.children ? [...item.children] : item.children,
  }))

  const servicesIdx = nav.findIndex((item) => item.label === SERVICES_LABEL)
  if (servicesIdx >= 0) {
    nav[servicesIdx] = {
      ...nav[servicesIdx],
      children: mergeServiceChildren(nav[servicesIdx].children ?? [], SEO_AUDIT_HEADER_SERVICE_LINKS),
    }
  }

  for (const auditItem of SEO_AUDIT_HEADER_NAV) {
    if (auditItem.children?.length || auditItem.url === '#') continue
    if (hasTopLevelUrl(nav, auditItem.url)) continue

    const contactIdx = nav.findIndex((item) => normalizeNavUrl(item.url) === '/contact-us')
    const insertAt = contactIdx >= 0 ? contactIdx : nav.length
    nav.splice(insertAt, 0, auditItemToNav(auditItem))
  }

  return nav
}