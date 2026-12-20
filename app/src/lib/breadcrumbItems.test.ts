import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { articlePostBreadcrumbs, servicePageBreadcrumbs } from './breadcrumbItems'

describe('servicePageBreadcrumbs', () => {
  it('builds home > service trail', () => {
    const items = servicePageBreadcrumbs('ปรึกษาเภสัชกร', 'telepharmacy')
    assert.equal(items.length, 2)
    assert.equal(items[0].href, '/')
    assert.equal(items[1].label, 'ปรึกษาเภสัชกร')
    assert.equal(items[1].href, '/telepharmacy')
  })
})

describe('articlePostBreadcrumbs', () => {
  it('includes category when present', () => {
    const items = articlePostBreadcrumbs('Post title', { name: 'ทั่วไป', slug: 'gen-med' }, '/article/gen-med/post')
    assert.equal(items.length, 4)
    assert.equal(items[2].href, '/article?category=gen-med')
    assert.equal(items[3].label, 'Post title')
  })
})