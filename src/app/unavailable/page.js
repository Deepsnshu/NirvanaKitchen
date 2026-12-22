export const metadata = {
  title: 'Website Temporarily Unavailable',
  description:
    'This site is currently offline due to pending administrative / billing verification.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function UnavailablePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900/90 p-7 sm:p-10 shadow-2xl text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-400 mb-3">
          Service Notice · 503
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
          Website Temporarily Unavailable
        </h1>

        <p className="text-sm sm:text-base leading-relaxed text-slate-300">
          This site is currently offline due to pending administrative / billing
          verification. Please contact the site administrator for assistance.
        </p>

        <div className="mt-8 border-t border-slate-800 pt-5 text-xs text-slate-500">
          Status: Temporarily Suspended Pending Verification
        </div>
      </div>
    </main>
  )
}
