import Link from 'next/link'
import type { BreadcrumbItem } from '@/lib/breadcrumbItems'

const CRUMB_MID_CLASS =
  'block max-w-[7.5rem] truncate sm:max-w-[9.5rem]'
const CRUMB_LAST_CLASS =
  'block min-w-0 max-w-[min(100%,20rem)] truncate sm:max-w-[26rem]'

export function BreadcrumbNav({ items }: { items: BreadcrumbItem[] }) {
  if (items.length < 2) return null

  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-5xl px-6 pt-6">
      <ol className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          const truncateClass = isLast ? CRUMB_LAST_CLASS : CRUMB_MID_CLASS
          const label = item.label ?? ''

          return (
            <li key={`${item.label}-${i}`} className="flex min-w-0 max-w-full items-center gap-2">
              {i > 0 ? (
                <span className="shrink-0 text-muted/70" aria-hidden>
                  &gt;
                </span>
              ) : null}
              {!isLast && item.href ? (
                <Link
                  href={item.href}
                  title={label}
                  className={`${truncateClass} hover:text-secondary focus-visible:outline-none focus-visible:[box-shadow:0_0_0_3px_rgba(49,125,245,0.4)]`}
                >
                  {label}
                </Link>
              ) : (
                <span
                  title={label}
                  className={`${truncateClass} ${isLast ? 'font-medium text-ink' : undefined}`}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}