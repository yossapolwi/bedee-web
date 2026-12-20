import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  buildListPageCanonicalPath,
  buildListPagePath,
  listPageRobots,
} from './listPageMetadata'

describe('buildListPagePath', () => {
  it('omits page for first page', () => {
    assert.equal(buildListPagePath('/article', {}), '/article')
    assert.equal(buildListPagePath('/article', { category: 'gen-med' }), '/article?category=gen-med')
  })

  it('includes page when greater than 1', () => {
    assert.equal(buildListPagePath('/article', { page: 2 }), '/article?page=2')
    assert.equal(
      buildListPagePath('/article', { category: 'gen-med', page: 3 }),
      '/article?category=gen-med&page=3',
    )
  })
})

describe('buildListPageCanonicalPath', () => {
  it('never includes page query param', () => {
    assert.equal(buildListPageCanonicalPath('/article', {}), '/article')
    assert.equal(buildListPageCanonicalPath('/article', { category: 'cancer' }), '/article?category=cancer')
    assert.equal(buildListPageCanonicalPath('/news-activities', {}), '/news-activities')
  })
})

describe('listPageRobots', () => {
  it('indexes only page 1', () => {
    assert.deepEqual(listPageRobots(1), { index: true, follow: true })
    assert.deepEqual(listPageRobots(2), { index: false, follow: true })
  })
})