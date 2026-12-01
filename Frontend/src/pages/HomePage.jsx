import HeroSection from '../components/HeroSection'
import CoursesSection from '../components/CoursesSection'
import StudioSection from '../components/StudioSection'
import GallerySection from '../components/GallerySection'
import TestimonialsSection from '../components/TestimonialsSection'
import { STUDENTS_CORNER } from '../data/siteData'
import { useRouter } from '../routerContext'

function HomePage({ onOpenEnquiry }) {
  const { navigate } = useRouter()

  return (
    <>
      <HeroSection onOpenEnquiry={onOpenEnquiry} />

      <section className="pillars-white-section">
        <div className="container">
          <div className="pillar-grid">
            <article className="pillar-card pillar-academy">
              <div className="pillar-icon" aria-hidden="true">
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <h2>Computer Academy</h2>
              <p>
                Basics, Tally, graphic design, web and more, with practical lab hours.
              </p>
              <button
                type="button"
                className="btn-pillar"
                onClick={() => navigate('/academy')}
              >
                Explore courses
              </button>
            </article>

            <article className="pillar-card pillar-studio">
              <div className="pillar-icon" aria-hidden="true">
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="3" />
                  <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <h2>Creative Studio</h2>
              <p>
                YouTube entertainment, wedding films, reels and promotional edits.
              </p>
              <button
                type="button"
                className="btn-pillar"
                onClick={() => navigate('/studio')}
              >
                See our work
              </button>
            </article>
          </div>
        </div>
      </section>

      <CoursesSection onEnquireCourse={onOpenEnquiry} previewOnly />

      <section className="why-choose-section students-corner-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-tag-blue">Student&apos;s Corner</span>
              <h2 className="section-heading">Built for Practical Learning &amp; Results</h2>
              <p className="section-subheading">
                Everything students need from day one: guided labs, mock tests, certificates,
                and career support.
              </p>
            </div>
          </div>

          <div className="highlights-grid">
            {STUDENTS_CORNER.map((item) => (
              <article key={item.title} className="highlight-card corner-card">
                <span className="corner-badge">{item.badge}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <StudioSection onOpenQuote={onOpenEnquiry} />
      <GallerySection />
      <TestimonialsSection />
    </>
  )
}

export default HomePage
