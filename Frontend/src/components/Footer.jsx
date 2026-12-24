import logoImg from '../assets/Logo.png'
import { buildWhatsAppUrl, NAV_LINKS, SITE_BRAND } from '../data/siteData'
import { NavLink } from '../router'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer
      className="relative bg-gradient-to-b from-[#0B1F3A] via-[#091a33] to-[#061224] pt-14 pb-8 text-white font-['Inter','Noto_Sans_Odia',system-ui,sans-serif]"
      id="footer"
    >
      <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_1fr_1.05fr]">
          {/* Col 1: Brand & About */}
          <div>
            <div className="flex items-center gap-3.5">
              <img
                src={logoImg}
                alt={`${SITE_BRAND.fullName} logo`}
                className="h-12 w-12 rounded-2xl border border-white/15 bg-white p-1 object-contain shadow-md"
              />
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white">
                  {SITE_BRAND.primary}
                </p>
                <span className="text-xs font-bold text-amber-400">
                  {SITE_BRAND.secondary}
                </span>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-[11px] font-extrabold tracking-wider text-amber-300 uppercase">
                About Us · ଆମ ବିଷୟରେ
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">
                Established in {SITE_BRAND.startedYear}, Smart Computer Academy &amp; Studio is an{' '}
                <strong className="text-white">Authorized OKCL Learning Center</strong> offering
                practical IT training (OS-CIT, OS-CIT A, OS-CIT A+, PGDCA) in our 18-PC lab alongside
                our in-house Creative Video Studio.
              </p>
            </div>

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-3" aria-label="Social and location links">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 transition-transform hover:-translate-y-0.5 hover:bg-white/20"
              >
                <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true">
                  <circle cx="16" cy="16" r="16" fill="#25D366" />
                  <path
                    fill="#FFFFFF"
                    d="M23.5 19.3c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.4.6-.6.2-.2.2-.4.4-.6.1-.2.1-.5 0-.7-.1-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.3 3.4 1.4 3.6c.2.2 2.5 3.8 6 5.3.8.4 1.5.6 2 .8.8.3 1.6.2 2.2.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5z"
                  />
                </svg>
              </a>

              <a
                href={SITE_BRAND.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube — Hrudayara Geeta & Nagen News"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 transition-transform hover:-translate-y-0.5 hover:bg-white/20"
              >
                <svg width="20" height="15" viewBox="0 0 24 17" aria-hidden="true">
                  <path
                    fill="#FF0000"
                    d="M23.5 2.65a3 3 0 0 0-2.1-2.12C19.55 0 12 0 12 0S4.45 0 2.6.53A3 3 0 0 0 .5 2.65C0 4.52 0 8.5 0 8.5s0 3.98.5 5.85a3 3 0 0 0 2.1 2.12C4.45 17 12 17 12 17s7.55 0 9.4-.53a3 3 0 0 0 2.1-2.12C24 12.48 24 8.5 24 8.5s0-3.98-.5-5.85z"
                  />
                  <polygon fill="#FFFFFF" points="9.6,12.1 15.8,8.5 9.6,4.9" />
                </svg>
              </a>

              <a
                href={SITE_BRAND.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Location"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 transition-transform hover:-translate-y-0.5 hover:bg-white/20"
              >
                <svg width="16" height="18" viewBox="0 0 24 28" aria-hidden="true">
                  <path fill="#EA4335" d="M12 0C5.37 0 0 5.37 0 12c0 3.04 1.13 5.81 3 7.93L12 12 6.8 3.2A11.9 11.9 0 0 1 12 0z" />
                  <path fill="#4285F4" d="M21 19.93A11.95 11.95 0 0 0 24 12c0-3.54-1.54-6.72-3.98-8.91L12 12l9 7.93z" />
                  <path fill="#FBBC04" d="M3 19.93L12 28l3.84-4.74L12 12 3 19.93z" />
                  <path fill="#34A853" d="M12 28l9-8.07L12 12l3.84 11.26L12 28z" />
                  <circle cx="12" cy="12" r="4.2" fill="#FFFFFF" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (Programs removed) */}
          <div>
            <h3 className="text-xs font-extrabold tracking-widest text-amber-300 uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    activeClassName="text-amber-400 font-bold"
                    className="text-sm font-medium text-slate-300 transition-colors hover:text-amber-300"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div>
            <h3 className="text-xs font-extrabold tracking-widest text-amber-300 uppercase">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 text-amber-400" aria-hidden="true">📞</span>
                <span>
                  <a href={`tel:${SITE_BRAND.phones[0]}`} className="hover:text-white">
                    {SITE_BRAND.phones[0]}
                  </a>
                  {' / '}
                  <a href={`tel:${SITE_BRAND.phones[1]}`} className="hover:text-white">
                    {SITE_BRAND.phones[1]}
                  </a>
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 text-amber-400" aria-hidden="true">✉️</span>
                <a href={`mailto:${SITE_BRAND.email}`} className="break-all hover:text-white">
                  {SITE_BRAND.email}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 text-amber-400" aria-hidden="true">⏰</span>
                <span>{SITE_BRAND.hours}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 text-amber-400" aria-hidden="true">🗣️</span>
                <span>Medium: {SITE_BRAND.languages}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Location Map */}
          <div>
            <h3 className="text-xs font-extrabold tracking-widest text-amber-300 uppercase">
              Location Map
            </h3>
            <a
              href={SITE_BRAND.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 block overflow-hidden rounded-2xl border border-white/15 bg-white shadow-lg"
            >
              <div className="relative h-36 bg-[#e8eef7] p-3">
                <div
                  className="absolute inset-0 opacity-45"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                <span className="relative z-10 inline-block rounded-md bg-[#1d4ed8] px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                  SBI ATM
                </span>
                <span className="relative z-10 float-right rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#0B1F3A] shadow-xs group-hover:bg-blue-50">
                  Open Google Maps ↗
                </span>
                <div className="relative z-10 mt-6 flex flex-col items-center">
                  <span className="text-xl" aria-hidden="true">📍</span>
                  <span className="mt-0.5 rounded-full bg-[#0B1F3A] px-3 py-1 text-[10.5px] font-bold text-white shadow-sm">
                    Smart Academy &amp; Studio
                  </span>
                </div>
              </div>
              <div className="bg-[#07152c] px-3.5 py-2.5 text-xs font-bold text-amber-300 group-hover:text-amber-200">
                Get Directions on Google Maps →
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar (Moving Gradient Nitya Sundaram + Address Removed) */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:pr-14">
          <p>
            © {CURRENT_YEAR}{' '}
            <a
              href="https://nityasundaram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-amber-300 via-sky-300 via-emerald-300 to-amber-300 bg-[length:200%_auto] bg-clip-text font-extrabold text-transparent underline-offset-4 hover:underline animate-[gradientShift_4s_linear_infinite]"
            >
              Nitya Sundaram Production
            </a>
            . All rights reserved.
          </p>

          <p className="font-semibold text-slate-300">
            OKCL Authorized Partner · OSOU Certified
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
