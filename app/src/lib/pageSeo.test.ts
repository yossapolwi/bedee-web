import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  articleAuthorForDisplay,
  articleAuthorJsonLd,
  resolveArticleSeo,
  resolveMarketingPageSeo,
} from './pageSeo'

describe('resolveMarketingPageSeo', () => {
  it('uses static teleconsultation title distinct from page H1', () => {
    const { title } = resolveMarketingPageSeo({
      slug: 'teleconsultation',
      pageTitle: 'ปรึกษาแพทย์ออนไลน์',
    })
    assert.notEqual(title, 'ปรึกษาแพทย์ออนไลน์')
    assert.match(title, /BeDee/)
  })

  it('prefers CMS meta when provided', () => {
    const { title } = resolveMarketingPageSeo({
      slug: 'teleconsultation',
      pageTitle: 'H1',
      cmsMetaTitle: 'Custom title from CMS',
    })
    assert.equal(title, 'Custom title from CMS')
  })
})

describe('resolveArticleSeo', () => {
  it('suffixes title when meta title equals H1', () => {
    const { title } = resolveArticleSeo({ title: 'วัคซีนไวรัสตับอักเสบบี' })
    assert.notEqual(title, 'วัคซีนไวรัสตับอักเสบบี')
    assert.match(title, /BeDee/)
  })
})

describe('articleAuthorForDisplay', () => {
  it('falls back to editorial team label', () => {
    assert.match(articleAuthorForDisplay(null), /BeDee/)
  })

  it('uses doctor name in JSON-LD when set', () => {
    const json = articleAuthorJsonLd({ name: 'พญ.ตัวอย่าง' })
    assert.equal(json['@type'], 'Person')
    assert.equal(json.name, 'พญ.ตัวอย่าง')
  })
})