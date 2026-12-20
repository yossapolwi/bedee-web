import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { buildAiPluginManifest, buildOpenApiYaml } from './openapiSpec'

describe('buildOpenApiYaml', () => {
  it('documents ai content endpoints', () => {
    const yaml = buildOpenApiYaml('https://www.bedee.com')
    assert.match(yaml, /\/api\/ai\/articles/)
    assert.match(yaml, /listArticles/)
    assert.match(yaml, /\/llms\.txt/)
  })
})

describe('buildAiPluginManifest', () => {
  it('points to well-known openapi url', () => {
    const manifest = buildAiPluginManifest('https://www.bedee.com')
    assert.equal(manifest.schema_version, 'v1')
    const api = manifest.api as { url?: string }
    assert.equal(api.url, 'https://www.bedee.com/openapi.yaml')
  })
})