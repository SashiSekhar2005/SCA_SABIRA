import { useEffect, useState } from 'react'
import logoImg from '../assets/Logo.png'
import PasswordInput from '../components/PasswordInput'
import { useRouter } from '../routerContext'
import { api } from '../services/api'
import { COURSES } from '../data/siteData'

const STUDENT_TOKEN_KEY = 'sca_student_token'
const MATERIAL_CATEGORIES = ['All', 'Notes', 'Lab Guide', 'Assignment', 'Syllabus']

function normalizeText(value) {
  return String(value || '').trim().toLowerCase()
}

function normalizeCourseKey(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/\s*-\s*\d+\s*(months?|years?)\s*$/i, '')
    .replace(/['"`\-\s]/g, '')
    .trim()
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return 'PDF'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function StudentSidebarIcon({ id }) {
  switch (id) {
    case 'overview':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="9" rx="1" />
          <rect x="14" y="3" width="7" height="5" rx="1" />
          <rect x="14" y="12" width="7" height="9" rx="1" />
          <rect x="3" y="16" width="7" height="5" rx="1" />
        </svg>
      )
    case 'materials':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
      )
    default:
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      )
  }
}

function StudentPortalPage({ onAuthChange }) {
  const { navigate } = useRouter()
  const [token, setToken] = useState(() => localStorage.getItem(STUDENT_TOKEN_KEY) || '')
  const [student, setStudent] = useState(null)
  const [authChecking, setAuthChecking] = useState(() => Boolean(localStorage.getItem(STUDENT_TOKEN_KEY)))
  const [materials, setMaterials] = useState([])
  const [certificates, setCertificates] = useState([])
  const [courses, setCourses] = useState([])
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [portalError, setPortalError] = useState('')
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [downloadingId, setDownloadingId] = useState('')
  const [materialSearch, setMaterialSearch] = useState('')
  const [materialCategory, setMaterialCategory] = useState('All')
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (onAuthChange) onAuthChange(Boolean(student))
    return () => {
      if (onAuthChange) onAuthChange(false)
    }
  }, [student, onAuthChange])

  useEffect(() => {
    if (!token) return
    let active = true

    async function loadPortal() {
      try {
        const { user } = await api.getStudentMe(token)
        if (!active) return
        setStudent(user)
        setAuthChecking(false)
      } catch (err) {
        if (!active) return
        setAuthChecking(false)
        if (err?.status === 401 || err?.status === 403) {
          localStorage.removeItem(STUDENT_TOKEN_KEY)
          setToken('')
          setStudent(null)
        }
        return
      }

      const [matRes, certRes] = await Promise.allSettled([
        api.listMaterials(token),
        api.listCertificates(token),
      ])

      if (!active) return
      if (matRes.status === 'fulfilled') setMaterials(matRes.value.materials || [])
      if (certRes.status === 'fulfilled') setCertificates(certRes.value.certificates || [])
      setCourses(COURSES)
    }

    loadPortal()
    return () => {
      active = false
    }
  }, [token])

  const handleRefreshPortal = async () => {
    if (!token || refreshing) return
    setRefreshing(true)
    setPortalError('')
    try {
      const [matRes, certRes] = await Promise.allSettled([
        api.listMaterials(token),
        api.listCertificates(token),
      ])
      if (matRes.status === 'fulfilled') setMaterials(matRes.value.materials || [])
      if (certRes.status === 'fulfilled') setCertificates(certRes.value.certificates || [])
      setCourses(COURSES)
    } catch (err) {
      setPortalError(err.message || 'Unable to refresh portal data.')
    } finally {
      setRefreshing(false)
    }
  }

  const handleDownloadFile = async (id, fileUrl, filename) => {
    if (!fileUrl) return
    setDownloadingId(id)
    setPortalError('')
    try {
      const res = await fetch(fileUrl)
      if (!res.ok) throw new Error('Download failed')
      const blob = await res.blob()
      const objectUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = objectUrl
      link.download = filename
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(objectUrl)
    } catch {
      window.open(fileUrl, '_blank', 'noopener,noreferrer')
    } finally {
      setDownloadingId('')
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.studentLogin(identifier, password)
      localStorage.setItem(STUDENT_TOKEN_KEY, res.token)
      setToken(res.token)
      setStudent(res.user)
      setPassword('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    const currentToken = token
    localStorage.removeItem(STUDENT_TOKEN_KEY)
    setToken('')
    setStudent(null)
    setMaterials([])
    setCertificates([])
    setCourses([])
    setMaterialSearch('')
    setMaterialCategory('All')
    setActiveTab('overview')
    setSidebarOpen(false)
    setError('')
    setPortalError('')
    if (currentToken) {
      api.studentLogout(currentToken).catch(() => {})
    }
  }

  if (authChecking && token && !student) {
    return (
      <section className="flex min-h-[75vh] items-center justify-center bg-[#f4f8ff] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white px-7 py-11 text-center shadow-lg">
          <div
            className="mx-auto mb-3.5 h-9 w-9 animate-spin rounded-full border-3 border-slate-200 border-t-[#1d4ed8]"
            aria-hidden="true"
          />
          <h2 className="text-lg font-extrabold text-[#0f214d]">Restoring Student Session...</h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Please wait while we load your student portal.
          </p>
        </div>
      </section>
    )
  }

  if (!student) {
    return (
      <section className="flex min-h-[80vh] items-center justify-center bg-[#f4f8ff] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl sm:p-8">
          <div className="flex items-center gap-3.5">
            <img
              src={logoImg}
              alt="Smart Computer Academy & Studio"
              className="h-12 w-12 rounded-2xl border border-slate-200 bg-white p-1 object-contain"
            />
            <div>
              <span className="block text-xs font-bold text-[#1d4ed8]">
                Smart Computer Academy &amp; Studio
              </span>
              <h1 className="text-2xl font-extrabold text-[#0f214d]">Student Login</h1>
            </div>
          </div>

          <p className="mt-3 text-sm text-slate-500">
            Enter the Student ID and password issued by the academy.
          </p>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
              {error}
            </div>
          )}

          <form className="mt-5 space-y-4" onSubmit={handleLogin}>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Student ID or Email
              </label>
              <input
                type="text"
                required
                placeholder="e.g. SCA-2026-0001"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none transition-colors focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Password</label>
              <PasswordInput
                required
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#1d4ed8] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#1e40af] disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </section>
    )
  }

  const studentCourseKey = normalizeText(student.course)
  const canonicalCourseKey = normalizeCourseKey(student.course)
  const enrolledCourse = courses.find(
    (c) =>
      normalizeCourseKey(c.title) === canonicalCourseKey ||
      normalizeText(c.title) === studentCourseKey ||
      studentCourseKey.startsWith(normalizeText(c.title))
  )

  const myCourseMaterials = materials.filter(
    (m) => normalizeCourseKey(m.course) === canonicalCourseKey
  )
  const filteredMaterials = myCourseMaterials.filter((m) => {
    const matchesCategory = materialCategory === 'All' || m.category === materialCategory
    const q = normalizeText(materialSearch)
    const matchesQuery =
      !q ||
      normalizeText(m.title).includes(q) ||
      normalizeText(m.description).includes(q) ||
      normalizeText(m.category).includes(q)
    return matchesCategory && matchesQuery
  })

  const navItems = [
    { id: 'overview', label: 'Dashboard', count: null },
    { id: 'materials', label: 'Study Materials', count: myCourseMaterials.length },
    { id: 'certificates', label: 'Certificates', count: certificates.length },
  ]

  const currentNav = navItems.find((item) => item.id === activeTab) || navItems[0]

  const selectTab = (id) => {
    setActiveTab(id)
    setSidebarOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-[#f4f7fb] text-[#0f214d] font-['Inter',system-ui,sans-serif]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#091534]/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col justify-between bg-[#0B1F3A] text-white shadow-xl transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <div className="flex items-center gap-3">
            <img
              src={logoImg}
              alt="Smart Logo"
              className="h-9 w-9 rounded-full bg-white p-0.5 object-contain"
            />
            <div className="leading-tight">
              <strong className="block text-sm font-extrabold text-white">Smart</strong>
              <span className="block text-[11px] font-semibold text-amber-300">Student Portal</span>
            </div>
          </div>
          <button
            type="button"
            className="rounded-lg p-1 text-xl leading-none text-slate-300 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            ×
          </button>
        </div>

        <nav
          className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
          aria-label="Student dashboard navigation"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#1d4ed8] font-bold text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <StudentSidebarIcon id={item.id} />
                  <span>{item.label}</span>
                </span>
                {item.count !== null && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-200'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 truncate">
            <strong className="block truncate text-xs font-extrabold text-white">
              {student.name}
            </strong>
            <span className="block truncate text-[11px] text-slate-300">
              {student.studentId} · {student.course}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="rounded-lg border border-white/20 bg-white/5 px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-white/15"
            >
              View Website
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-rose-400/35 bg-rose-500/15 px-2.5 py-1.5 text-[11px] font-bold text-rose-200 transition-colors hover:bg-rose-500/25"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-base text-[#0f214d] hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              ☰
            </button>
            <div>
              <h1 className="text-lg leading-tight font-extrabold text-[#0f214d] sm:text-xl">
                {currentNav.label}
              </h1>
              <p className="text-xs text-slate-500">
                {student.studentId} · {student.course} ({student.batch})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRefreshPortal}
              disabled={refreshing}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-[#0f214d] transition-colors hover:bg-slate-50 disabled:opacity-60"
            >
              {refreshing ? 'Refreshing...' : '↻ Refresh'}
            </button>
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                student.source === 'registration'
                  ? 'border border-amber-200 bg-amber-50 text-amber-800'
                  : 'border border-blue-200 bg-blue-50 text-[#1d4ed8]'
              }`}
            >
              {student.source === 'registration'
                ? `From Registration${student.registrationNo ? ` (${student.registrationNo})` : ''}`
                : 'Added by Admin'}
            </span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
              Active Student
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          {portalError && (
            <div
              className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700"
              role="alert"
            >
              <span>{portalError}</span>
              <button
                type="button"
                className="text-base leading-none text-rose-500 hover:text-rose-800"
                aria-label="Dismiss alert"
                onClick={() => setPortalError('')}
              >
                ×
              </button>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* KPI Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <button
                  type="button"
                  onClick={() => selectTab('materials')}
                  className="flex flex-col items-start rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-[0_2px_10px_rgba(15,33,77,0.04)] transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                >
                  <span className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
                    My Course PDFs
                  </span>
                  <strong className="mt-2 text-3xl leading-none font-black text-[#1d4ed8]">
                    {myCourseMaterials.length}
                  </strong>
                  <span className="mt-2.5 text-xs font-medium text-slate-500">
                    Open study materials →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => selectTab('certificates')}
                  className="flex flex-col items-start rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-[0_2px_10px_rgba(15,33,77,0.04)] transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                >
                  <span className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
                    My Certificates
                  </span>
                  <strong className="mt-2 text-3xl leading-none font-black text-[#f97316]">
                    {certificates.length}
                  </strong>
                  <span className="mt-2.5 text-xs font-medium text-slate-500">
                    View &amp; download →
                  </span>
                </button>

                <div className="flex flex-col items-start rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_10px_rgba(15,33,77,0.04)] sm:col-span-2 lg:col-span-1">
                  <span className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
                    Enrolled Course
                  </span>
                  <strong className="mt-2 text-xl leading-tight font-black text-[#059669]">
                    {student.course}
                  </strong>
                  <span className="mt-2.5 text-xs font-medium text-slate-500">
                    Batch: {student.batch}
                  </span>
                </div>
              </div>

              {/* Profile & Course Details Grid */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Student Profile Card */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_10px_rgba(15,33,77,0.04)] sm:p-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="text-base font-extrabold text-[#0f214d]">Student Profile</h3>
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#1d4ed8]">
                      {student.studentId}
                    </span>
                  </div>
                  <ul className="mt-3 divide-y divide-slate-100 text-xs sm:text-sm">
                    <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                      <span className="font-medium text-slate-500">Full Name:</span>
                      <strong className="font-bold text-[#0f214d]">{student.name}</strong>
                    </li>
                    <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                      <span className="font-medium text-slate-500">Course:</span>
                      <strong className="font-bold text-[#0f214d]">{student.course}</strong>
                    </li>
                    <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                      <span className="font-medium text-slate-500">Batch:</span>
                      <strong className="font-bold text-[#0f214d]">{student.batch}</strong>
                    </li>
                    {student.email && (
                      <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                        <span className="font-medium text-slate-500">Email:</span>
                        <strong className="break-all font-bold text-[#0f214d]">
                          {student.email}
                        </strong>
                      </li>
                    )}
                    {student.phone && (
                      <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                        <span className="font-medium text-slate-500">Phone:</span>
                        <strong className="font-bold text-[#0f214d]">{student.phone}</strong>
                      </li>
                    )}
                    {student.parentName && (
                      <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                        <span className="font-medium text-slate-500">Parent / Guardian:</span>
                        <strong className="font-bold text-[#0f214d]">{student.parentName}</strong>
                      </li>
                    )}
                    {student.parentPhone && (
                      <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                        <span className="font-medium text-slate-500">Parent Phone:</span>
                        <strong className="font-bold text-[#0f214d]">{student.parentPhone}</strong>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Enrolled Course Details Card */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_10px_rgba(15,33,77,0.04)] sm:p-6">
                  <div>
                    <h3 className="border-b border-slate-100 pb-3 text-base font-extrabold text-[#0f214d]">
                      Enrolled Course Details
                    </h3>
                    {enrolledCourse ? (
                      <>
                        <ul className="mt-3 divide-y divide-slate-100 text-xs sm:text-sm">
                          <li className="flex items-center justify-between gap-2 py-2.5">
                            <span className="font-medium text-slate-500">Category:</span>
                            <strong className="font-bold text-[#0f214d]">
                              {enrolledCourse.category}
                            </strong>
                          </li>
                          <li className="flex items-center justify-between gap-2 py-2.5">
                            <span className="font-medium text-slate-500">Duration:</span>
                            <strong className="font-bold text-[#0f214d]">
                              {enrolledCourse.duration}
                            </strong>
                          </li>
                          <li className="flex items-center justify-between gap-2 py-2.5">
                            <span className="font-medium text-slate-500">Level:</span>
                            <strong className="font-bold text-[#0f214d]">
                              {enrolledCourse.level}
                            </strong>
                          </li>
                          <li className="flex items-center justify-between gap-2 py-2.5">
                            <span className="font-medium text-slate-500">Mode:</span>
                            <strong className="font-bold text-[#0f214d]">
                              {enrolledCourse.mode}
                            </strong>
                          </li>
                        </ul>
                        {Array.isArray(enrolledCourse.highlights) &&
                          enrolledCourse.highlights.length > 0 && (
                            <div className="mt-4 rounded-xl border border-blue-100 bg-[#f4f8ff] p-3.5">
                              <span className="block text-[11px] font-extrabold tracking-wider text-[#1d4ed8] uppercase">
                                Course Highlights
                              </span>
                              <ul className="mt-2 space-y-1 text-xs font-medium text-[#0f214d]">
                                {enrolledCourse.highlights.slice(0, 4).map((item) => (
                                  <li key={item} className="flex items-center gap-2">
                                    <span className="font-bold text-emerald-600">✓</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                      </>
                    ) : (
                      <p className="mt-4 text-sm leading-relaxed text-slate-600">
                        You are enrolled in <strong className="text-[#0f214d]">{student.course}</strong>{' '}
                        ({student.batch}). Use the tabs on the left to access your PDFs and certificates.
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => selectTab('materials')}
                      className="rounded-xl bg-[#1d4ed8] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition-colors hover:bg-[#1e40af] sm:text-sm"
                    >
                      Open Study PDFs
                    </button>
                    <button
                      type="button"
                      onClick={() => selectTab('certificates')}
                      className="rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-50 sm:text-sm"
                    >
                      Certificates
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="space-y-5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_20px_rgba(15,33,77,0.05)] sm:p-6">
              <div>
                <h3 className="text-lg font-extrabold text-[#0f214d]">
                  Study Materials — {student.course}
                </h3>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Notes, lab guides, syllabus, and assignments for your enrolled course.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <input
                  type="search"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-[#0f214d] outline-none placeholder:text-slate-400 focus:border-[#1d4ed8] focus:bg-white sm:max-w-sm"
                  placeholder="Search PDFs by title or topic..."
                  value={materialSearch}
                  onChange={(e) => setMaterialSearch(e.target.value)}
                />
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filter materials by category"
                >
                  {MATERIAL_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setMaterialCategory(cat)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        materialCategory === cat
                          ? 'bg-[#0f214d] text-white'
                          : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {filteredMaterials.length === 0 ? (
                <p className="py-8 text-center text-sm font-medium text-slate-500">
                  {myCourseMaterials.length === 0
                    ? `No study materials uploaded yet for ${student.course}.`
                    : 'No study materials match your search or selected category.'}
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredMaterials.map((item) => {
                    const safeName = `${(item.title || 'study-material').replace(/[^a-z0-9-_]+/gi, '_')}.pdf`
                    const isDownloading = downloadingId === item.id
                    return (
                      <article
                        key={item.id}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-4 transition-shadow hover:shadow-md"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#1d4ed8]">
                              {item.category}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-400">
                              {formatBytes(item.fileSize)}
                            </span>
                          </div>
                          <h4 className="mt-2.5 text-base font-extrabold text-[#0f214d]">
                            {item.title}
                          </h4>
                          <p className="mt-0.5 text-xs font-bold text-slate-500">{item.course}</p>
                          {item.description && (
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                              {item.description}
                            </p>
                          )}
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200/70 pt-3">
                          <a
                            href={item.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0f214d] hover:bg-slate-100"
                          >
                            View PDF
                          </a>
                          <button
                            type="button"
                            disabled={isDownloading}
                            onClick={() => handleDownloadFile(item.id, item.fileUrl, safeName)}
                            className="rounded-lg bg-[#1d4ed8] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1e40af] disabled:opacity-60"
                          >
                            {isDownloading ? 'Downloading...' : 'Download PDF'}
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="space-y-5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_20px_rgba(15,33,77,0.05)] sm:p-6">
              <div>
                <h3 className="text-lg font-extrabold text-[#0f214d]">My Certificates</h3>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Official certificates issued for {student.studentId}.
                </p>
              </div>

              {certificates.length === 0 ? (
                <p className="py-8 text-center text-sm font-medium text-slate-500">
                  No certificates have been issued to your ID yet.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {certificates.map((cert) => {
                    const ext = cert.fileFormat ? `.${cert.fileFormat}` : '.pdf'
                    const safeCertName = `${(cert.certificateNo || 'certificate').replace(/[^a-z0-9-_]+/gi, '_')}${ext}`
                    const isDownloading = downloadingId === cert.id
                    return (
                      <article
                        key={cert.id}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-4 transition-shadow hover:shadow-md"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#1d4ed8]">
                              {cert.certificateNo}
                            </span>
                            <span className="text-[11px] font-bold text-emerald-700">
                              Grade: {cert.grade || 'A+'}
                            </span>
                          </div>
                          <h4 className="mt-2.5 text-base font-extrabold text-[#0f214d]">
                            {cert.course}
                          </h4>
                          <p className="mt-1 text-xs text-slate-600">
                            Student: {cert.studentName} ({cert.studentId})
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            Issued: {cert.issueDate ? String(cert.issueDate).slice(0, 10) : '-'}
                          </p>
                          {cert.remarks && (
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                              {cert.remarks}
                            </p>
                          )}
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200/70 pt-3">
                          <a
                            href={cert.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0f214d] hover:bg-slate-100"
                          >
                            View
                          </a>
                          <button
                            type="button"
                            disabled={isDownloading}
                            onClick={() => handleDownloadFile(cert.id, cert.fileUrl, safeCertName)}
                            className="rounded-lg bg-[#1d4ed8] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1e40af] disabled:opacity-60"
                          >
                            {isDownloading ? 'Downloading...' : 'Download Certificate'}
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default StudentPortalPage
