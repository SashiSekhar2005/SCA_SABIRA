import { useEffect, useState } from 'react'
import logoImg from '../assets/Logo.png'
import PasswordInput from '../components/PasswordInput'
import { useRouter } from '../routerContext'
import { api } from '../services/api'

const STUDENT_TOKEN_KEY = 'sca_student_token'
const MATERIAL_CATEGORIES = ['All', 'Notes', 'Lab Guide', 'Assignment', 'Syllabus']

function normalizeText(value) {
  return String(value || '').trim().toLowerCase()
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

      const [matRes, certRes, crsRes] = await Promise.allSettled([
        api.listMaterials(token),
        api.listCertificates(token),
        api.listCourses(),
      ])

      if (!active) return
      if (matRes.status === 'fulfilled') setMaterials(matRes.value.materials || [])
      if (certRes.status === 'fulfilled') setCertificates(certRes.value.certificates || [])
      if (crsRes.status === 'fulfilled') setCourses(crsRes.value.courses || [])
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
      const [matRes, certRes, crsRes] = await Promise.allSettled([
        api.listMaterials(token),
        api.listCertificates(token),
        api.listCourses(),
      ])
      if (matRes.status === 'fulfilled') setMaterials(matRes.value.materials || [])
      if (certRes.status === 'fulfilled') setCertificates(certRes.value.certificates || [])
      if (crsRes.status === 'fulfilled') setCourses(crsRes.value.courses || [])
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
      <section className="login-screen-section">
        <div className="container">
          <div className="login-panel-card" style={{ textAlign: 'center', padding: '44px 28px' }}>
            <div className="admin-busy-spinner" style={{ margin: '0 auto 14px' }} aria-hidden="true" />
            <h2 style={{ margin: '0 0 6px', fontSize: '18px' }}>Restoring Student Session...</h2>
            <p className="login-panel-sub" style={{ margin: 0 }}>
              Please wait while we load your student portal.
            </p>
          </div>
        </div>
      </section>
    )
  }

  if (!student) {
    return (
      <section className="login-screen-section">
        <div className="container">
          <div className="login-panel-card">
            <div className="login-panel-brand">
              <img src={logoImg} alt="Smart Computer Academy & Studio" className="login-panel-logo" />
              <div>
                <span className="login-panel-kicker">Smart Computer Academy &amp; Studio</span>
                <h1>Student Login</h1>
              </div>
            </div>
            <p className="login-panel-sub">
              Enter the Student ID and password issued by the academy.
            </p>

            {error && <div className="portal-alert-error">{error}</div>}

            <form className="enquiry-form" onSubmit={handleLogin}>
              <label>
                <span>Student ID or Email</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. SCA-2026-0001"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </label>

              <label>
                <span>Password</span>
                <PasswordInput
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>

              <button type="submit" className="btn-primary-blue login-submit-btn" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
      </section>
    )
  }

  const studentCourseKey = normalizeText(student.course)
  const enrolledCourse = courses.find(
    (c) => normalizeText(c.title) === studentCourseKey
  )

  const myCourseMaterials = materials.filter(
    (m) => normalizeText(m.course) === studentCourseKey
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
    <div className="dash-shell">
      <aside className={`dash-sidebar ${sidebarOpen ? 'is-open' : ''}`}>
        <div className="dash-sidebar-header">
          <img src={logoImg} alt="Smart Logo" className="dash-sidebar-logo" />
          <div>
            <strong>Smart</strong>
            <span>Student Portal</span>
          </div>
          <button
            type="button"
            className="dash-sidebar-close"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            ×
          </button>
        </div>

        <nav className="dash-sidebar-nav" aria-label="Student dashboard navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`dash-nav-btn ${activeTab === item.id ? 'is-active' : ''}`}
              onClick={() => selectTab(item.id)}
            >
              <span className="dash-nav-label">
                <StudentSidebarIcon id={item.id} />
                <span>{item.label}</span>
              </span>
              {item.count !== null && <span className="dash-nav-count">{item.count}</span>}
            </button>
          ))}
        </nav>

        <div className="dash-sidebar-footer">
          <div className="dash-user-mini">
            <strong>{student.name}</strong>
            <span>{student.studentId} · {student.course}</span>
          </div>
          <div className="dash-sidebar-actions">
            <button
              type="button"
              className="dash-side-btn-ghost"
              onClick={() => navigate('/')}
            >
              View Website
            </button>
            <button
              type="button"
              className="dash-side-btn-danger"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="dash-main">
        <div className="dash-topbar">
          <div className="dash-topbar-left">
            <button
              type="button"
              className="dash-mobile-toggle"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              ☰
            </button>
            <div>
              <h1>{currentNav.label}</h1>
              <p>
                {student.studentId} · {student.course} ({student.batch})
              </p>
            </div>
          </div>

          <div className="dash-topbar-right">
            <button
              type="button"
              className="dash-refresh-btn"
              onClick={handleRefreshPortal}
              disabled={refreshing}
            >
              {refreshing ? 'Refreshing...' : '↻ Refresh'}
            </button>
            <span className="dash-status-pill is-ok">Active Student</span>
          </div>
        </div>

        <div className="dash-content">
          {portalError && (
            <div className="portal-alert-error portal-alert-flex" role="alert">
              <span>{portalError}</span>
              <button
                type="button"
                className="alert-dismiss-btn"
                aria-label="Dismiss alert"
                onClick={() => setPortalError('')}
              >
                ×
              </button>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="dash-overview">
              <div className="dash-kpi-grid">
                <button type="button" className="dash-kpi-card" onClick={() => selectTab('materials')}>
                  <span className="dash-kpi-label">My Course PDFs</span>
                  <strong className="dash-kpi-value text-blue">{myCourseMaterials.length}</strong>
                  <span className="dash-kpi-sub">Open study materials →</span>
                </button>
                <button type="button" className="dash-kpi-card" onClick={() => selectTab('certificates')}>
                  <span className="dash-kpi-label">My Certificates</span>
                  <strong className="dash-kpi-value text-orange">{certificates.length}</strong>
                  <span className="dash-kpi-sub">View &amp; download →</span>
                </button>
                <div className="dash-kpi-card">
                  <span className="dash-kpi-label">Enrolled Course</span>
                  <strong className="dash-kpi-value text-emerald" style={{ fontSize: '20px' }}>
                    {student.course}
                  </strong>
                  <span className="dash-kpi-sub">Batch: {student.batch}</span>
                </div>
              </div>

              <div className="dash-overview-panels">
                <div className="dash-panel">
                  <h3>Student Profile</h3>
                  <ul className="dash-info-list">
                    <li>
                      <span>Student ID:</span>
                      <strong>{student.studentId}</strong>
                    </li>
                    <li>
                      <span>Full Name:</span>
                      <strong>{student.name}</strong>
                    </li>
                    <li>
                      <span>Course:</span>
                      <strong>{student.course}</strong>
                    </li>
                    <li>
                      <span>Batch:</span>
                      <strong>{student.batch}</strong>
                    </li>
                    {student.email && (
                      <li>
                        <span>Email:</span>
                        <strong>{student.email}</strong>
                      </li>
                    )}
                    {student.phone && (
                      <li>
                        <span>Phone:</span>
                        <strong>{student.phone}</strong>
                      </li>
                    )}
                    {student.parentName && (
                      <li>
                        <span>Parent / Guardian:</span>
                        <strong>{student.parentName}</strong>
                      </li>
                    )}
                    {student.parentPhone && (
                      <li>
                        <span>Parent Phone:</span>
                        <strong>{student.parentPhone}</strong>
                      </li>
                    )}
                  </ul>
                </div>

                <div className="dash-panel">
                  <h3>Enrolled Course Details</h3>
                  {enrolledCourse ? (
                    <>
                      <ul className="dash-info-list">
                        <li>
                          <span>Category:</span>
                          <strong>{enrolledCourse.category}</strong>
                        </li>
                        <li>
                          <span>Duration:</span>
                          <strong>{enrolledCourse.duration}</strong>
                        </li>
                        <li>
                          <span>Level:</span>
                          <strong>{enrolledCourse.level}</strong>
                        </li>
                        <li>
                          <span>Mode:</span>
                          <strong>{enrolledCourse.mode}</strong>
                        </li>
                      </ul>
                      {Array.isArray(enrolledCourse.highlights) && enrolledCourse.highlights.length > 0 && (
                        <div className="portal-course-highlights">
                          <span>Course Highlights:</span>
                          <ul>
                            {enrolledCourse.highlights.slice(0, 4).map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="portal-desc">
                      You are enrolled in <strong>{student.course}</strong> ({student.batch}). Use the tabs on the left to access your PDFs and certificates.
                    </p>
                  )}
                  <div className="dash-quick-actions" style={{ marginTop: '14px' }}>
                    <button type="button" className="btn-primary-blue" onClick={() => selectTab('materials')}>
                      Open Study PDFs
                    </button>
                    <button type="button" className="btn-outline-blue" onClick={() => selectTab('certificates')}>
                      Certificates
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="portal-block" style={{ marginTop: 0 }}>
              <div className="section-header-row">
                <div>
                  <h3>Study Materials — {student.course}</h3>
                  <p className="section-subheading">
                    Notes, lab guides, syllabus, and assignments for your enrolled course.
                  </p>
                </div>
              </div>

              <div className="portal-toolbar">
                <input
                  type="search"
                  className="crud-search-input"
                  placeholder="Search PDFs by title or topic..."
                  value={materialSearch}
                  onChange={(e) => setMaterialSearch(e.target.value)}
                />
                <div className="portal-filter-pills" role="group" aria-label="Filter materials by category">
                  {MATERIAL_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`portal-filter-pill ${materialCategory === cat ? 'is-active' : ''}`}
                      onClick={() => setMaterialCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {filteredMaterials.length === 0 ? (
                <p className="portal-empty">
                  {myCourseMaterials.length === 0
                    ? `No study materials uploaded yet for ${student.course}.`
                    : 'No study materials match your search or selected category.'}
                </p>
              ) : (
                <div className="portal-cards-grid">
                  {filteredMaterials.map((item) => {
                    const safeName = `${(item.title || 'study-material').replace(/[^a-z0-9-_]+/gi, '_')}.pdf`
                    const isDownloading = downloadingId === item.id
                    return (
                      <article key={item.id} className="portal-item-card">
                        <div className="portal-card-top">
                          <span className="corner-badge">{item.category}</span>
                          <span className="portal-file-meta">{formatBytes(item.fileSize)}</span>
                        </div>
                        <h4>{item.title}</h4>
                        <p className="course-meta">{item.course}</p>
                        {item.description && <p className="portal-desc">{item.description}</p>}
                        <div className="portal-card-actions">
                          <a
                            href={item.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline-blue portal-btn-sm"
                          >
                            View PDF
                          </a>
                          <button
                            type="button"
                            className="btn-primary-blue portal-btn-sm"
                            disabled={isDownloading}
                            onClick={() => handleDownloadFile(item.id, item.fileUrl, safeName)}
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
            <div className="portal-block" style={{ marginTop: 0 }}>
              <div className="section-header-row">
                <div>
                  <h3>My Certificates</h3>
                  <p className="section-subheading">
                    Official certificates issued for {student.studentId}.
                  </p>
                </div>
              </div>

              {certificates.length === 0 ? (
                <p className="portal-empty">No certificates have been issued to your ID yet.</p>
              ) : (
                <div className="portal-cards-grid">
                  {certificates.map((cert) => {
                    const ext = cert.fileFormat ? `.${cert.fileFormat}` : '.pdf'
                    const safeCertName = `${(cert.certificateNo || 'certificate').replace(/[^a-z0-9-_]+/gi, '_')}${ext}`
                    const isDownloading = downloadingId === cert.id
                    return (
                      <article key={cert.id} className="portal-item-card">
                        <div className="portal-card-top">
                          <span className="modal-badge">{cert.certificateNo}</span>
                          <span className="portal-file-meta">Grade: {cert.grade || 'A+'}</span>
                        </div>
                        <h4>{cert.course}</h4>
                        <p className="course-meta">
                          Student: {cert.studentName} ({cert.studentId})
                        </p>
                        <p className="course-meta">
                          Issued: {cert.issueDate ? String(cert.issueDate).slice(0, 10) : '-'}
                        </p>
                        {cert.remarks && <p className="portal-desc">{cert.remarks}</p>}
                        <div className="portal-card-actions">
                          <a
                            href={cert.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline-blue portal-btn-sm"
                          >
                            View
                          </a>
                          <button
                            type="button"
                            className="btn-primary-blue portal-btn-sm"
                            disabled={isDownloading}
                            onClick={() => handleDownloadFile(cert.id, cert.fileUrl, safeCertName)}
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
        </div>
      </div>
    </div>
  )
}

export default StudentPortalPage
