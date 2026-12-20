export type BreadcrumbItem = { label: string; href?: string }

export function homeCrumb(): BreadcrumbItem {
  return { label: 'หน้าแรก', href: '/' }
}

export function servicePageBreadcrumbs(pageTitle: string, slug: string): BreadcrumbItem[] {
  return [homeCrumb(), { label: pageTitle, href: `/${slug}` }]
}

export function articleListBreadcrumbs(category?: { name: string; slug: string } | null): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [homeCrumb(), { label: 'บทความสุขภาพ', href: '/article' }]
  if (category) {
    items.push({
      label: category.name,
      href: `/article?category=${encodeURIComponent(category.slug)}`,
    })
  }
  return items
}

export function articlePostBreadcrumbs(
  postTitle: string,
  category?: { name: string; slug: string } | null,
  path?: string,
): BreadcrumbItem[] {
  const items = articleListBreadcrumbs(category)
  items.push({ label: postTitle, href: path })
  return items
}

export function newsListBreadcrumbs(): BreadcrumbItem[] {
  return [homeCrumb(), { label: 'ข่าวสารและกิจกรรม', href: '/news-activities' }]
}

export function newsPostBreadcrumbs(postTitle: string, path: string): BreadcrumbItem[] {
  return [...newsListBreadcrumbs(), { label: postTitle, href: path }]
}