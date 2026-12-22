import { getPublishedPageSummary } from '@/lib/aiPublicContent'

export const dynamic = 'force-dynamic'

type Params = { slug: string }

export async function GET(_request: Request, { params }: { params: Promise<Params> }) {
  const { slug } = await params
  const page = await getPublishedPageSummary(slug)
  if (!page) {
    return Response.json({ error: 'Not found' }, { status: 404 })
  }
  return Response.json({ page })
}