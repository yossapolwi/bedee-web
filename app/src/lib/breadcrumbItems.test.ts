import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { articlePostBreadcrumbs, newsPostBreadcrumbs } from './breadcrumbItems'

describe('articlePostBreadcrumbs', () => {
  it('includes category when present', () => {
    const items = articlePostBreadcrumbs('Post title', { name: 'ทั่วไป', slug: 'gen-med' }, '/article/gen-med/post')
    assert.equal(items.length, 4)
    assert.equal(items[2].href, '/article?category=gen-med')
    assert.equal(items[3].label, 'Post title')
  })
})

describe('newsPostBreadcrumbs', () => {
  it('builds home > news list > post trail', () => {
    const items = newsPostBreadcrumbs('ข่าวตัวอย่าง', '/news-activities/sample')
    assert.equal(items.length, 3)
    assert.equal(items[1].href, '/news-activities')
    assert.equal(items[2].label, 'ข่าวตัวอย่าง')
  })
})