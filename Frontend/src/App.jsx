import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import EnquiryModal from './components/EnquiryModal'
import WhatsAppWidget from './components/WhatsAppWidget'
import HomePage from './pages/HomePage'
import AcademyPage from './pages/AcademyPage'
import StudioPage from './pages/StudioPage'
import GalleryPage from './pages/GalleryPage'
import AboutContactPage from './pages/AboutContactPage'
import StudentPortalPage from './pages/StudentPortalPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import { RouterProvider } from './router'
import { useRouter } from './routerContext'
import './App.css'

function AppContent() {
  const { path } = useRouter()
  const [enquiryTopic, setEnquiryTopic] = useState(null)
  const [isAdminActive, setIsAdminActive] = useState(false)
  const [isStudentActive, setIsStudentActive] = useState(false)

  const hidePublicChrome =
    (path === '/admin' && isAdminActive) || (path === '/portal' && isStudentActive)

  useEffect(() => {
    if (path === '/admin' || path === '/portal') return
    if (sessionStorage.getItem('sca_enquiry_popup_shown') === 'true') return

    const timer = setTimeout(() => {
      sessionStorage.setItem('sca_enquiry_popup_shown', 'true')
      setEnquiryTopic((prev) => prev || 'General Enquiry')
    }, 3000)

    return () => clearTimeout(timer)
  }, [path])

  const renderPage = () => {
    switch (path) {
      case '/academy':
        return <AcademyPage onOpenEnquiry={(topic) => setEnquiryTopic(topic)} />
      case '/studio':
        return <StudioPage onOpenEnquiry={(topic) => setEnquiryTopic(topic)} />
      case '/gallery':
        return <GalleryPage />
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

      {enquiryTopic && (
        <EnquiryModal
          topic={enquiryTopic}
          onClose={() => setEnquiryTopic(null)}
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
