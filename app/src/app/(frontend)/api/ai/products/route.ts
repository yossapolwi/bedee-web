import { listHealthMallProducts } from '@/lib/aiPublicContent'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const limit = Number(searchParams.get('limit') ?? '24')
  const products = await listHealthMallProducts(Number.isFinite(limit) ? limit : 24)
  return Response.json({ products })
}