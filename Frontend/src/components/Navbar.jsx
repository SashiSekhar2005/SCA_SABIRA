import { useState } from 'react'
import logoImg from '../assets/Logo.png'
import { NAV_LINKS, SITE_BRAND } from '../data/siteData'
import { NavLink } from '../router'
import { useRouter } from '../routerContext'

const COURSE_DROPDOWN_ITEMS = [
  { label: 'OS-CIT', sub: '3 months · Basic Computer & IT', to: '/courses/oscit' },
  { label: "OS-CIT 'A'", sub: '6 months · OS-CIT + Office Automation', to: '/courses/oscit-a' },
  { label: "OS-CIT 'A+'", sub: '1 year · Diploma + Tally GST & DTP', to: '/courses/oscit-a-plus' },
  { label: 'PGDCA', sub: '1 year · Programming, SQL & Tally', to: '/courses/pgdca' },
  { label: 'All Courses & Fees', sub: 'Complete course list & fee structure', to: '/courses' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false)
  const [loginMenuOpen, setLoginMenuOpen] = useState(false)
  const { navigate, path } = useRouter()

  const handleLinkClick = () => {
    setMenuOpen(false)
    setCoursesMenuOpen(false)
    setLoginMenuOpen(false)
  }

  const handleNavigateCourse = (to) => {
    setMenuOpen(false)
    setCoursesMenuOpen(false)
    setLoginMenuOpen(false)
    navigate(to)
  }

  const handleNavigateLogin = (to) => {
    setMenuOpen(false)
    setCoursesMenuOpen(false)
    setLoginMenuOpen(false)
    navigate(to)
  }

  const isLoginActive = path === '/portal' || path === '/admin'

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-[0_2px_14px_rgba(11,31,58,0.06)] font-['Inter','Noto_Sans_Odia',system-ui,sans-serif]">
      <nav aria-label="Primary navigation">
        <div className="mx-auto flex min-h-[72px] w-full max-w-[1180px] items-center justify-between gap-6 px-6">
          <NavLink
            to="/"
            className="inline-flex items-center gap-3 whitespace-nowrap no-underline"
            activeClassName=""
            onClick={handleLinkClick}
          >
            <img
              src={logoImg}
              alt={`${SITE_BRAND.fullName} logo`}
              className="h-10 w-10 rounded-full bg-white object-contain"
            />
            <span className="flex flex-col leading-tight">
              <span className="text-[17px] font-extrabold tracking-tight text-[#0B1F3A]">
                {SITE_BRAND.primary}
              </span>
              <span className="text-[11px] font-semibold text-slate-500">
                {SITE_BRAND.secondary}
              </span>
            </span>
          </NavLink>

          <button
            type="button"
            className="ml-auto flex flex-col items-center justify-center gap-[5px] rounded-lg p-1.5 lg:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span
              className={`block h-[2.5px] w-6 rounded-sm bg-[#0B1F3A] transition-all duration-200 ${
                menuOpen ? 'translate-y-[7.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[2.5px] w-6 rounded-sm bg-[#0B1F3A] transition-all duration-200 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-[2.5px] w-6 rounded-sm bg-[#0B1F3A] transition-all duration-200 ${
                menuOpen ? '-translate-y-[7.5px] -rotate-45' : ''
              }`}
            />
          </button>

          {menuOpen && (
            <div
              className="fixed inset-0 z-75 bg-[#091534]/45 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
            />
          )}

          <div
            className={`fixed inset-y-0 right-0 z-80 flex w-[290px] max-w-[82vw] flex-col gap-5 overflow-y-auto border-l border-slate-200 bg-white px-6 py-5 shadow-2xl transition-transform duration-300 lg:static lg:z-auto lg:w-auto lg:max-w-none lg:translate-x-0 lg:flex-row lg:items-center lg:gap-7 lg:overflow-visible lg:border-none lg:bg-transparent lg:p-0 lg:shadow-none ${
              menuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 lg:hidden">
              <strong className="text-base font-extrabold text-slate-900">Menu</strong>
              <button
                type="button"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-xl leading-none text-slate-900"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                ×
              </button>
            </div>

            <ul className="m-0 flex list-none flex-col items-start gap-3 p-0 lg:flex-row lg:items-center lg:gap-6">
              {NAV_LINKS.map((item) => {
                const isCoursesLink = item.to === '/courses'
                const isActive = isCoursesLink
                  ? path === '/courses' || path.startsWith('/courses/')
                  : path === item.to

                if (isCoursesLink) {
                  return (
                    <li
                      key={item.label}
                      className="relative w-full lg:w-auto"
                      onMouseEnter={() => setCoursesMenuOpen(true)}
                      onMouseLeave={() => setCoursesMenuOpen(false)}
                    >
                      <button
                        type="button"
                        onClick={() => setCoursesMenuOpen((prev) => !prev)}
                        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[14.5px] font-semibold transition-colors duration-150 ${
                          isActive || coursesMenuOpen
                            ? 'bg-[#114b8b] font-bold text-white shadow-xs'
                            : 'text-slate-600 hover:bg-blue-50 hover:text-[#114b8b]'
                        }`}
                        aria-expanded={coursesMenuOpen}
                        aria-haspopup="menu"
                      >
                        {item.label} <span className="text-[11px]">▾</span>
                      </button>

                      {coursesMenuOpen && (
                        <div
                          className="mt-2 w-full overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-xl lg:absolute lg:top-full lg:left-0 lg:z-60 lg:mt-0 lg:w-[290px]"
                          role="menu"
                        >
                          <div className="bg-[#114b8b] px-4 py-2.5 text-[11px] font-extrabold tracking-widest text-white uppercase">
                            OUR COURSES
                          </div>
                          <div className="divide-y divide-slate-100 p-1.5">
                            {COURSE_DROPDOWN_ITEMS.map((cItem) => {
                              const isCurrent = path === cItem.to
                              return (
                                <button
                                  key={cItem.to}
                                  type="button"
                                  role="menuitem"
                                  onClick={() => handleNavigateCourse(cItem.to)}
                                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                                    isCurrent
                                      ? 'bg-blue-50 text-[#114b8b]'
                                      : 'text-[#0B1F3A] hover:bg-blue-50/80'
                                  }`}
                                >
                                  <div>
                                    <strong className="block text-[13.5px] font-extrabold">
                                      {cItem.label}
                                    </strong>
                                    <span className="block text-[11px] font-medium text-slate-500">
                                      {cItem.sub}
                                    </span>
                                  </div>
                                  <span className="text-xs font-bold text-[#114b8b]">›</span>
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      )}
                    </li>
                  )
                }

                return (
                  <li key={item.label}>
                    <NavLink
                      to={item.to}
                      onClick={handleLinkClick}
                      className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[14.5px] font-semibold transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#114b8b] font-bold text-white shadow-xs'
                          : 'text-slate-600 hover:bg-blue-50 hover:text-[#114b8b]'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              })}
            </ul>

            <div className="relative">
              <button
                type="button"
                className={`w-full rounded-full border-[1.5px] px-5 py-2 text-sm font-bold whitespace-nowrap text-white transition-colors duration-150 lg:w-auto ${
                  isLoginActive
                    ? 'border-[#0B1F3A] bg-[#0B1F3A]'
                    : 'border-[#114b8b] bg-[#114b8b] hover:border-[#0B1F3A] hover:bg-[#0B1F3A]'
                }`}
                aria-expanded={loginMenuOpen}
                aria-haspopup="menu"
                onClick={() => setLoginMenuOpen((prev) => !prev)}
              >
                Login ▾
              </button>

              {loginMenuOpen && (
                <div
                  className="mt-2 flex min-w-[176px] flex-col gap-1 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl lg:absolute lg:top-[calc(100%+8px)] lg:right-0 lg:z-60 lg:mt-0"
                  role="menu"
                >
                  <button
                    type="button"
                    role="menuitem"
                    className="w-full rounded-lg px-3 py-2 text-left text-[13.5px] font-bold text-[#0B1F3A] transition-colors hover:bg-blue-50 hover:text-[#114b8b]"
                    onClick={() => handleNavigateLogin('/portal')}
                  >
                    Student Login
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className="w-full rounded-lg px-3 py-2 text-left text-[13.5px] font-bold text-[#0B1F3A] transition-colors hover:bg-blue-50 hover:text-[#114b8b]"
                    onClick={() => handleNavigateLogin('/admin')}
                  >
                    Admin Login
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
