/**
 * Part II SEO audit — single-hop legacy URL fixes (redirect chains, old sitemaps, WP paths).
 * @type {import('next').Redirect[]}
 */
export const legacySeoRedirects = [
  { source: '/home', destination: '/', permanent: true },
  { source: '/home/', destination: '/', permanent: true },

  { source: '/articles', destination: '/article', permanent: true },
  { source: '/articles/', destination: '/article', permanent: true },

  {
    source: '/news-and-activities/:slug/',
    destination: '/news-activities/:slug',
    permanent: true,
  },
  {
    source: '/news-activities/:slug/',
    destination: '/news-activities/:slug',
    permanent: true,
  },

  { source: '/promotions/:slug', destination: '/promotion/:slug', permanent: true },
  { source: '/promotions/:slug/', destination: '/promotion/:slug', permanent: true },

  { source: '/wp-sitemap.xml', destination: '/sitemap.xml', permanent: true },
  { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
  { source: '/sitemap-index.xml', destination: '/sitemap.xml', permanent: true },
  { source: '/post-sitemap.xml', destination: '/sitemap.xml', permanent: true },
  { source: '/page-sitemap.xml', destination: '/sitemap.xml', permanent: true },
  { source: '/category-sitemap.xml', destination: '/sitemap.xml', permanent: true },
  { source: '/product-sitemap.xml', destination: '/sitemap.xml', permanent: true },
  { source: '/author-sitemap.xml', destination: '/sitemap.xml', permanent: true },

  { source: '/author/:path*', destination: '/', permanent: true },
  { source: '/tag/:path*', destination: '/', permanent: true },
  { source: '/category/:path*', destination: '/article', permanent: true },
]