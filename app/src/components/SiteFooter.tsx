import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import {
  APPSTORE_URL,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_HOURS,
  COMPANY_LEGAL_NAME,
  COMPANY_PHONE,
  COMPANY_PHONE_HREF,
  PLAYSTORE_URL,
} from '@/lib/companyContact'
import { FOOTER_SOCIAL_LABELS, FooterSocialIcon } from '@/components/FooterSocialIcon'

type FooterLink = { label?: string | null; url?: string | null }
type LinkGroup = { heading?: string | null; links?: FooterLink[] | null }
type SocialLink = { platform?: 'facebook' | 'line' | 'instagram' | null; url?: string | null }

export async function SiteFooter() {
  const payload = await getPayload({ config })
  const [footer, header] = await Promise.all([
    payload.findGlobal({ slug: 'footer', depth: 0 }),
    payload.findGlobal({ slug: 'header', depth: 1 }),
  ])
  const linkGroups = (footer?.linkGroups ?? []) as LinkGroup[]
  const socialLinks = (footer?.socialLinks ?? []) as SocialLink[]
  const logo =
    header?.logo && typeof header.logo === 'object' && header.logo.url ? header.logo : null

  return (
    <footer className="bg-footer-bg px-8 py-12">
      <div className="mx-auto flex max-w-5xl flex-wrap gap-12">
        <div className="w-full min-w-[240px] md:w-1/3">
          <Link href="/" aria-label="BeDee home" className="inline-block">
            {logo ? (
              <Image
                src={logo.url!}
                alt={logo.alt || 'BeDee'}
                width={140}
                height={40}
                className="h-10 w-auto object-contain"
              />
            ) : (
              <span className="text-xl font-bold text-primary">BeDee</span>
            )}
          </Link>
          {footer?.tagline && <p className="mt-2 text-sm text-muted">{footer.tagline}</p>}
          <div className="mt-6 space-y-2 text-sm text-muted">
            <p className="font-semibold text-ink">{COMPANY_LEGAL_NAME}</p>
            <p>{COMPANY_ADDRESS}</p>
            <p>
              <a href={COMPANY_PHONE_HREF} className="hover:text-secondary">
                {COMPANY_PHONE}
              </a>
            </p>
            <p>
              <a href={`mailto:${COMPANY_EMAIL}`} className="hover:text-secondary">
                {COMPANY_EMAIL}
              </a>
            </p>
            <p>{COMPANY_HOURS}</p>
          </div>
          {socialLinks.length ? (
            <div className="mt-6">
              <p className="text-sm font-semibold text-ink">Our Social Media</p>
              <ul className="mt-2 flex flex-wrap items-center gap-2">
                {socialLinks.map((link, i) => {
                  const platform = link.platform
                  if (!platform || !link.url) return null
                  return (
                    <li key={i}>
                      <a
                        href={link.url}
                        aria-label={FOOTER_SOCIAL_LABELS[platform]}
                        className="inline-flex rounded-full p-2 text-muted transition-colors hover:bg-white hover:text-secondary focus-visible:outline-none focus-visible:[box-shadow:0_0_0_3px_rgba(49,125,245,0.4)]"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FooterSocialIcon platform={platform} />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : null}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <a
              href={APPSTORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ดาวน์โหลดบน App Store"
              className="focus-visible:outline-none focus-visible:[box-shadow:0_0_0_3px_rgba(49,125,245,0.4)]"
            >
              <Image src="/app-badges/apple-icon.svg" alt="" width={207} height={62} className="h-9 w-auto" />
            </a>
            <a
              href={PLAYSTORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ดาวน์โหลดบน Google Play"
              className="focus-visible:outline-none focus-visible:[box-shadow:0_0_0_3px_rgba(49,125,245,0.4)]"
            >
              <Image src="/app-badges/google-icon.svg" alt="" width={207} height={62} className="h-9 w-auto" />
            </a>
          </div>
        </div>
        {linkGroups.map((group, i) => (
          <div key={i}>
            <p className="font-semibold text-ink">{group.heading}</p>
            <ul className="mt-2 space-y-1">
              {(group.links ?? []).map((link: FooterLink, j: number) => (
                <li key={j}>
                  <a href={link.url || '#'} className="text-sm text-muted hover:text-secondary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-8 max-w-5xl border-t pt-4 text-sm text-muted">
        © Copyright 2026 BeDee All rights reserved.
      </div>
    </footer>
  )
}