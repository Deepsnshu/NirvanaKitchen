import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy | Nirvana Niche Products Private Limited',
  description:
    'Privacy Policy explaining how Nirvana Niche Products Private Limited collects, uses, and protects enquiry information submitted on our website.',
  alternates: {
    canonical: '/privacy-policy',
  },
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-brand-light">
        <section className="bg-brand-dark text-white py-12 sm:py-16 border-b border-brand-border">
          <div className="site-container">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-brand-red block mb-2">
              Corporate Compliance
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
              Privacy Policy
            </h1>
            <div className="w-16 h-1 bg-brand-red rounded-full mt-4" />
          </div>
        </section>

        <section className="section">
          <div className="site-container max-w-3xl">
            <div className="bg-white rounded-2xl border border-brand-border shadow-sm p-6 sm:p-8 space-y-6 text-sm text-brand-charcoal leading-relaxed">
              <p>
                <strong>Nirvana Niche Products Private Limited</strong> (Plot No. D 59–60, Sector-6, Noida, Uttar Pradesh 201301, India) respects your privacy and is committed to protecting the business and contact information you share through our website.
              </p>

              <div>
                <h2 className="text-base sm:text-lg font-bold text-brand-dark mb-2">
                  1. Information We Collect
                </h2>
                <p>
                  When you submit a quotation or enquiry form, we collect your full name, company or organization name, phone number, email address, equipment category selection, and project specification details.
                </p>
              </div>

              <div>
                <h2 className="text-base sm:text-lg font-bold text-brand-dark mb-2">
                  2. How We Use Your Information
                </h2>
                <p>
                  Your details are used solely to respond to commercial kitchen equipment enquiries, prepare factory quotations, schedule engineering consultations, and coordinate customer support or turnkey installations. We do not sell or rent customer information to third parties.
                </p>
              </div>

              <div>
                <h2 className="text-base sm:text-lg font-bold text-brand-dark mb-2">
                  3. Data Retention & Contact
                </h2>
                <p>
                  Enquiry records are retained internally for sales coordination and project tracking. To update or request deletion of your enquiry information, email{' '}
                  <a
                    href="mailto:Info.nnpplindia@motherson.com"
                    className="text-brand-red font-semibold hover:underline"
                  >
                    Info.nnpplindia@motherson.com
                  </a>{' '}
                  or call{' '}
                  <a
                    href="tel:+917303090998"
                    className="text-brand-red font-semibold hover:underline"
                  >
                    +91 7303090998
                  </a>
                  .
                </p>
              </div>

              <div className="pt-2">
                <Link href="/contact" className="btn-primary text-xs sm:text-sm">
                  Back to Contact & Enquiries
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
