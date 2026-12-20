import Link from 'next/link'

import {
  SERVICE_LANDING_DUAL_CTA,
  type ServiceLandingCtaSlug,
} from '@/lib/conversionLinks'

export function ServiceLandingCtaStrip({ slug }: { slug: ServiceLandingCtaSlug }) {
  const ctas = SERVICE_LANDING_DUAL_CTA[slug]
  const primaryExternal = ctas.primary.href.startsWith('http')

  return (
    <section className="border-b border-[#e8eef8] bg-[#f5f9ff]">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-center">
        <Link
          href={ctas.primary.href}
          {...(primaryExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-secondary px-6 text-center text-base font-semibold text-white transition-colors hover:bg-[#286ee0] focus-visible:outline-none focus-visible:[box-shadow:0_0_0_3px_rgba(49,125,245,0.4)]"
        >
          {ctas.primary.label}
        </Link>
        <Link
          href={ctas.secondary.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-secondary bg-white px-6 text-center text-base font-semibold text-secondary transition-colors hover:bg-white/80 focus-visible:outline-none focus-visible:[box-shadow:0_0_0_3px_rgba(49,125,245,0.4)]"
        >
          {ctas.secondary.label}
        </Link>
      </div>
    </section>
  )
}