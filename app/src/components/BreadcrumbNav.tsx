import Link from 'next/link'
import type { BreadcrumbItem } from '@/lib/breadcrumbItems'

export function BreadcrumbNav({ items }: { items: BreadcrumbItem[] }) {
  if (items.length < 2) return null

  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-5xl px-6 pt-6">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {i > 0 ? (
                <span className="text-muted/70" aria-hidden>
                  &gt;
                </span>
              ) : null}
              {!isLast && item.href ? (
                <Link href={item.href} className="hover:text-secondary focus-visible:outline-none focus-visible:[box-shadow:0_0_0_3px_rgba(49,125,245,0.4)]">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'font-medium text-ink' : undefined} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}