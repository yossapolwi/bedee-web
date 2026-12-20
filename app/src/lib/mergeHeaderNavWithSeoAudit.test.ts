import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { mergeHeaderNavWithSeoAudit } from './mergeHeaderNavWithSeoAudit'

const LEGACY_HEADER = [
  {
    label: 'บริการของเรา',
    url: '#',
    children: [
      { label: 'ปรึกษาหมอ', url: '/teleconsultation' },
      { label: 'ปรึกษาเภสัชกร', url: '/telepharmacy' },
      { label: 'ช้อปสินค้าสุขภาพ', url: '/health-mall' },
      { label: 'ช้อปแพ็กสุขภาพ', url: 'https://shop.bedee.com/th/package' },
    ],
  },
  { label: 'ติดต่อเรา', url: '/contact-us' },
]

describe('mergeHeaderNavWithSeoAudit', () => {
  it('injects /faqs before contact when CMS omits it', () => {
    const merged = mergeHeaderNavWithSeoAudit(LEGACY_HEADER)
    const urls = merged.map((item) => item.url)
    assert.ok(urls.includes('/faqs'))
    assert.equal(urls.indexOf('/faqs'), urls.indexOf('/contact-us') - 1)
  })

  it('adds /health-plaza to services without removing shop link', () => {
    const merged = mergeHeaderNavWithSeoAudit(LEGACY_HEADER)
    const services = merged.find((item) => item.label === 'บริการของเรา')
    const childUrls = (services?.children ?? []).map((c) => c.url)
    assert.ok(childUrls.includes('/health-plaza'))
    assert.ok(childUrls.some((u) => u?.includes('shop.bedee.com')))
  })
})