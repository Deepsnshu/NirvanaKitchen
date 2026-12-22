import './globals.css'
import Script from 'next/script'
import WhatsAppButton from '@/components/WhatsAppButton'
import { SITE_ON_HOLD } from '@/config/siteStatus'

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nirvanacommercialkitchen.com'
).replace(/\/+$/, '')

const RAW_GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || ''
const GA_ID = /^(G|GT|AW)-[A-Z0-9-]+$/i.test(RAW_GA_ID) ? RAW_GA_ID : ''

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Nirvana Niche Products Private Limited',
  url: SITE_URL,
  logo: `${SITE_URL}/images/og-share.jpg`,
  image: `${SITE_URL}/images/og-share.jpg`,
  description:
    'ISO 9001:2015 certified commercial kitchen equipment manufacturer and turnkey kitchen solutions provider in Noida, proud to be part of Samvardhana Motherson.',
  telephone: '+91-7303090998',
  email: 'Info.nnpplindia@motherson.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Plot No. D 59-60, Sector-6',
    addressLocality: 'Noida',
    addressRegion: 'Uttar Pradesh',
    postalCode: '201301',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '09:30',
      closes: '18:30',
    },
  ],
  parentOrganization: {
    '@type': 'Organization',
    name: 'Samvardhana Motherson',
  },
}

const DEFAULT_METADATA = {
  metadataBase: new URL(SITE_URL),
  title:
    'Nirvana Niche Products Private Limited | Commercial Kitchen Solutions & Equipment',
  description:
    'Nirvana Niche Products Private Limited — Complete Commercial Kitchen Solutions. Design, supply, installation, and support for hotels, restaurants, hospitals, and institutions. ISO 9001:2015 certified. Proud to be part of Samvardhana Motherson.',
  keywords:
    'commercial kitchen, kitchen equipment, nirvana kitchen, nirvana niche products, cooking range, bulk cooking, refrigeration, custom stainless steel fabrication, noida',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Nirvana Niche Products Private Limited',
    title:
      'Nirvana Niche Products Private Limited | Complete Commercial Kitchen Solutions',
    description:
      'ISO 9001:2015 certified commercial kitchen equipment manufacturing, SS 202/204/304/316 custom fabrication, and turnkey kitchen installations across India.',
    images: [
      {
        url: '/images/og-share.jpg',
        width: 1200,
        height: 630,
        alt: 'Nirvana Niche Products Private Limited — Commercial Kitchen Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Nirvana Niche Products Private Limited | Commercial Kitchen Solutions',
    description:
      'Complete Commercial Kitchen Solutions — Design, Supply, Installation & Support across India.',
    images: ['/images/og-share.jpg'],
  },
}

export function generateMetadata() {
  if (SITE_ON_HOLD) {
    return {
      metadataBase: new URL(SITE_URL),
      title: 'Website Temporarily Unavailable',
      description:
        'This site is currently offline due to pending administrative / billing verification.',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  return DEFAULT_METADATA
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#232424',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {!SITE_ON_HOLD ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(ORGANIZATION_SCHEMA),
            }}
          />
        ) : null}
      </head>
      <body
        className={`antialiased min-h-screen ${
          SITE_ON_HOLD
            ? 'bg-slate-950 text-slate-100'
            : 'text-brand-charcoal bg-brand-white selection:bg-brand-red selection:text-white'
        }`}
      >
        {children}
        {!SITE_ON_HOLD ? <WhatsAppButton /> : null}

        {!SITE_ON_HOLD && GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  )
}
