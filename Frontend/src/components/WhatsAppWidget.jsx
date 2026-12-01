import { useState } from 'react'
import { buildWhatsAppUrl } from '../data/siteData'

const QUICK_TOPICS = [
  'Course Fees & Batch Timings',
  'Tally Prime with GST',
  'Video Editing & Studio Quote',
]

function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState('')
  const [message, setMessage] = useState(
    'Hello Smart Computer Academy & Studio! I would like to know more about your courses and studio services.'
  )

  const handleSend = (e) => {
    e.preventDefault()
    const formatted = name.trim()
      ? `Hello Smart Computer Academy & Studio!\nName: ${name.trim()}\nMessage: ${message.trim()}`
      : message.trim()
    window.open(buildWhatsAppUrl(formatted), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="wa-widget-root">
      {isOpen && (
        <div
          className="wa-popup-card"
          role="dialog"
          aria-label="WhatsApp message request"
        >
          <div className="wa-popup-header">
            <div className="wa-header-info">
              <span className="wa-online-dot" aria-hidden="true" />
              <div>
                <strong>Smart Academy &amp; Studio</strong>
                <span>WhatsApp Enquiry · Replies fast</span>
              </div>
            </div>
            <button
              type="button"
              className="wa-close-btn"
              aria-label="Close WhatsApp popup"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </div>

          <form className="wa-popup-body" onSubmit={handleSend}>
            <div className="wa-greeting-bubble">
              Hi! 👋 Select a quick topic or write your message below to chat with us on
              WhatsApp.
            </div>

            <div className="wa-topic-chips">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  className="wa-topic-chip"
                  onClick={() =>
                    setMessage(
                      `Hello Smart Computer Academy & Studio! I would like details about: ${topic}.`
                    )
                  }
                >
                  {topic}
                </button>
              ))}
            </div>

            <input
              type="text"
              className="wa-input"
              placeholder="Your Name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <textarea
              className="wa-textarea"
              rows="3"
              required
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button type="submit" className="wa-send-btn">
              <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true">
                <path
                  fill="#FFFFFF"
                  d="M23.5 19.3c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.4.6-.6.2-.2.2-.4.4-.6.1-.2.1-.5 0-.7-.1-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.3 3.4 1.4 3.6c.2.2 2.5 3.8 6 5.3.8.4 1.5.6 2 .8.8.3 1.6.2 2.2.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5z"
                />
              </svg>
              <span>Send on WhatsApp</span>
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="wa-fab"
        aria-label={isOpen ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="#FFFFFF"
            d="M16 3C8.8 3 3 8.8 3 16c0 2.4.6 4.7 1.8 6.7L3 29l6.5-1.7c1.9 1.1 4.1 1.7 6.5 1.7 7.2 0 13-5.8 13-13S23.2 3 16 3zm7.5 18.3c-.3.9-1.8 1.7-2.5 1.8-.6.1-1.4.1-2.2-.1-.5-.2-1.2-.4-2-.8-3.5-1.5-5.8-5.1-6-5.3-.2-.2-1.4-1.9-1.4-3.6s.9-2.5 1.2-2.9c.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6.3.7 1 2.5 1.1 2.7.1.2.1.5 0 .7-.1.2-.2.4-.4.6-.2.2-.4.4-.6.6-.2.2-.4.4-.2.8.2.4 1 1.6 2.1 2.6 1.4 1.3 2.6 1.7 3 1.9.4.2.6.1.8-.1.2-.2.9-1 1.1-1.4.2-.4.5-.3.8-.2.3.1 2.1 1 2.5 1.2.4.2.6.3.7.5.1.2.1.9-.2 1.8z"
          />
        </svg>
      </button>
    </div>
  )
}

export default WhatsAppWidget
