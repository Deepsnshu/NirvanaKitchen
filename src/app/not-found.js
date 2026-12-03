import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Page Not Found | Nirvana Niche Products Private Limited',
  description: 'The requested page could not be found on Nirvana Niche Products Private Limited.',
}

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[65vh] bg-brand-light flex items-center justify-center py-16">
        <div className="site-container text-center max-w-xl">
          <span className="section-label">404 — Page Not Found</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mt-2">
            We Could Not Find That Page
          </h1>
          <span className="red-bar mx-auto" />
          <p className="text-sm sm:text-base text-brand-charcoal/80 leading-relaxed mb-8">
            The link you followed may have moved or been updated. Explore our commercial kitchen equipment catalogue or reach out to our engineering team directly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/" className="btn-primary w-full sm:w-auto">
              Back to Homepage
            </Link>
            <Link href="/products" className="btn-outline w-full sm:w-auto">
              Browse Products
            </Link>
            <Link href="/contact" className="btn-outline w-full sm:w-auto">
              Contact Us
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
