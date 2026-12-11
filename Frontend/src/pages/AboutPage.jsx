import { useState } from 'react'
import certificateImg from '../assets/Certificate.jpeg'
import cofounderImg from '../assets/Cofounder.png'
import { ACADEMY_HIGHLIGHTS, SITE_BRAND } from '../data/siteData'
import { useRouter } from '../routerContext'

function AboutPage() {
  const { navigate } = useRouter()
  const [certZoomOpen, setCertZoomOpen] = useState(false)

  return (
    <div className="page-wrapper">
      <section className="page-banner page-banner-academy">
        <div className="container">
          <span className="page-eyebrow">About Us</span>
          <h1>About {SITE_BRAND.fullName}</h1>
          <p>
            Empowering students in Sabira &amp; nearby regions with practical computer education, Government-recognized OS-CIT certification, and creative studio training since {SITE_BRAND.startedYear}.
          </p>
        </div>
      </section>

      <section className="about-contact-section">
        <div className="container">
          <div className="about-zigzag-list">
            {/* Row 1: Left Photo, Right Story */}
            <article className="about-zigzag-row">
              <div className="about-zigzag-media">
                <img
                  src={cofounderImg}
                  alt={`${SITE_BRAND.owner} — Founder of ${SITE_BRAND.fullName}`}
                  className="about-zigzag-photo"
                />
              </div>
              <div className="about-zigzag-body">
                <span className="modal-badge">Founder &amp; Director · Est. {SITE_BRAND.startedYear}</span>
                <h3>{SITE_BRAND.owner}</h3>
                <p className="about-zigzag-sub">{SITE_BRAND.fullName} · Sabira, Odisha</p>
                <p className="about-zigzag-text">
                  &ldquo;Our goal since {SITE_BRAND.startedYear} has been simple: give every student in {SITE_BRAND.areasServed} hands-on computer skills in {SITE_BRAND.languages}, backed by real lab practice, personal attention, and modern creative studio training.&rdquo;
                </p>
                <p className="about-zigzag-text">
                  We believe learning computers should never be limited to textbooks. Every learner receives dedicated lab time, step-by-step guidance from beginner to advanced levels, and career-ready certification.
                </p>
                <div className="about-founder-tags">
                  <span>18 Lab Computers</span>
                  <span>1 Theory + 1 Practical Lab</span>
                  <span>Odia &amp; English</span>
                  <span>Projector &amp; Power Backup</span>
                  <span>Placement Support</span>
                </div>
              </div>
            </article>

            {/* Row 2: Left Details, Right Full Certificate */}
            <article className="about-zigzag-row about-zigzag-row-reverse">
              <div className="about-zigzag-body">
                <span className="modal-badge">Official Recognition · The Odisha Gazette</span>
                <h3>OKCL OS-CIT Government Recognition</h3>
                <p className="about-zigzag-sub">
                  Extraordinary Gazette No. 465 · Cuttack, March 19, 2021 · E&amp;IT Department
                </p>
                <p className="about-zigzag-text">
                  Under Notification No. <strong>435—EIT-SCH-I-MISC-0005/2020-E&amp;IT</strong> (dated 8th February 2021), the Government of Odisha has officially declared the <strong>Odisha State Certificate in Information Technology (OS-CIT)</strong> course of <strong>Odisha Knowledge Corporation Limited (OKCL)</strong> as valid proof of basic computer proficiency.
                </p>
                <p className="about-zigzag-text">
                  This certification makes students eligible for recruitments conducted by <strong>State Government Departments, SPSUs, and Government or Semi-Government Agencies</strong> requiring qualifications such as <strong>DCA / PGDCA</strong> from Universities / AICTE-recognised Institutions or <strong>NIELIT &lsquo;O&rsquo; Level</strong>.
                </p>
                <div className="about-zigzag-actions">
                  <button
                    type="button"
                    className="btn-primary-blue"
                    onClick={() => navigate('/registration')}
                  >
                    Apply for Admission →
                  </button>
                  <button
                    type="button"
                    className="notif-popup-dismiss-btn"
                    onClick={() => navigate('/contact')}
                  >
                    Contact Academy
                  </button>
                </div>
              </div>
              <div className="about-zigzag-media">
                <button
                  type="button"
                  className="about-zigzag-cert-btn"
                  onClick={() => setCertZoomOpen(true)}
                  aria-label="View full Odisha Gazette Notification"
                >
                  <img
                    src={certificateImg}
                    alt="The Odisha Gazette Notification No. 435 — OKCL OS-CIT Recognition"
                    className="about-zigzag-cert-img"
                  />
                  <span className="about-cert-zoom-caption">Click to View Full Certificate</span>
                </button>
              </div>
            </article>
          </div>

          <div style={{ marginTop: '42px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px', color: 'var(--slate-900)' }}>
              Infrastructure, Highlights &amp; Creative Studio
            </h2>
            <p className="about-lead" style={{ marginBottom: '22px' }}>
              Our center at {SITE_BRAND.address} combines structured computer classes ({SITE_BRAND.facilities}) with an active media studio running <strong>HRUDAYARA GEETA</strong> (Music Production) and <strong>NAGEN NEWS</strong> (News Updates).
            </p>
            <div className="highlights-grid">
              {ACADEMY_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="highlight-card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {certZoomOpen && (
        <div
          className="modal-backdrop notif-popup-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Odisha Gazette Certificate"
          onClick={() => setCertZoomOpen(false)}
        >
          <div className="cert-zoom-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close notif-popup-close"
              aria-label="Close certificate preview"
              onClick={() => setCertZoomOpen(false)}
            >
              ×
            </button>
            <img
              src={certificateImg}
              alt="The Odisha Gazette — OKCL OS-CIT Recognition"
              className="cert-zoom-img"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default AboutPage
