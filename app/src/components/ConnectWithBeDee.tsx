import Image from 'next/image'
import Link from 'next/link'

import { FOOTER_SOCIAL_LABELS, FooterSocialIcon } from '@/components/FooterSocialIcon'
import { APPSTORE_URL, PLAYSTORE_URL } from '@/lib/companyContact'

type SocialLink = { platform?: 'facebook' | 'line' | 'instagram' | null; url?: string | null }

export function ConnectWithBeDee({
  socialLinks,
  heading = 'ติดต่อและดาวน์โหลดแอป',
}: {
  socialLinks: SocialLink[]
  heading?: string
}) {
  const activeSocial = socialLinks.filter((l) => l.platform && l.url)

  return (
    <section className="mt-10 rounded-2xl border border-[#e8eef8] bg-panel-2 p-6">
      <h2 className="text-lg font-semibold text-primary">{heading}</h2>
      {activeSocial.length ? (
        <div className="mt-4">
          <p className="text-sm font-medium text-ink">Our Social Media</p>
          <ul className="mt-2 flex flex-wrap items-center gap-1">
            {activeSocial.map((link, i) => {
              const platform = link.platform!
              return (
                <li key={i}>
                  <a
                    href={link.url!}
                    aria-label={FOOTER_SOCIAL_LABELS[platform]}
                    className="inline-flex rounded-full p-1 text-muted transition-colors hover:bg-white hover:text-secondary focus-visible:outline-none focus-visible:[box-shadow:0_0_0_3px_rgba(49,125,245,0.4)]"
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
      <p className="mt-4 text-sm font-medium text-ink">ดาวน์โหลดแอปพลิเคชัน BeDee</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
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
    </section>
  )
}