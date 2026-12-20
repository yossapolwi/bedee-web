import {
  APPSTORE_URL,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_LEGAL_NAME,
  COMPANY_PHONE,
  PLAYSTORE_URL,
} from '@/lib/companyContact'
import { SITE_URL } from '@/lib/siteUrl'

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

export type OrganizationSchemaOptions = {
  logoUrl?: string | null
  sameAs?: string[]
}

export function bedeeOrganizationId(): string {
  return ORG_ID
}

export function bedeeWebsiteId(): string {
  return WEBSITE_ID
}

export function buildBedeeOrganization(options: OrganizationSchemaOptions = {}): Record<string, unknown> {
  const { logoUrl, sameAs } = options
  const socialDefaults = [APPSTORE_URL, PLAYSTORE_URL]
  const mergedSameAs = [...new Set([...(sameAs ?? []), ...socialDefaults])]

  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'BeDee',
    legalName: COMPANY_LEGAL_NAME,
    url: SITE_URL,
    email: COMPANY_EMAIL,
    telephone: COMPANY_PHONE,
    logo: logoUrl ? (logoUrl.startsWith('http') ? logoUrl : `${SITE_URL}${logoUrl}`) : undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY_ADDRESS,
      addressLocality: 'กรุงเทพมหานคร',
      addressCountry: 'TH',
    },
    parentOrganization: { '@type': 'Organization', name: 'BDMS', url: 'https://www.bdms.co.th' },
    sameAs: mergedSameAs.length ? mergedSameAs : undefined,
  }
}

export function buildBedeeWebSite(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'BeDee',
    url: SITE_URL,
    publisher: { '@id': ORG_ID },
    inLanguage: 'th',
  }
}

export function buildBedeeWebPage(params: {
  path: string
  name: string
  description?: string
  dateModified?: string
}): Record<string, unknown> {
  const url = params.path.startsWith('http') ? params.path : `${SITE_URL}${params.path.startsWith('/') ? params.path : `/${params.path}`}`
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: params.name,
    description: params.description,
    dateModified: params.dateModified,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  }
}

export function buildBedeeGraph(
  nodes: Record<string, unknown>[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  }
}