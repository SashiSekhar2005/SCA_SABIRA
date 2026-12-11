import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
// import EnquiryModal from './components/EnquiryModal'
import NotificationPopup from './components/NotificationPopup'
import WhatsAppWidget from './components/WhatsAppWidget'
import { api } from './services/api'
import HomePage from './pages/HomePage'
import RegistrationPage from './pages/RegistrationPage'
import AcademyPage from './pages/AcademyPage'
import StudioPage from './pages/StudioPage'
import GalleryPage from './pages/GalleryPage'
import AboutPage from './pages/AboutPage'
import AboutContactPage from './pages/AboutContactPage'
import ContactPage from './pages/ContactPage'
import StudentPortalPage from './pages/StudentPortalPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import { RouterProvider } from './router'
import { useRouter } from './routerContext'
import './App.css'

function AppContent() {
  const { path } = useRouter()
  // const [enquiryTopic, setEnquiryTopic] = useState(null)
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
      case '/academy':
        return <AcademyPage onOpenEnquiry={(topic) => setEnquiryTopic(topic)} />
      case '/registration':
        return <RegistrationPage />
      case '/studio':
        return <StudioPage onOpenEnquiry={(topic) => setEnquiryTopic(topic)} />
      case '/gallery':
        return <GalleryPage />
      case '/about':
        return <AboutPage />
      case '/contact':
        return <ContactPage />
      case '/about-contact':
        return <AboutContactPage />
      case '/portal':
        return <StudentPortalPage onAuthChange={setIsStudentActive} />
      case '/admin':
        return <AdminDashboardPage onAuthChange={setIsAdminActive} />
      case '/':
      default:
        return <HomePage onOpenEnquiry={(topic) => setEnquiryTopic(topic)} />
    }
  }

  return (
    <div className="app-shell">
      {!hidePublicChrome && <Navbar onOpenEnquiry={(topic) => setEnquiryTopic(topic)} />}
      <main className="main-content">{renderPage()}</main>
      {!hidePublicChrome && (
        <>
          <Footer onOpenEnquiry={(topic) => setEnquiryTopic(topic)} />
          <WhatsAppWidget />
        </>
      )}

      {activeNotification && path !== '/admin' && path !== '/portal' && (
        <NotificationPopup
          notification={activeNotification}
          onClose={handleCloseNotification}
        />
      )}

      {/* {enquiryTopic && (
        <EnquiryModal
          topic={enquiryTopic}
          onClose={() => setEnquiryTopic(null)}
        />
      )} */}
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
