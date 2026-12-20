import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { legacySeoRedirects } from './legacySeoRedirects.mjs'

describe('legacySeoRedirects', () => {
  it('maps legacy article list paths directly to /article', () => {
    const hit = legacySeoRedirects.find((r) => r.source === '/articles')
    assert.ok(hit)
    assert.equal(hit.destination, '/article')
  })

  it('maps WordPress sitemap files to /sitemap.xml', () => {
    const wp = legacySeoRedirects.find((r) => r.source === '/wp-sitemap.xml')
    assert.ok(wp)
    assert.equal(wp.destination, '/sitemap.xml')
  })

  it('has no duplicate source paths', () => {
    const sources = legacySeoRedirects.map((r) => r.source)
    assert.equal(sources.length, new Set(sources).size)
  })
})