import heroLabImg from '../assets/hero-lab.jpg'
import heroStudioImg from '../assets/hero-studio.jpg'
import HeroSection from '../components/HeroSection'
import HeroTickerBar from '../components/HeroTickerBar'
import DemandCoursesSection from '../components/DemandCoursesSection'
import GovtCertificateSection from '../components/GovtCertificateSection'
import VideoStudioSection from '../components/VideoStudioSection'
import GallerySection from '../components/GallerySection'
import TestimonialsSection from '../components/TestimonialsSection'
import { STUDENTS_CORNER } from '../data/siteData'
import { useRouter } from '../routerContext'

function HomePage({ onOpenEnquiry }) {
  const { navigate } = useRouter()

  return (
    <>
      <HeroSection onOpenEnquiry={onOpenEnquiry} />
      <HeroTickerBar />
      <DemandCoursesSection />
      <GovtCertificateSection />
      <VideoStudioSection onOpenEnquiry={onOpenEnquiry} />
      <TestimonialsSection />
    </>
  )
}

export default HomePage
