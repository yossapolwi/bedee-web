const BRAND_SUFFIX = ' | BeDee by BDMS'

type SeoFields = {
  slug: string
  pageTitle: string
  cmsMetaTitle?: string | null
  cmsMetaDescription?: string | null
}

/** Audit Part III — default titles/descriptions when CMS values are missing or too thin. */
export const STATIC_PAGE_SEO: Record<string, { title: string; description: string }> = {
  teleconsultation: {
    title: `ปรึกษาแพทย์ออนไลน์กับทีมแพทย์เครือ BDMS ผ่านแอป BeDee${BRAND_SUFFIX}`,
    description:
      'ปรึกษาแพทย์ออนไลน์ผ่านแอป BeDee คุยกับแพทย์จากเครือโรงพยาบาล BDMS รับใบสั่งยาและคำแนะนำการรักษาอย่างปลอดภัย ดาวน์โหลดแอปเพื่อเริ่มปรึกษาได้ทันที',
  },
  'health-mall': {
    title: `ช้อปสินค้าสุขภาพและยาคุณภาพออนไลน์ผ่าน BeDee Health Mall${BRAND_SUFFIX}`,
    description:
      'เลือกซื้อยา วิตามิน และผลิตภัณฑ์ดูแลสุขภาพจาก BeDee Health Mall พร้อมคำแนะนำจากเภสัชกร จัดส่งถึงบ้านทั่วประเทศไทยภายใต้มาตรฐานเครือ BDMS',
  },
  'health-plaza': {
    title: `ช้อปแพ็กเกจสุขภาพและบริการตรวจสุขภาพออนไลน์${BRAND_SUFFIX}`,
    description:
      'แพ็กเกจตรวจสุขภาพและบริการสุขภาพคุ้มค่าจาก BeDee Health Plaza เลือกแพ็กที่เหมาะกับคุณ จองและชำระผ่านแอป BeDee by BDMS ได้สะดวก',
  },
  faqs: {
    title: `คำถามที่พบบ่อยเกี่ยวกับบริการ BeDee${BRAND_SUFFIX}`,
    description:
      'รวมคำตอบข้อสงสัยเกี่ยวกับการปรึกษาแพทย์และเภสัชกรออนไลน์ การสั่งยา การจัดส่ง และการใช้งานแอป BeDee by BDMS',
  },
}

export const CONTACT_PAGE_SEO = {
  title: `ติดต่อเรา แอปขายยาออนไลน์ BeDee by BDMS`,
  description:
    'ติดต่อทีม BeDee by BDMS บริษัท เฮลท์ พลาซ่า จำกัด สอบถามบริการปรึกษาแพทย์และเภสัชกรออนไลน์ ส่งข้อความหรือโทร 0 2310 3899 จันทร์–ศุกร์ 9:00–18:00 น.',
}

export function resolveMarketingPageSeo({ slug, pageTitle, cmsMetaTitle, cmsMetaDescription }: SeoFields): {
  title: string
  description: string | undefined
} {
  const fallback = STATIC_PAGE_SEO[slug]
  const title = cmsMetaTitle?.trim() || fallback?.title || pageTitle
  let description = cmsMetaDescription?.trim() || fallback?.description

  if (!cmsMetaTitle?.trim() && title === pageTitle && fallback?.title) {
    return { title: fallback.title, description }
  }

  if (!cmsMetaDescription?.trim() && title === pageTitle && fallback) {
    description = fallback.description
  }

  return { title, description }
}

export function resolveArticleSeo(post: {
  title: string
  excerpt?: string | null
  seo?: { metaTitle?: string | null; metaDescription?: string | null } | null
}): { title: string; description: string | undefined } {
  const h1 = post.title
  let title = post.seo?.metaTitle?.trim() || h1
  if (title === h1) {
    title = `${h1}${BRAND_SUFFIX}`
  }
  const description = post.seo?.metaDescription?.trim() || post.excerpt?.trim() || undefined
  return { title, description }
}

export function articleAuthorForDisplay(author: { name?: string | null } | null | undefined): string {
  return author?.name?.trim() || 'ทีมแพทย์และเภสัชกร BeDee by BDMS'
}

export function articleAuthorJsonLd(author: { name?: string | null } | null | undefined) {
  const name = articleAuthorForDisplay(author)
  if (author?.name?.trim()) {
    return { '@type': 'Person' as const, name }
  }
  return {
    '@type': 'Organization' as const,
    name,
    parentOrganization: { '@type': 'Organization' as const, name: 'BeDee' },
  }
}