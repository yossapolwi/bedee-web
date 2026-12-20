import Image from 'next/image'
import Link from 'next/link'

import { FooterSocialIcon, FOOTER_SOCIAL_LABELS } from '@/components/FooterSocialIcon'
import { APPSTORE_URL, PLAYSTORE_URL } from '@/lib/companyContact'
import { CONVERSION_NAV_LINKS, LINE_OFFICIAL_URL } from '@/lib/conversionLinks'

type SocialLink = { platform?: 'facebook' | 'line' | 'instagram' | null; url?: string | null }

export function ArticleConversionAside({ socialLinks }: { socialLinks: SocialLink[] }) {
  const activeSocial = socialLinks.filter((l) => l.platform && l.url)

  return (
    <aside className="space-y-6 lg:sticky lg:top-28">
      <div className="rounded-2xl border border-[#e8eef8] bg-[#f5f9ff] p-5">
        <h2 className="text-base font-semibold text-primary">บริการ BeDee</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {CONVERSION_NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="font-medium text-secondary hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={LINE_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-secondary hover:underline"
            >
              แชทผ่าน LINE
            </a>
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-[#e8eef8] p-5">
        <h2 className="text-base font-semibold text-primary">ดาวน์โหลดแอป</h2>
        <div className="mt-3 flex flex-col gap-2">
          <a href={APPSTORE_URL} target="_blank" rel="noopener noreferrer" aria-label="App Store">
            <Image src="/app-badges/apple-icon.svg" alt="" width={207} height={62} className="h-9 w-auto" />
          </a>
          <a href={PLAYSTORE_URL} target="_blank" rel="noopener noreferrer" aria-label="Google Play">
            <Image src="/app-badges/google-icon.svg" alt="" width={207} height={62} className="h-9 w-auto" />
          </a>
        </div>
      </div>

      {activeSocial.length ? (
        <div className="rounded-2xl border border-[#e8eef8] p-5">
          <h2 className="text-base font-semibold text-primary">ติดตามเรา</h2>
          <ul className="mt-3 flex flex-wrap gap-1">
            {activeSocial.map((link, i) => {
              const platform = link.platform!
              return (
                <li key={i}>
                  <a
                    href={link.url!}
                    aria-label={FOOTER_SOCIAL_LABELS[platform]}
                    className="inline-flex rounded-full p-1 text-muted hover:text-secondary"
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
    </aside>
  )
}