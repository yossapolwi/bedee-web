/** Part I SEO audit — canonical header/footer nav (also used by seed-nav-footer-doctors). */

export type NavChildSeed = { label: string; url: string }
export type NavItemSeed = { label: string; url: string; children?: NavChildSeed[] }

export const SEO_AUDIT_HEADER_NAV: NavItemSeed[] = [
  {
    label: 'บริการของเรา',
    url: '#',
    children: [
      { label: 'ปรึกษาหมอ', url: '/teleconsultation' },
      { label: 'ปรึกษาเภสัชกร', url: '/telepharmacy' },
      { label: 'ช้อปสินค้าสุขภาพ', url: '/health-mall' },
      { label: 'ช้อปแพ็กสุขภาพ', url: '/health-plaza' },
    ],
  },
  { label: 'โปรโมชันล่าสุด', url: '/promotions' },
  {
    label: 'บทความ',
    url: '#',
    children: [
      { label: 'บทความสุขภาพ', url: '/article' },
      { label: 'ข่าวสารและกิจกรรม', url: '/news-activities' },
    ],
  },
  { label: 'สำหรับองค์กร', url: '/corporate' },
  { label: 'คำถามที่พบบ่อย', url: '/faqs' },
  { label: 'ติดต่อเรา', url: '/contact-us' },
]

export const SEO_AUDIT_FOOTER_SERVICE_LINKS: NavChildSeed[] = [
  { label: 'ปรึกษาหมอ', url: '/teleconsultation' },
  { label: 'ปรึกษาเภสัชกร', url: '/telepharmacy' },
  { label: 'ช้อปสินค้าสุขภาพ', url: '/health-mall' },
  { label: 'ช้อปแพ็กสุขภาพ', url: '/health-plaza' },
]

export const SEO_AUDIT_HEADER_SERVICE_LINKS: NavChildSeed[] =
  SEO_AUDIT_HEADER_NAV.find((item) => item.label === 'บริการของเรา')?.children ?? []