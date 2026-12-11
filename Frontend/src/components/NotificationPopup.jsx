import { useEffect, useState } from 'react'
import { useRouter } from '../routerContext'

function NotificationPopup({ notification, onClose, isPreview = false }) {
  const { navigate } = useRouter()
  const duration = Number(notification?.displayDurationSeconds || 0)
  const [secondsLeft, setSecondsLeft] = useState(duration)

  useEffect(() => {
    setSecondsLeft(duration)
  }, [notification?.id, duration])

  useEffect(() => {
    if (!notification || duration <= 0) return undefined

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          onClose()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [notification, duration, onClose])

  useEffect(() => {
    if (!notification) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [notification, onClose])

  if (!notification) return null

  const handleAction = () => {
    const link = notification.ctaLink || '/academy'
    onClose()
    if (isPreview) return
    if (/^https?:\/\//i.test(link)) {
      window.open(link, '_blank', 'noopener,noreferrer')
    } else {
      navigate(link)
    }
  }

  const progressPct =
    duration > 0 ? Math.max(0, Math.min(100, (secondsLeft / duration) * 100)) : 0

  return (
    <div
      className="modal-backdrop notif-popup-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notif-popup-title"
      onClick={onClose}
    >
      <div
        className="modal-card notif-popup-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close notif-popup-close"
          aria-label="Close notification"
          onClick={onClose}
        >
          ×
        </button>

        {notification.imageUrl && (
          <div className="notif-popup-media">
            <img
              src={notification.imageUrl}
              alt={notification.title}
              className="notif-popup-img"
            />
          </div>
        )}

        <div className="notif-popup-body">
          <div className="notif-popup-badges">
            <span className="modal-badge">
              {notification.sectionType || 'Batch'}
            </span>
            {notification.courseOrBatch && (
              <span className="notif-popup-tag">{notification.courseOrBatch}</span>
            )}
            {isPreview && (
              <span className="notif-popup-preview-pill">Preview Mode</span>
            )}
          </div>

          <h3 id="notif-popup-title" className="notif-popup-title">
            {notification.title}
          </h3>

          {notification.details && (
            <p className="notif-popup-desc">{notification.details}</p>
          )}

          <div className="notif-popup-actions">
            {notification.ctaText && (
              <button
                type="button"
                className="btn-primary-blue"
                onClick={handleAction}
              >
                {notification.ctaText}
              </button>
            )}
            <button
              type="button"
              className="notif-popup-dismiss-btn"
              onClick={onClose}
            >
              Close
            </button>
          </div>

          {duration > 0 && (
            <div className="notif-popup-timer-wrap">
              <div className="notif-popup-timer-text">
                Auto-closes in {secondsLeft}s
              </div>
              <div className="notif-popup-timer-bar">
                <div
                  className="notif-popup-timer-fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default NotificationPopup
