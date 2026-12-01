import logoImg from '../assets/Logo.png'
import { buildWhatsAppUrl, NAV_LINKS, SITE_BRAND } from '../data/siteData'
import { NavLink } from '../router'

const CURRENT_YEAR = new Date().getFullYear()

function Footer({ onOpenEnquiry }) {
  return (
    <footer className="site-footer site-footer-rich" id="footer">
      <div className="container">
        <div className="footer-grid footer-grid-with-map">
          <div className="footer-col footer-brand-col">
            <div className="footer-brand-lockup">
              <img
                src={logoImg}
                alt={`${SITE_BRAND.fullName} logo`}
                className="footer-logo-img-clear"
              />
              <div>
                <p className="footer-brand-title">{SITE_BRAND.primary}</p>
                <span className="footer-brand-sub">{SITE_BRAND.secondary}</span>
              </div>
            </div>
            <p className="footer-about-text">
              Practical computer training, job-oriented IT courses, and an in-house Creative
              Studio for YouTube entertainment, wedding films, and promotional video editing.
            </p>
            <div className="footer-socials" aria-label="Social and location links">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="footer-social-pill"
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
                className="footer-social-pill"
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
                className="footer-social-pill"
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

          <div className="footer-col">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-link-list">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} activeClassName="is-active">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <h3 className="footer-heading footer-subheading-gap">Programs</h3>
            <ul className="footer-link-list">
              <li>
                <NavLink to="/academy" activeClassName="">
                  Computer Basics &amp; AI
                </NavLink>
              </li>
              <li>
                <NavLink to="/academy" activeClassName="">
                  Tally Prime with GST
                </NavLink>
              </li>
              <li>
                <NavLink to="/studio" activeClassName="">
                  Creative Studio &amp; Editing
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Contact Details</h3>
            <ul className="footer-contact-list footer-contact-icons">
              <li>
                <svg className="footer-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{SITE_BRAND.address}</span>
              </li>

              <li>
                <svg className="footer-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>
                  <a href={`tel:${SITE_BRAND.phones[0]}`}>{SITE_BRAND.phones[0]}</a>
                  {' / '}
                  <a href={`tel:${SITE_BRAND.phones[1]}`}>{SITE_BRAND.phones[1]}</a>
                </span>
              </li>

              <li>
                <svg className="footer-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a href={`mailto:${SITE_BRAND.email}`}>{SITE_BRAND.email}</a>
              </li>

              <li>
                <svg className="footer-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>{SITE_BRAND.hours}</span>
              </li>
            </ul>

            {onOpenEnquiry && (
              <button
                type="button"
                className="btn-footer-enquire"
                onClick={() => onOpenEnquiry('Footer Enquiry')}
              >
                Enquire Now
              </button>
            )}
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Location Map</h3>
            <a
              href={SITE_BRAND.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-map-card"
              aria-label="Open Smart Computer Academy & Studio on Google Maps"
            >
              <div className="map-card-grid" aria-hidden="true">
                <div className="map-road-h" />
                <div className="map-road-v" />
                <span className="map-landmark">SBI ATM</span>
                <span className="map-area-label">Station Bazar · Sabira</span>
                <div className="map-pin-wrap">
                  <svg width="28" height="34" viewBox="0 0 24 28" aria-hidden="true">
                    <path fill="#EA4335" d="M12 0C5.37 0 0 5.37 0 12c0 3.04 1.13 5.81 3 7.93L12 12 6.8 3.2A11.9 11.9 0 0 1 12 0z" />
                    <path fill="#4285F4" d="M21 19.93A11.95 11.95 0 0 0 24 12c0-3.54-1.54-6.72-3.98-8.91L12 12l9 7.93z" />
                    <path fill="#FBBC04" d="M3 19.93L12 28l3.84-4.74L12 12 3 19.93z" />
                    <path fill="#34A853" d="M12 28l9-8.07L12 12l3.84 11.26L12 28z" />
                    <circle cx="12" cy="12" r="4.2" fill="#FFFFFF" />
                  </svg>
                  <span className="map-pin-caption">Smart Academy &amp; Studio</span>
                </div>
              </div>
              <span className="map-open-badge">Open Google Maps ↗</span>
            </a>
            <a
              href={SITE_BRAND.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-map-directions"
            >
              {SITE_BRAND.address} · Get Directions →
            </a>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p>
            © {CURRENT_YEAR}{' '}
            <a
              href="https://www.nityasundaramproduction.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'underline' }}
            >
              Nitya Sundaram Production
            </a>
            . All rights reserved.
          </p>
          <p>{SITE_BRAND.address}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
