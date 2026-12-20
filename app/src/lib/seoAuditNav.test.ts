import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  SEO_AUDIT_FOOTER_SERVICE_LINKS,
  SEO_AUDIT_HEADER_NAV,
  SEO_AUDIT_HEADER_SERVICE_LINKS,
} from './seoAuditNav'

describe('SEO audit Part I navigation', () => {
  it('header services dropdown matches footer services links', () => {
    assert.deepEqual(
      SEO_AUDIT_HEADER_SERVICE_LINKS.map((l) => l.url),
      SEO_AUDIT_FOOTER_SERVICE_LINKS.map((l) => l.url),
    )
  })

  it('includes /faqs in header', () => {
    const faqs = SEO_AUDIT_HEADER_NAV.find((item) => item.url === '/faqs')
    assert.ok(faqs)
    assert.equal(faqs?.label, 'คำถามที่พบบ่อย')
  })

  it('includes health-plaza in services dropdown', () => {
    assert.ok(SEO_AUDIT_HEADER_SERVICE_LINKS.some((l) => l.url === '/health-plaza'))
  })
})