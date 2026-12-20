import { buildOpenApiYaml } from '@/lib/openapiSpec'

export const dynamic = 'force-dynamic'

export async function GET() {
  return new Response(buildOpenApiYaml(), {
    headers: {
      'Content-Type': 'application/yaml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}