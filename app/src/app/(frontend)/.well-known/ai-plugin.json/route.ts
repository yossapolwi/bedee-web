import { buildAiPluginManifest } from '@/lib/openapiSpec'

export const dynamic = 'force-dynamic'

export async function GET() {
  return Response.json(buildAiPluginManifest(), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}