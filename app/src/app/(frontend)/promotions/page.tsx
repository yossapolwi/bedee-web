import { cache } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'

import { ArticleImage } from '@/blocks/components/ArticleImage'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { promotionDetailHref } from '@/lib/promotionUrl'
import { SITE_URL } from '@/lib/siteUrl'

export const dynamic = 'force-dynamic'

const getPromotions = cache(async () => {
  const payload = await getPayload({ config })
  return payload.find({
    collection: 'promotions',
    sort: '-validFrom',
    depth: 1,
    limit: 48,
  })
})

const TITLE = 'โปรโมชันและสิทธิพิเศษล่าสุด | BeDee by BDMS'
const DESCRIPTION =
  'รวมโปรโมชัน ส่วนลด และแพ็กเกจสุขภาพจาก BeDee by BDMS อัปเดตล่าสุด ดูรายละเอียดและรับสิทธิผ่านแอปหรือเว็บไซต์'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/promotions' },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: '/promotions' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
}

export default async function PromotionsListPage() {
  const result = await getPromotions()

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'โปรโมชันล่าสุด',
    itemListElement: result.docs.map((promo, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}${promotionDetailHref(promo)}`,
      name: promo.title,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd).replace(/</g, '\\u003c') }}
      />
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-4xl font-semibold text-primary">โปรโมชันและสิทธิพิเศษ</h1>
        <p className="mt-3 max-w-2xl text-muted">
          โปรโมชันและแพ็กเกจสุขภาพจาก BeDee by BDMS — กดดูรายละเอียดแต่ละรายการด้านล่าง
        </p>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {result.docs.map((promo) => {
            const banner = typeof promo.banner === 'object' ? promo.banner : null
            const href = promotionDetailHref(promo)
            return (
              <li key={promo.id}>
                <Link
                  href={href}
                  className="group block overflow-hidden rounded-2xl border border-[#e8eef8] bg-white focus-visible:outline-none focus-visible:[box-shadow:0_0_0_3px_rgba(49,125,245,0.4)]"
                >
                  <div className="relative aspect-video overflow-hidden bg-panel-1">
                    {banner?.url ? <ArticleImage src={banner.url} alt={banner.alt || promo.title} /> : null}
                  </div>
                  <h2 className="px-4 py-3 text-lg font-semibold text-primary group-hover:text-secondary">
                    {promo.title}
                  </h2>
                </Link>
              </li>
            )
          })}
        </ul>
        {!result.docs.length ? <p className="mt-8 text-muted">ยังไม่มีโปรโมชันในขณะนี้</p> : null}
      </div>
      <SiteFooter />
    </>
  )
}