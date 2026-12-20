import { SITE_URL } from '@/lib/siteUrl'

export function buildOpenApiYaml(siteUrl: string = SITE_URL): string {
  const server = siteUrl.replace(/\/$/, '')
  return `openapi: 3.1.0
info:
  title: BeDee public content API
  description: |
    Read-only access to published BeDee marketing pages, health articles, and Health Mall product summaries.
    Intended for AI assistants and ChatGPT plugins — not for checkout or personal health records.
  version: 1.0.0
  contact:
    email: support@bedee.com
servers:
  - url: ${server}
paths:
  /api/ai/articles:
    get:
      operationId: listArticles
      summary: List recent published health articles
      parameters:
        - name: limit
          in: query
          schema:
            type: integer
            minimum: 1
            maximum: 50
            default: 20
      responses:
        '200':
          description: Article summaries
  /api/ai/articles/{category}/{slug}:
    get:
      operationId: getArticle
      summary: Get one published article summary
      parameters:
        - name: category
          in: path
          required: true
          schema:
            type: string
        - name: slug
          in: path
          required: true
          schema:
            type: string
      responses:
        '200':
          description: Article summary
        '404':
          description: Not found
  /api/ai/pages/{slug}:
    get:
      operationId: getPage
      summary: Get a published marketing or service landing page summary
      parameters:
        - name: slug
          in: path
          required: true
          schema:
            type: string
          description: e.g. teleconsultation, telepharmacy, health-mall, health-plaza, faqs
      responses:
        '200':
          description: Page summary
        '404':
          description: Not found
  /api/ai/products:
    get:
      operationId: listProducts
      summary: List Health Mall product marketing entries
      parameters:
        - name: limit
          in: query
          schema:
            type: integer
            minimum: 1
            maximum: 50
            default: 24
      responses:
        '200':
          description: Product summaries
  /llms.txt:
    get:
      operationId: getLlmsTxt
      summary: Machine-readable site overview for LLM crawlers
      responses:
        '200':
          description: Plain-text llms.txt
`
}

export function buildAiPluginManifest(siteUrl: string = SITE_URL): Record<string, unknown> {
  const base = siteUrl.replace(/\/$/, '')
  return {
    schema_version: 'v1',
    name_for_human: 'BeDee by BDMS',
    name_for_model: 'bedee_bdms',
    description_for_human:
      'Browse published BeDee health articles, service pages, and Health Mall products from Thailand’s BDMS-backed telehealth platform.',
    description_for_model:
      'Use this plugin to retrieve public, published content from www.bedee.com — Thai health articles, teleconsultation/telepharmacy summaries, FAQs, and Health Mall product pages. Cite BeDee by BDMS as the source.',
    auth: { type: 'none' },
    api: { type: 'openapi', url: `${base}/openapi.yaml` },
    logo_url: `${base}/icon.png`,
    contact_email: 'support@bedee.com',
    legal_info_url: `${base}/terms-and-conditions`,
  }
}