import { useState } from 'react'
import certificateImg from '../assets/Certificate.jpeg'
import cofounderImg from '../assets/Cofounder.png'
import { SITE_BRAND } from '../data/siteData'
import { useRouter } from '../routerContext'

function AboutSection() {
  const { navigate } = useRouter()
  const [certZoomOpen, setCertZoomOpen] = useState(false)

  return (
    <section className="about-home-section" aria-label="About Smart Computer Academy">
      <div className="container">
        <div className="section-header-row" style={{ marginBottom: '28px' }}>
          <div>
            <span className="section-tag-blue">About Us &amp; Recognition</span>
            <h2 className="section-heading">Trusted Computer Education Since {SITE_BRAND.startedYear}</h2>
            <p className="section-subheading">
              Practical lab training in {SITE_BRAND.languages} with Government-recognized OKCL OS-CIT certification.
            </p>
          </div>
          <button
            type="button"
            className="btn-link-arrow"
            onClick={() => navigate('/about')}
          >
            Read Full About →
          </button>
        </div>

        <div className="about-zigzag-list">
          {/* Row 1: Left Photo, Right Letter */}
          <article className="about-zigzag-row">
            <div className="about-zigzag-media">
              <img
                src={cofounderImg}
                alt={`${SITE_BRAND.owner} — Founder & Director`}
                className="about-zigzag-photo"
              />
            </div>
            <div className="about-zigzag-body">
              <span className="modal-badge">Founder &amp; Director · Est. {SITE_BRAND.startedYear}</span>
              <h3>{SITE_BRAND.owner}</h3>
              <p className="about-zigzag-sub">{SITE_BRAND.fullName} · Sabira, Odisha</p>
              <p className="about-zigzag-text">
                Established in {SITE_BRAND.startedYear} near SBI ATM, Station Bazar, Sabira, our academy is dedicated to building job-ready computer skills for students across {SITE_BRAND.areasServed}. Every student gets dedicated hands-on practice on our 18 lab computers, guided by supportive faculty in both <strong>{SITE_BRAND.languages}</strong>.
              </p>
              <p className="about-zigzag-text">
                Alongside computer education (OS-CIT, DCA, PGDCA, CCC, O Level, Tally Prime), we operate an in-house Creative Studio producing YouTube music videos (<strong>HRUDAYARA GEETA</strong>) and regional news (<strong>NAGEN NEWS</strong>).
              </p>
              <div className="about-founder-tags">
                <span>18 Lab Computers</span>
                <span>1 Theory + 1 Practical Lab</span>
                <span>Odia &amp; English</span>
                <span>Projector &amp; Power Backup</span>
                <span>Creative Studio</span>
              </div>
            </div>
          </article>

          {/* Row 2: Left Letter, Right Photo */}
          <article className="about-zigzag-row about-zigzag-row-reverse">
            <div className="about-zigzag-body">
              <span className="modal-badge">Govt. of Odisha Gazette · Notification No. 435</span>
              <h3>OKCL OS-CIT Government Recognition</h3>
              <p className="about-zigzag-sub">
                Electronics &amp; Information Technology Department · Extra-Ordinary Gazette No. 465 (19 March 2021)
              </p>
              <p className="about-zigzag-text">
                Under Notification No. 435—EIT-SCH-I-MISC-0005/2020-E&amp;IT (dated 8th February 2021), the Government of Odisha has officially declared the <strong>Odisha State Certificate in Information Technology (OS-CIT)</strong> course of <strong>Odisha Knowledge Corporation Limited (OKCL)</strong> as valid proof of basic computer proficiency.
              </p>
              <p className="about-zigzag-text">
                It is accepted for eligibility in recruitments conducted by <strong>State Government Departments, SPSUs, and Government / Semi-Government Agencies</strong> requiring qualifications such as <strong>DCA, PGDCA</strong> from Universities / AICTE-recognised Institutions, or <strong>NIELIT &lsquo;O&rsquo; Level</strong>.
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
                  onClick={() => navigate('/about')}
                >
                  Learn More
                </button>
              </div>
            </div>
            <div className="about-zigzag-media about-zigzag-cert-wrap">
              <button
                type="button"
                className="about-zigzag-cert-btn"
                onClick={() => setCertZoomOpen(true)}
                aria-label="View Odisha Gazette OS-CIT Recognition Notification"
              >
                <img
                  src={certificateImg}
                  alt="The Odisha Gazette — OKCL OS-CIT Government Recognition Notification"
                  className="about-zigzag-cert-img"
                />
                <span className="about-cert-zoom-caption">Click to View Full Certificate</span>
              </button>
            </div>
          </article>
        </div>
      </div>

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
    </section>
  )
}

export default AboutSection
