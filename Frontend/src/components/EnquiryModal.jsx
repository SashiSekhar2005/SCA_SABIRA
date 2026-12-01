import { useState } from 'react'
import { buildWhatsAppUrl } from '../data/siteData'
import { api } from '../services/api'

function EnquiryModal({ topic, onClose }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [interest, setInterest] = useState(topic || 'General Enquiry')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [mailSent, setMailSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await api.submitEnquiry({
        name,
        phone,
        email: email || undefined,
        interest,
        message,
      })
      setMailSent(Boolean(res.emailNotification?.sent))
      setSubmitted(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-badge">Smart Computer Academy &amp; Studio</span>
            <h3 id="enquiry-modal-title">Enquire / Get a Quote</h3>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="Close enquiry form"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {submitted ? (
          <div className="enquiry-success">
            <div className="portal-alert-success" style={{ width: '100%', marginBottom: 0 }}>
              <strong>Thank you, {name || 'there'}!</strong> Your enquiry for{' '}
              <strong>{interest}</strong> has been received
              {mailSent ? ' and forwarded to our official academy email.' : '. Our team will contact you shortly.'}
            </div>
            <div className="modal-footer">
              <a
                href={buildWhatsAppUrl(
                  `Hello Smart Computer Academy & Studio!\nName: ${name}\nPhone: ${phone}\nInterested In: ${interest}${message ? `\nMessage: ${message}` : ''}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-blue"
              >
                Send on WhatsApp
              </a>
              <button type="button" className="btn-secondary-ghost" onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <form className="enquiry-form" onSubmit={handleSubmit}>
            {error && <div className="portal-alert-error">{error}</div>}
            <label>
              <span>Your Name</span>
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
              <span>Email (Optional)</span>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label>
              <span>Interested In</span>
              <input
                type="text"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
              />
            </label>

            <label>
              <span>Message (Optional)</span>
              <textarea
                rows="3"
                placeholder="Tell us about the course or video project..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>

            <div className="modal-footer">
              <button type="button" className="btn-secondary-ghost" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-primary-blue" disabled={submitting}>
                {submitting ? 'Sending...' : 'Submit Enquiry'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default EnquiryModal
