import { useState } from 'react'
import certificateImg from '../assets/Certificate.jpeg'
import cofounderImg from '../assets/Cofounder.png'
import { ACADEMY_HIGHLIGHTS, SITE_BRAND } from '../data/siteData'
import { api } from '../services/api'

function AboutContactPage() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [topic, setTopic] = useState('Academy Admission')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await api.submitEnquiry({ name, phone, interest: topic, message })
      setSent(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-wrapper">
      <section className="page-banner page-banner-academy">
        <div className="container">
          <span className="page-eyebrow">About &amp; Contact</span>
          <h1>About {SITE_BRAND.fullName}</h1>
          <p>
            Combining hands-on computer education with professional video production and
            YouTube content creation.
          </p>
        </div>
      </section>

      <section className="about-contact-section">
        <div className="container">
          <div className="about-founder-card">
            <div className="about-founder-photo-wrap">
              <img
                src={cofounderImg}
                alt={`${SITE_BRAND.owner} — Founder of ${SITE_BRAND.fullName}`}
                className="about-founder-photo"
              />
            </div>
            <div className="about-founder-body">
              <span className="modal-badge">Founder &amp; Director · Est. {SITE_BRAND.startedYear}</span>
              <h2>{SITE_BRAND.owner}</h2>
              <p className="about-founder-role">{SITE_BRAND.fullName} · Sabira, Odisha</p>
              <p className="about-founder-quote">
                &ldquo;Our goal since {SITE_BRAND.startedYear} has been simple: give every student
                in {SITE_BRAND.areasServed} hands-on computer skills in{' '}
                {SITE_BRAND.languages}, backed by real lab practice, personal attention, and
                modern creative studio training.&rdquo;
              </p>
              <div className="about-founder-tags">
                <span>18 Lab Computers</span>
                <span>1 Theory + 1 Practical Lab</span>
                <span>Odia &amp; English</span>
                <span>Placement Support</span>
              </div>
            </div>
          </div>

          <div className="about-cert-showcase">
            <div className="about-cert-showcase-img-wrap">
              <img
                src={certificateImg}
                alt="The Odisha Gazette Notification No. 435 — OKCL OS-CIT Recognition"
                className="about-cert-showcase-img"
              />
            </div>
            <div className="about-cert-showcase-body">
              <span className="modal-badge">Official Recognition · The Odisha Gazette</span>
              <h2>OKCL OS-CIT Government Recognition</h2>
              <p>
                Published in <strong>The Odisha Gazette (Extraordinary No. 465, 19 March 2021)</strong> by the Electronics &amp; Information Technology Department (Notification No. 435—EIT-SCH-I-MISC-0005/2020-E&amp;IT):
              </p>
              <p>
                The <strong>Odisha State Certificate in Information Technology (OS-CIT)</strong> course of <strong>Odisha Knowledge Corporation Limited (OKCL)</strong> is officially declared valid for basic computer proficiency in recruitments conducted by State Government, SPSUs, and Government/Semi-Government Agencies requiring <strong>DCA, PGDCA, or NIELIT &lsquo;O&rsquo; Level</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="container about-contact-grid">
          <div className="about-column">
            <h2>Our Story, Mission &amp; Infrastructure</h2>
            <p className="about-lead">
              Established in {SITE_BRAND.startedYear} and led by{' '}
              <strong>{SITE_BRAND.owner}</strong>, {SITE_BRAND.fullName} bridges practical
              computer education and creative media production. We teach in{' '}
              <strong>{SITE_BRAND.languages}</strong> for learners across{' '}
              {SITE_BRAND.areasServed}, while also running our in-house YouTube channels{' '}
              <strong>HRUDAYARA GEETA</strong> (Music Production) and{' '}
              <strong>NAGEN NEWS</strong> (News Updates).
            </p>

            <div className="about-points-list">
              {ACADEMY_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="about-point-item">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-form-card">
            <h2>Send an Enquiry</h2>
            <p>Ask about upcoming batches, course fees, or studio video editing quotes.</p>

            {sent ? (
              <div className="enquiry-success">
                <p>
                  Thank you, <strong>{name || 'friend'}</strong>! Your message regarding{' '}
                  <strong>{topic}</strong> has been recorded.
                </p>
                <button
                  type="button"
                  className="btn-primary-blue"
                  onClick={() => {
                    setSent(false)
                    setName('')
                    setPhone('')
                    setMessage('')
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="enquiry-form" onSubmit={handleSubmit}>
                {error && <div className="portal-alert-error">{error}</div>}
                <label>
                  <span>Full Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label>
                  <span>Phone / WhatsApp</span>
                  <input
                    type="tel"
                    required
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>

                <label>
                  <span>Enquiry For</span>
                  <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                    <option value="Academy Admission">Academy Admission</option>
                    <option value="Course Fee & Batch Timings">Course Fee &amp; Batch Timings</option>
                    <option value="YouTube / Video Editing Quote">
                      YouTube / Video Editing Quote
                    </option>
                    <option value="General Question">General Question</option>
                  </select>
                </label>

                <label>
                  <span>Message</span>
                  <textarea
                    rows="4"
                    placeholder="How can we help you?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>

                <button type="submit" className="btn-primary-blue" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Submit Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutContactPage
