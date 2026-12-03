export default function robots() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nirvanacommercialkitchen.com'
  ).replace(/\/+$/, '')

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
