import { getPayload } from 'payload'
import config from '@payload-config'

import { sanitizeSlugQueryValue } from '@/lib/queryInput'
import { SERVICE_LANDING_SLUGS } from '@/lib/serviceLandingSchema'
import { SITE_URL } from '@/lib/siteUrl'

const publicRead = { overrideAccess: false as const }

export async function listPublishedArticles(limit = 20) {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'posts',
    sort: '-publishedAt',
    depth: 1,
    limit: Math.min(Math.max(limit, 1), 50),
    ...publicRead,
  })

  return result.docs.map((post) => {
    const category = typeof post.category === 'object' ? post.category : null
    const path =
      category?.slug && post.slug ? `/article/${category.slug}/${post.slug}` : null
    return {
      title: post.title,
      excerpt: post.excerpt ?? null,
      publishedAt: post.publishedAt ?? null,
      updatedAt: post.updatedAt,
      url: path ? `${SITE_URL}${path}` : null,
      path,
      category: category?.name ?? null,
    }
  })
}

export async function getPublishedArticle(categoryRaw: string, slugRaw: string) {
  const category = sanitizeSlugQueryValue(categoryRaw)
  const slug = sanitizeSlugQueryValue(slugRaw)
  if (!category || !slug) return null

  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'posts',
    where: {
      and: [{ slug: { equals: slug } }, { 'category.slug': { equals: category } }],
    },
    depth: 1,
    limit: 1,
    ...publicRead,
  })
  const post = result.docs[0]
  if (!post) return null

  const path = `/article/${category}/${slug}`
  return {
    title: post.title,
    excerpt: post.excerpt ?? null,
    publishedAt: post.publishedAt ?? null,
    updatedAt: post.updatedAt,
    url: `${SITE_URL}${path}`,
    path,
    seo: {
      metaTitle: post.seo?.metaTitle ?? null,
      metaDescription: post.seo?.metaDescription ?? null,
    },
  }
}

export async function getPublishedPageSummary(slugRaw: string) {
  const slug = sanitizeSlugQueryValue(slugRaw)
  if (!slug) return null

  const payload = await getPayload({ config })
  const pageResult = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    depth: 0,
    limit: 1,
    ...publicRead,
  })
  const page = pageResult.docs[0]
  if (page) {
    return {
      slug,
      title: page.title,
      description: page.seo?.metaDescription ?? null,
      updatedAt: page.updatedAt,
      url: `${SITE_URL}/${slug}`,
      kind: 'page' as const,
    }
  }

  if (!(SERVICE_LANDING_SLUGS as readonly string[]).includes(slug)) {
    return null
  }

  const serviceResult = await payload.find({
    collection: 'services',
    where: { slug: { equals: slug } },
    depth: 0,
    limit: 1,
    ...publicRead,
  })
  const service = serviceResult.docs[0]
  if (!service) return null

  return {
    slug,
    title: service.title,
    description: null,
    updatedAt: service.updatedAt,
    url: `${SITE_URL}/${slug}`,
    kind: 'service' as const,
  }
}

export async function listHealthMallProducts(limit = 24) {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'products',
    sort: 'title',
    limit: Math.min(Math.max(limit, 1), 50),
    depth: 0,
    ...publicRead,
  })

  return result.docs.map((product) => ({
    title: product.title,
    slug: product.slug,
    shortDescription: product.shortDescription ?? null,
    price: product.price ?? null,
    url: product.slug ? `${SITE_URL}/health-mall/${product.slug}` : null,
    path: product.slug ? `/health-mall/${product.slug}` : null,
    shopUrl: product.externalUrl ?? null,
  }))
}