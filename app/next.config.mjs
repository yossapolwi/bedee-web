import { withPayload } from '@payloadcms/next/withPayload'

import { legacySeoRedirects } from './legacySeoRedirects.mjs'
import { legalPageRedirects } from './legalPageRedirects.mjs'
import { baselineSecurityHeaders, frontendSecurityHeaders } from './securityHeaders.mjs'

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: baselineSecurityHeaders,
      },
      {
        source: '/((?!admin|api).*)',
        headers: frontendSecurityHeaders,
      },
    ]
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'www.bedee.com' },
      { protocol: 'https', hostname: '*.public.blob.vercel-storage.com' },
    ],
  },
  // Old WordPress URLs must keep working after migration.
  async redirects() {
    return [
      {
        source: '/articles/:category/:slug',
        destination: '/article/:category/:slug',
        permanent: true,
      },
      {
        source: '/articles/:category/:slug/',
        destination: '/article/:category/:slug',
        permanent: true,
      },
      {
        source: '/article/:category/:slug/',
        destination: '/article/:category/:slug',
        permanent: true,
      },
      {
        source: '/news-and-activities/page/:page',
        destination: '/news-activities?page=:page',
        permanent: true,
      },
      {
        source: '/news-and-activities',
        destination: '/news-activities',
        permanent: true,
      },
      {
        source: '/news-and-activities/:slug',
        destination: '/news-activities/:slug',
        permanent: true,
      },
      ...legacySeoRedirects,
      ...legalPageRedirects,
    ]
  },
}

export default withPayload(nextConfig)
