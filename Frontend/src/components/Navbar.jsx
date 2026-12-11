import { useState } from 'react'
import logoImg from '../assets/Logo.png'
import { NAV_LINKS, SITE_BRAND } from '../data/siteData'
import { NavLink } from '../router'
import { useRouter } from '../routerContext'

function Navbar({ onOpenEnquiry }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loginMenuOpen, setLoginMenuOpen] = useState(false)
  const { navigate, path } = useRouter()

  const handleLinkClick = () => {
    setMenuOpen(false)
    setLoginMenuOpen(false)
  }

  const handleNavigateLogin = (to) => {
    setMenuOpen(false)
    setLoginMenuOpen(false)
    navigate(to)
  }

  const isLoginActive = path === '/portal' || path === '/admin'

  return (
    <header className="site-header site-header-white">
      <nav className="navbar navbar-white" aria-label="Primary navigation">
        <div className="container navbar-inner">
          <NavLink to="/" className="brand-logo brand-logo-white" activeClassName="" onClick={handleLinkClick}>
            <img
              src={logoImg}
              alt={`${SITE_BRAND.fullName} logo`}
              className="brand-logo-img"
            />
            <span className="brand-text-stack">
              <span className="brand-primary-dark">{SITE_BRAND.primary}</span>
              <span className="brand-secondary-sub">{SITE_BRAND.secondary}</span>
            </span>
          </NavLink>

          <button
            type="button"
            className={`mobile-menu-toggle mobile-menu-toggle-dark ${menuOpen ? 'is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <div
            className={`nav-drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />

          <div className={`nav-links-wrap nav-links-wrap-white ${menuOpen ? 'is-open' : ''}`}>
            <div className="nav-drawer-head">
              <strong>Menu</strong>
              <button
                type="button"
                className="nav-drawer-close"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                ×
              </button>
            </div>
            <ul className="nav-links nav-links-dark">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <NavLink to={item.to} onClick={handleLinkClick}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="nav-right-actions">
              <button
                type="button"
                className="btn-enquire-navy"
                onClick={() => {
                  setMenuOpen(false)
                  setLoginMenuOpen(false)
                  onOpenEnquiry('General Enquiry')
                }}
              >
                Enquire Now
              </button>

              <div className="nav-login-dropdown">
                <button
                  type="button"
                  className={`btn-login-outline ${isLoginActive ? 'is-active' : ''}`}
                  aria-expanded={loginMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => setLoginMenuOpen((prev) => !prev)}
                >
                  Login ▾
                </button>

                {loginMenuOpen && (
                  <div className="nav-login-menu" role="menu">
                    <button
                      type="button"
                      role="menuitem"
                      className="nav-login-item"
                      onClick={() => handleNavigateLogin('/portal')}
                    >
                      Student Login
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      className="nav-login-item"
                      onClick={() => handleNavigateLogin('/admin')}
                    >
                      Admin Login
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
