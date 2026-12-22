import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  bedeeWebsiteId,
  buildBedeeOrganization,
  buildBedeeWebPage,
} from './bedeeOrganizationSchema'

describe('buildBedeeOrganization', () => {
  it('includes legal name and stable @id', () => {
    const org = buildBedeeOrganization()
    assert.equal(org['@type'], 'Organization')
    assert.match(String(org['@id']), /#organization$/)
    assert.ok(org.legalName)
  })
})

describe('buildBedeeWebPage', () => {
  it('links page to website and organization', () => {
    const page = buildBedeeWebPage({ path: '/contact-us', name: 'ติดต่อเรา' })
    assert.equal(page['@type'], 'WebPage')
    assert.deepEqual(page.isPartOf, { '@id': bedeeWebsiteId() })
  })
})