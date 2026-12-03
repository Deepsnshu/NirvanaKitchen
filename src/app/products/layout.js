export const metadata = {
  title: 'Commercial Kitchen Equipment & Products | Nirvana Niche Products Private Limited',
  description:
    'Browse 50+ commercial kitchen equipment models engineered in SS 202/204/304/316 — cooking ranges, stock pot burners, commercial refrigerators, display counters, washing equipment, tables, trolleys, and bakery systems.',
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'Commercial Kitchen Equipment Catalogue | Nirvana Niche Products Private Limited',
    description:
      'Explore heavy-duty commercial cooking, refrigeration, bakery, warewashing, display counter, and stainless steel kitchen equipment.',
    url: '/products',
    images: [{ url: '/images/og-share.jpg', width: 1200, height: 630 }],
  },
}

export default function ProductsLayout({ children }) {
  return children
}
