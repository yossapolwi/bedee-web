import { getPublishedArticle } from '@/lib/aiPublicContent'

export const dynamic = 'force-dynamic'

type Params = { category: string; slug: string }

export async function GET(_request: Request, { params }: { params: Promise<Params> }) {
  const { category, slug } = await params
  const article = await getPublishedArticle(category, slug)
  if (!article) {
    return Response.json({ error: 'Not found' }, { status: 404 })
  }
  return Response.json({ article })
}