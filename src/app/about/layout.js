export const metadata = {
  title: 'About Us | Nirvana Niche Products Private Limited',
  description:
    'Learn about Nirvana Niche Products Private Limited (Proud to be part of Samvardhana Motherson). ISO 9001:2015 certified commercial kitchen equipment manufacturer in Sector-6, Noida with 1,000+ clients nationwide.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Us | Nirvana Niche Products Private Limited',
    description:
      'ISO 9001:2015 certified commercial kitchen equipment manufacturer in Noida, proud to be part of Samvardhana Motherson.',
    url: '/about',
    images: [{ url: '/images/og-share.jpg', width: 1200, height: 630 }],
  },
}

export default function AboutLayout({ children }) {
  return children
}
