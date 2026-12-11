import { useState } from 'react'
import { buildWhatsAppUrl, SITE_BRAND } from '../data/siteData'
import { api } from '../services/api'

function ContactPage() {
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
          <span className="page-eyebrow">Contact Us</span>
          <h1>Get in Touch with {SITE_BRAND.primary}</h1>
          <p>
            Visit our center in Sabira, call or WhatsApp us, or send an enquiry about admissions, batch timings, or studio services.
          </p>
        </div>
      </section>

      <section className="about-contact-section">
        <div className="container about-contact-grid">
          <div className="about-column">
            <h2>Visit or Reach Us</h2>
            <p className="about-lead">
              We are open Monday to Saturday to help students and parents with course counselling, registration, and studio bookings.
            </p>

            <div className="about-points-list">
              <div className="about-point-item">
                <h3>Center Address</h3>
                <p>{SITE_BRAND.address}</p>
              </div>
              <div className="about-point-item">
                <h3>Phone &amp; WhatsApp</h3>
                <p>{SITE_BRAND.phones.join(' / ')}</p>
              </div>
              <div className="about-point-item">
                <h3>Email Address</h3>
                <p>{SITE_BRAND.email}</p>
              </div>
              <div className="about-point-item">
                <h3>Class Hours</h3>
                <p>{SITE_BRAND.hours}</p>
              </div>
              <div className="about-point-item">
                <h3>Areas Served</h3>
                <p>{SITE_BRAND.areasServed}</p>
              </div>
            </div>

            <div className="about-zigzag-actions" style={{ marginTop: '20px' }}>
              <a
                href={SITE_BRAND.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-blue"
              >
                Open in Google Maps →
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="notif-popup-dismiss-btn"
              >
                Chat on WhatsApp
              </a>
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
                    placeholder="Tell us your preferred course, batch timing, or project requirements..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>

                <button type="submit" className="btn-primary-blue" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
