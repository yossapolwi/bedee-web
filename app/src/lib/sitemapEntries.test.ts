import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { collectSitemapUrls, dedupeSitemapEntries } from './sitemapEntries'

describe('dedupeSitemapEntries', () => {
  it('keeps one row per URL and prefers the newest lastModified', () => {
    const url = 'https://www.bedee.com/telepharmacy'
    const result = dedupeSitemapEntries([
      { url, lastModified: '2026-01-01T00:00:00.000Z' },
      { url, lastModified: '2026-06-01T00:00:00.000Z' },
    ])
    assert.equal(result.length, 1)
    assert.equal(result[0].lastModified, '2026-06-01T00:00:00.000Z')
  })

  it('returns sorted URLs', () => {
    const urls = collectSitemapUrls([
      { url: 'https://www.bedee.com/z', lastModified: '2026-01-01' },
      { url: 'https://www.bedee.com/a', lastModified: '2026-01-02' },
    ])
    assert.deepEqual(urls, ['https://www.bedee.com/a', 'https://www.bedee.com/z'])
  })
})