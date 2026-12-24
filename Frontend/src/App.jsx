import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import NotificationPopup from './components/NotificationPopup'
import WhatsAppWidget from './components/WhatsAppWidget'
import { api } from './services/api'
import HomePage from './pages/HomePage'
import RegistrationPage from './pages/RegistrationPage'
import AcademyPage from './pages/AcademyPage'
import CourseDetailPage from './pages/CourseDetailPage'
import StudioPage from './pages/StudioPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'
import StudentPortalPage from './pages/StudentPortalPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import { RouterProvider } from './router'
import { useRouter } from './routerContext'

function AppContent() {
  const { path, navigate } = useRouter()
  const [isAdminActive, setIsAdminActive] = useState(false)
  const [isStudentActive, setIsStudentActive] = useState(false)
  const [activeNotification, setActiveNotification] = useState(null)

  const hidePublicChrome =
    (path === '/admin' && isAdminActive) || (path === '/portal' && isStudentActive)

  useEffect(() => {
    if (path === '/admin' || path === '/portal') return undefined

    let cancelled = false
    let delayTimer = null

    async function loadPopupNotification() {
      try {
        const res = await api.getActiveNotifications()
        const notif = res?.notification
        if (!notif || cancelled) return

        const dismissKey = `sca_notif_dismissed_${notif.id}_${notif.updatedAt || ''}`
        if (sessionStorage.getItem(dismissKey) === 'true') return

        const delayMs = Math.max(0, Number(notif.delaySeconds ?? 1)) * 1000
        delayTimer = setTimeout(() => {
          if (!cancelled) setActiveNotification(notif)
        }, delayMs)
      } catch {
        // Ignore silent failure on public popup fetch
      }
    }

    loadPopupNotification()
    return () => {
      cancelled = true
      if (delayTimer) clearTimeout(delayTimer)
    }
  }, [path])

  const handleCloseNotification = () => {
    if (activeNotification) {
      const dismissKey = `sca_notif_dismissed_${activeNotification.id}_${activeNotification.updatedAt || ''}`
      sessionStorage.setItem(dismissKey, 'true')
    }
    setActiveNotification(null)
  }

  const renderPage = () => {
    switch (path) {
      case '/courses':
      case '/academy':
        return <AcademyPage onOpenEnquiry={() => navigate('/contact')} />
      case '/courses/oscit':
        return <CourseDetailPage courseSlug="oscit" />
      case '/courses/oscit-a':
        return <CourseDetailPage courseSlug="oscit-a" />
      case '/courses/oscit-a-plus':
        return <CourseDetailPage courseSlug="oscit-a-plus" />
      case '/courses/pgdca':
        return <CourseDetailPage courseSlug="pgdca" />
      case '/admission':
      case '/registration':
        return <RegistrationPage />
      case '/studio':
        return <StudioPage onOpenEnquiry={() => navigate('/contact')} />
      case '/gallery':
        return <GalleryPage />
      case '/contact':
        return <ContactPage />
      case '/portal':
        return <StudentPortalPage onAuthChange={setIsStudentActive} />
      case '/admin':
        return <AdminDashboardPage onAuthChange={setIsAdminActive} />
      case '/':
      default:
        return <HomePage onOpenEnquiry={() => navigate('/contact')} />
    }
  }

  return (
    <div className="app-shell">
      {!hidePublicChrome && <Navbar onOpenEnquiry={(topic) => setEnquiryTopic(topic)} />}
      <main className="main-content">{renderPage()}</main>
      {!hidePublicChrome && (
        <>
          <Footer onOpenEnquiry={() => navigate('/contact')} />
          <WhatsAppWidget />
        </>
      )}

      {activeNotification && path !== '/admin' && path !== '/portal' && (
        <NotificationPopup
          notification={activeNotification}
          onClose={handleCloseNotification}
        />
      )}
    </div>
  )
}

function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  )
}

export default App
