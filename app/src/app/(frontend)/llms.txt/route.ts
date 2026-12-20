import { SERVICE_LANDING_SLUGS, isServiceLandingSlug } from '@/lib/serviceLandingSchema'
import { SERVICE_LLMS_BULLETS } from '@/lib/serviceLlmsCopy'
import { getPayload } from 'payload'
import config from '@payload-config'

export const dynamic = 'force-dynamic'

const publicRead = { overrideAccess: false } as const

// AI SEO: hand-authored llms.txt — overview + differentiators + key links,
// not just a sitemap dump (that's what Rank Math's auto-generated version on
// the live WordPress site does today; see ai-seo skill audit findings).
export async function GET() {
  const payload = await getPayload({ config })

  // The site's real service pages (teleconsultation, telepharmacy,
  // health-mall, health-plaza) live in `pages`, not a separate `services`
  // collection (that one's unused/empty) — query by their known slugs so
  // this section reflects the actual live routes, titles pulled from the CMS.
  const [settings, servicePages, posts, news, categories, products, promotions] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', ...publicRead }),
    payload.find({
      collection: 'pages',
      where: { slug: { in: [...SERVICE_LANDING_SLUGS] } },
      limit: 20,
      ...publicRead,
    }),
    payload.find({ collection: 'posts', limit: 10, sort: '-publishedAt', depth: 1, ...publicRead }),
    payload.find({
      collection: 'news-and-activities',
      limit: 10,
      sort: '-publishedAt',
      ...publicRead,
    }),
    payload.find({ collection: 'categories', sort: 'name', limit: 50, ...publicRead }),
    payload.find({ collection: 'products', sort: 'title', limit: 16, depth: 0, ...publicRead }),
    payload.find({ collection: 'promotions', sort: '-validFrom', limit: 8, depth: 0, ...publicRead }),
  ])

  const lines: string[] = []
  lines.push('# BeDee: Powered by BDMS')
  if (settings.tagline) lines.push(`\n> ${settings.tagline}`)
  if (settings.shortDescription) lines.push(`\n${settings.shortDescription}`)

  if (settings.stats?.length) {
    lines.push('\n## Key facts')
    for (const stat of settings.stats) {
      const asOf = stat.asOf ? new Date(stat.asOf).toISOString().slice(0, 10) : ''
      lines.push(`- ${stat.label}: ${stat.value}${asOf ? ` (as of ${asOf})` : ''}`)
    }
  }

  if (servicePages.docs.length) {
    lines.push('\n## Services')
    const bySlug = new Map(servicePages.docs.map((p) => [p.slug, p]))
    for (const slug of SERVICE_LANDING_SLUGS) {
      const page = bySlug.get(slug)
      if (!page) continue
      const updated = page.updatedAt
        ? new Date(page.updatedAt).toISOString().slice(0, 10)
        : ''
      lines.push(`\n### ${page.title} (/${slug})${updated ? ` — updated ${updated}` : ''}`)
      lines.push(`- [${page.title}](/${slug})`)
      if (page.seo?.metaDescription) {
        lines.push(`- ${page.seo.metaDescription}`)
      }
      if (isServiceLandingSlug(slug)) {
        for (const bullet of SERVICE_LLMS_BULLETS[slug]) {
          lines.push(`- ${bullet}`)
        }
      }
    }
  }

  lines.push('\n## For businesses')
  lines.push('- [สำหรับองค์กร (corporate employee health benefits)](/corporate)')

  lines.push('\n## FAQ')
  lines.push('- [คำถามที่พบบ่อย (45 Q&A: teleconsultation, telepharmacy, delivery, insurance, account & security)](/faqs)')

  if (categories.docs.length) {
    lines.push('\n## Article categories (health topics)')
    for (const cat of categories.docs) {
      if (!cat.slug) continue
      lines.push(`- [${cat.name}](/article?category=${cat.slug})`)
    }
  }

  lines.push('\n## Health Mall (product category)')
  lines.push('- [Health Mall landing](/health-mall) — curated OTC, vitamins, and wellness products')
  for (const product of products.docs) {
    if (!product.slug) continue
    const desc = product.shortDescription ? ` — ${product.shortDescription}` : ''
    lines.push(`- [${product.title}](/health-mall/${product.slug})${desc}`)
  }

  if (promotions.docs.length) {
    lines.push('\n## Promotions')
    lines.push('- [โปรโมชันล่าสุด](/promotions)')
    for (const promo of promotions.docs) {
      if (!promo.slug) continue
      lines.push(`- [${promo.title}](/promotion/${promo.slug})`)
    }
  }

  if (posts.docs.length) {
    lines.push('\n## Recent articles')
    for (const post of posts.docs) {
      const category = typeof post.category === 'object' ? post.category.slug : null
      lines.push(
        category ? `- [${post.title}](/article/${category}/${post.slug})` : `- ${post.title}`,
      )
    }
  }

  if (news.docs.length) {
    lines.push('\n## Recent news & activities')
    for (const item of news.docs) {
      lines.push(`- [${item.title}](/news-activities/${item.slug})`)
    }
  }

  lines.push('\n## Pricing')
  lines.push('- [/pricing.md](/pricing.md)')

  lines.push('\n## Sitemap')
  lines.push('- [/sitemap.xml](/sitemap.xml)')

  lines.push('\n## AI integrations')
  lines.push('- [llms.txt policy file](/llms.txt) (this file)')
  lines.push('- [ChatGPT ai-plugin manifest](/.well-known/ai-plugin.json)')
  lines.push('- [OpenAPI spec for public content](/openapi.yaml)')
  lines.push('- [Public articles API](/api/ai/articles)')

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
