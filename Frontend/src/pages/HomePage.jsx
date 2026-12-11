import heroLabImg from '../assets/hero-lab.jpg'
import heroStudioImg from '../assets/hero-studio.jpg'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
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
          <div className="section-header-row" style={{ marginBottom: '28px' }}>
            <div>
              <span className="section-tag-blue">Two Pillars · One Destination</span>
              <h2 className="section-heading">Practical Academy &amp; Creative Studio</h2>
              <p className="section-subheading">
                Build job-ready computer skills in our 18-PC lab or collaborate with our video production team.
              </p>
            </div>
          </div>

          <div className="pillar-grid">
            <article className="pillar-card-pro">
              <div className="pillar-pro-banner">
                <img
                  src={heroLabImg}
                  alt="Students practicing in Smart Computer Academy lab"
                  className="pillar-pro-img"
                />
                <div className="pillar-pro-scrim pillar-scrim-blue" />
                <div className="pillar-pro-banner-top">
                  <span className="pillar-pro-icon" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  </span>
                  <span className="pillar-pro-badge">Govt. Recognized IT Training</span>
                </div>
              </div>

              <div className="pillar-pro-body">
                <h2>Computer Academy</h2>
                <p>
                  Job-oriented computer courses with daily practical lab hours, personal attention, and printed study notes in Odia &amp; English.
                </p>
                <ul className="pillar-pro-list">
                  <li>OKCL OS-CIT, DCA, PGDCA, CCC &amp; O Level</li>
                  <li>Tally Prime with GST, MS Office &amp; Web Design</li>
                  <li>18 Computers · Dedicated Theory &amp; Practical Lab</li>
                  <li>Morning &amp; Evening Batches · Exam &amp; Career Support</li>
                </ul>
                <div className="pillar-pro-actions">
                  <button
                    type="button"
                    className="btn-primary-blue"
                    onClick={() => navigate('/academy')}
                  >
                    Explore Courses →
                  </button>
                  <button
                    type="button"
                    className="notif-popup-dismiss-btn"
                    onClick={() => navigate('/registration')}
                  >
                    Apply Online
                  </button>
                </div>
              </div>
            </article>

            <article className="pillar-card-pro">
              <div className="pillar-pro-banner">
                <img
                  src={heroStudioImg}
                  alt="Smart Creative Studio video editing workstation"
                  className="pillar-pro-img"
                />
                <div className="pillar-pro-scrim pillar-scrim-purple" />
                <div className="pillar-pro-banner-top">
                  <span className="pillar-pro-icon" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="3" />
                      <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
                    </svg>
                  </span>
                  <span className="pillar-pro-badge">YouTube &amp; Media Production</span>
                </div>
              </div>

              <div className="pillar-pro-body">
                <h2>Creative Studio</h2>
                <p>
                  End-to-end video shooting, editing, and YouTube content production for music, news, weddings, and local businesses.
                </p>
                <ul className="pillar-pro-list">
                  <li>YouTube Production (HRUDAYARA GEETA &amp; NAGEN NEWS)</li>
                  <li>Wedding Films, Pre-Wedding &amp; Event Highlights</li>
                  <li>Instagram Reels, Shorts &amp; Promotional Ads</li>
                  <li>Pro Color Grading, Audio Mixing &amp; Thumbnails</li>
                </ul>
                <div className="pillar-pro-actions">
                  <button
                    type="button"
                    className="btn-primary-purple"
                    onClick={() => navigate('/studio')}
                  >
                    See Studio Work →
                  </button>
                  <button
                    type="button"
                    className="notif-popup-dismiss-btn"
                    onClick={() => onOpenEnquiry('Creative Studio Shoot / Video Editing')}
                  >
                    Book a Shoot
                  </button>
                </div>
              </div>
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

      <AboutSection />
      <StudioSection onOpenQuote={onOpenEnquiry} />
      <GallerySection />
      <TestimonialsSection />
    </>
  )
}

export default HomePage
