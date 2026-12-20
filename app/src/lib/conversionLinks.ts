import { APPSTORE_URL, PLAYSTORE_URL } from '@/lib/companyContact'

export const LINE_OFFICIAL_URL = 'https://line.me/ti/p/~@bedeebybdms'

export const CONVERSION_NAV_LINKS = [
  { label: 'ปรึกษาแพทย์', href: '/teleconsultation' },
  { label: 'ปรึกษาเภสัชกร', href: '/telepharmacy' },
  { label: 'ติดต่อเรา', href: '/contact-us' },
] as const

export type ServiceLandingCtaSlug = 'telepharmacy' | 'teleconsultation'

export function isServiceLandingCtaSlug(slug: string): slug is ServiceLandingCtaSlug {
  return slug === 'telepharmacy' || slug === 'teleconsultation'
}

export const SERVICE_LANDING_DUAL_CTA: Record<
  ServiceLandingCtaSlug,
  { primary: { label: string; href: string }; secondary: { label: string; href: string } }
> = {
  telepharmacy: {
    primary: { label: 'เริ่มปรึกษาเภสัชกร', href: LINE_OFFICIAL_URL },
    secondary: { label: 'ดาวน์โหลดแอปพลิเคชัน', href: APPSTORE_URL },
  },
  teleconsultation: {
    primary: { label: 'เริ่มปรึกษาแพทย์', href: APPSTORE_URL },
    secondary: { label: 'ดาวน์โหลดแอปพลิเคชัน', href: PLAYSTORE_URL },
  },
}