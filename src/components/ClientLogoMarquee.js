import Image from 'next/image'

/**
 * Horizontal infinite client logo marquee displaying ~2 logos on mobile,
 * ~3 on tablet, and ~4 on desktop with continuous right-to-left motion.
 */
export default function ClientLogoMarquee({ clients = [] }) {
  const validClients = clients.filter((client) => client && client.logo)
  if (validClients.length === 0) return null

  const renderGroup = (isDuplicate = false) => (
    <ul
      className={`client-marquee-group${isDuplicate ? ' client-marquee-group-clone' : ''}`}
      aria-hidden={isDuplicate ? 'true' : undefined}
    >
      {validClients.map((client) => (
        <li
          key={`${isDuplicate ? 'clone' : 'primary'}-${client.name}`}
          className="client-marquee-item"
        >
          <div className="h-24 sm:h-28 lg:h-32 w-full px-4 py-3 sm:px-6 sm:py-4 lg:px-7 lg:py-5 rounded-xl border border-brand-border bg-white shadow-sm flex items-center justify-center hover:border-brand-red/60 hover:shadow-card transition-all duration-300">
            <Image
              src={client.logo}
              alt={isDuplicate ? '' : `${client.name} logo`}
              width={client.width}
              height={client.height}
              loading="eager"
              decoding="async"
              unoptimized
              draggable={false}
              className="max-h-[66px] sm:max-h-[76px] lg:max-h-[82px] max-w-[88%] sm:max-w-[86%] w-auto h-auto object-contain select-none"
            />
          </div>
        </li>
      ))}
    </ul>
  )

  return (
    <div
      className="client-marquee-viewport mb-12 py-1"
      role="region"
      aria-label="Client brand logos"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-3 sm:w-5 bg-gradient-to-r from-brand-light to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-3 sm:w-5 bg-gradient-to-l from-brand-light to-transparent z-10"
        aria-hidden="true"
      />
      <div className="client-marquee-track">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  )
}
