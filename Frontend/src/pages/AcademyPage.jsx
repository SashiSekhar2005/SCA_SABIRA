import CoursesSection from '../components/CoursesSection'
import StatsBar from '../components/StatsBar'
import { ACADEMY_HIGHLIGHTS } from '../data/siteData'

function AcademyPage({ onOpenEnquiry }) {
  return (
    <div className="page-wrapper">
      <section className="page-banner page-banner-academy">
        <div className="container">
          <span className="page-eyebrow">Computer Academy</span>
          <h1>Job-Ready Computer &amp; IT Training Programs</h1>
          <p>
            Classroom and live online batches with dedicated practical lab hours,
            experienced faculty, and career guidance.
          </p>
          <div className="page-banner-actions">
            <button
              type="button"
              className="btn-hero-primary"
              onClick={() => onOpenEnquiry('Academy Admission Counselling')}
            >
              Book Free Demo Class
            </button>
          </div>
        </div>
      </section>

      <StatsBar />
      <CoursesSection onEnquireCourse={onOpenEnquiry} previewOnly={false} />

      <section className="why-choose-section">
        <div className="container">
          <h2 className="section-heading">Training Methodology &amp; Support</h2>
          <div className="highlights-grid">
            {ACADEMY_HIGHLIGHTS.map((item) => (
              <article key={item.title} className="highlight-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AcademyPage
