import { listPublishedArticles } from '@/lib/aiPublicContent'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const limit = Number(searchParams.get('limit') ?? '20')
  const articles = await listPublishedArticles(Number.isFinite(limit) ? limit : 20)
  return Response.json({ articles })
}