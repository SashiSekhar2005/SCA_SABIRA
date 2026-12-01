import { useEffect, useState } from 'react'
import { useRouter } from '../routerContext'

const ROTATING_PHRASES = [
  'Skills That Get You Jobs.',
  'Practical Computer Mastery.',
  'YouTube & Video Creativity.',
]

const HERO_SLIDES = [
  {
    badge: 'Computer Academy',
    highlight: '100% Practical Lab Hours & Job-Ready Courses',
    caption: 'Basics · Tally Prime with GST · Web Design',
  },
  {
    badge: 'Creative Studio',
    highlight: 'YouTube Entertainment & Pro Video Editing',
    caption: 'Weekly Videos · Wedding Films · Reels & Promos',
  },
  {
    badge: 'Career Support',
    highlight: 'Small Batches · Certificates · Portfolio Projects',
    caption: 'Classroom & Online Training Available',
  },
]

function HeroSection({ onOpenEnquiry }) {
  const { navigate } = useRouter()
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [slideIndex, setSlideIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(3 * 86400 + 7 * 3600 + 57 * 60 + 40)

  useEffect(() => {
    const phraseTimer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length)
    }, 3000)

    const slideTimer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 4500)

    const countdownTimer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => {
      clearInterval(phraseTimer)
      clearInterval(slideTimer)
      clearInterval(countdownTimer)
    }
  }, [])

  const days = String(Math.floor(secondsLeft / 86400)).padStart(2, '0')
  const hours = String(Math.floor((secondsLeft % 86400) / 3600)).padStart(2, '0')
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')

  const activeSlide = HERO_SLIDES[slideIndex]

  return (
    <section className="hero-section hero-ama-canvas">
      <div className="container">
        <div className="hero-ama-grid">
          <div className="hero-copy">
            <span className="hero-pill-white">
              <span className="pill-dot" aria-hidden="true" />
              Smart Computer Academy &amp; Studio
            </span>

            <h1 className="hero-title-ama">
              Learn Computer Skills &amp; Build Your
              <span className="hero-carousel-phrase" key={phraseIndex}>
                {ROTATING_PHRASES[phraseIndex]}
              </span>
            </h1>

            <p className="hero-subtitle-ama">
              Join <strong>job-oriented computer courses</strong> with daily practical lab
              hours — plus our in-house <strong>Creative Studio</strong> for YouTube
              entertainment, reels, and professional video editing.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-ama-primary"
                onClick={() => navigate('/academy')}
              >
                Explore Courses
              </button>
              <button
                type="button"
                className="btn-ama-secondary"
                onClick={() => navigate('/studio')}
              >
                See Studio Work
              </button>
            </div>

            <div className="hero-mini-stats">
              <div className="mini-stat-box">
                <strong>500+</strong>
                <span>Students</span>
              </div>
              <div className="mini-stat-box">
                <strong>12+</strong>
                <span>Courses</span>
              </div>
              <div className="mini-stat-box">
                <strong>200+</strong>
                <span>Videos Edited</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-column">
            <div className="hero-orbital-stage">
              <div className="orbital-ring" aria-hidden="true" />

              <div className="hero-callout-banner">
                {activeSlide.badge}: {activeSlide.highlight}
              </div>

              <div className="hero-carousel-card">
                <span className="carousel-slide-tag">{activeSlide.badge}</span>
                <h3>{activeSlide.highlight}</h3>
                <p>{activeSlide.caption}</p>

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
              </div>

              <div className="admission-countdown-card">
                <div className="countdown-top-row">
                  <span className="closing-pill">
                    <span className="closing-dot" aria-hidden="true" />
                    Admissions Open
                  </span>
                  <span className="countdown-month">New Batch 2026</span>
                </div>

                <h3>
                  New Batch Admission <span className="text-amber">Closing Soon!</span>
                </h3>

                <div className="countdown-alert-box">
                  <span className="alert-icon" aria-hidden="true">⚠</span>
                  <div>
                    <strong>Limited seats per batch!</strong>
                    <p>Practical lab &amp; studio training slots filling fast.</p>
                  </div>
                </div>

                <div className="countdown-bottom-row">
                  <div className="countdown-digits" aria-label="Admission countdown">
                    <div className="digit-box">
                      <strong>{days}</strong>
                      <span>Days</span>
                    </div>
                    <div className="digit-box">
                      <strong>{hours}</strong>
                      <span>Hrs</span>
                    </div>
                    <div className="digit-box">
                      <strong>{mins}</strong>
                      <span>Min</span>
                    </div>
                    <div className="digit-box">
                      <strong>{secs}</strong>
                      <span>Sec</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn-countdown-enroll"
                    onClick={() => onOpenEnquiry('New Batch Admission')}
                  >
                    Enroll Now!
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
