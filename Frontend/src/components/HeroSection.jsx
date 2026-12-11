import { useEffect, useState } from 'react'
import heroCareerImg from '../assets/hero-career.jpg'
import heroLabImg from '../assets/hero-lab.jpg'
import heroStudioImg from '../assets/hero-studio.jpg'
import { useRouter } from '../routerContext'

const ROTATING_PHRASES = [
  'Skills That Get You Jobs.',
  'Practical Computer Mastery.',
  'YouTube & Video Creativity.',
]

const HERO_SLIDES = [
  {
    badge: 'Computer Academy',
    caption: 'OS-CIT · DCA · PGDCA · Tally Prime',
    image: heroLabImg,
    alt: 'Students practicing in Smart Computer Academy computer lab',
  },
  {
    badge: 'Creative Studio',
    caption: 'YouTube · Wedding Films · Reels',
    image: heroStudioImg,
    alt: 'Smart Creative Studio video editing and production workstation',
  },
  {
    badge: 'Career Support',
    caption: 'Small Batches · Govt-Recognized Certificates',
    image: heroCareerImg,
    alt: 'Instructor guiding students at computer workstation',
  },
]

function HeroSection({ onOpenEnquiry }) {
  const { navigate } = useRouter()
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [slideIndex, setSlideIndex] = useState(0)

  useEffect(() => {
    const phraseTimer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length)
    }, 3000)

    const slideTimer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 4500)

    return () => {
      clearInterval(phraseTimer)
      clearInterval(slideTimer)
    }
  }, [])

  const activeSlide = HERO_SLIDES[slideIndex]
  const goPrev = () =>
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  const goNext = () => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)

  return (
    <section className="hero-section hero-ama-canvas hero-photo-stage hero-minimal-stage">
      {/* Full-Bleed Synced Background Image Carousel */}
      <div className="hero-bg-carousel" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.badge}
            src={slide.image}
            alt={slide.alt}
            className={`hero-bg-slide ${slideIndex === idx ? 'is-active' : ''}`}
          />
        ))}
        <div className="hero-bg-overlay hero-bg-overlay-clean" />
      </div>

      <div className="container hero-foreground">
        <div className="hero-minimal-layout">
          <div className="hero-copy hero-copy-minimal">
            <span className="hero-pill-white hero-pill-glass">
              <span className="pill-dot" aria-hidden="true" />
              Smart Computer Academy &amp; Studio
            </span>

            <h1 className="hero-title-ama hero-title-light">
              Learn Computer Skills &amp; Build Your
              <span className="hero-carousel-phrase hero-phrase-bright" key={phraseIndex}>
                {ROTATING_PHRASES[phraseIndex]}
              </span>
            </h1>

            <p className="hero-subtitle-ama hero-subtitle-light">
              Daily practical lab hours &amp; creative video production in Sabira.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-ama-primary hero-btn-amber"
                onClick={() => navigate('/academy')}
              >
                Explore Courses
              </button>
              <button
                type="button"
                className="btn-ama-secondary hero-btn-glass"
                onClick={() => onOpenEnquiry('New Batch Admission')}
              >
                Enroll Now
              </button>
            </div>
          </div>

          <div className="hero-slide-controls-bar">
            <div className="hero-slide-caption">
              <strong>{activeSlide.badge}</strong>
              <span>{activeSlide.caption}</span>
            </div>
            <div className="hero-slide-nav">
              <button
                type="button"
                className="hero-arrow-btn"
                aria-label="Previous slide"
                onClick={goPrev}
              >
                ‹
              </button>
              <div className="carousel-dots" role="tablist" aria-label="Hero highlights">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.badge}
                    type="button"
                    role="tab"
                    aria-selected={slideIndex === idx}
                    aria-label={`Show ${slide.badge}`}
                    className={`carousel-dot ${slideIndex === idx ? 'is-active' : ''}`}
                    onClick={() => setSlideIndex(idx)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="hero-arrow-btn"
                aria-label="Next slide"
                onClick={goNext}
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
