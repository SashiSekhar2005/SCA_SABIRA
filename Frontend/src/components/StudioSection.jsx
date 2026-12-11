import { useEffect, useState } from 'react'
import heroStudioImg from '../assets/hero-studio.jpg'
import { STUDIO_FEATURE } from '../data/siteData'
import { useRouter } from '../routerContext'
import { api } from '../services/api'

function StudioSection({ onOpenQuote }) {
  const { navigate } = useRouter()
  const [liveVideos, setLiveVideos] = useState([])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  useEffect(() => {
    let active = true
    api
      .listVideos('?section=Studio')
      .then((res) => {
        if (active && Array.isArray(res.videos) && res.videos.length > 0) {
          setLiveVideos(res.videos)
        }
      })
      .catch(() => {
        // Fallback to sampleVideos when backend is offline
      })
    return () => {
      active = false
    }
  }, [])

  const videos = liveVideos.length > 0 ? liveVideos : STUDIO_FEATURE.sampleVideos
  const activeVideo = videos[selectedIndex] || videos[0]
  const thumbSrc = activeVideo?.thumbnailUrl || heroStudioImg

  return (
    <section className="studio-section studio-pro-section" id="studio">
      <div className="container studio-layout studio-pro-layout">
        <div className="studio-video-column">
          <div
            className="featured-video-card studio-pro-video-card"
            role="button"
            tabIndex={0}
            aria-label={`Play ${activeVideo?.title || STUDIO_FEATURE.featuredLabel}`}
            onClick={() => setIsPreviewOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setIsPreviewOpen(true)
              }
            }}
          >
            <img
              src={thumbSrc}
              alt={activeVideo?.title || 'Smart Creative Studio Showcase'}
              className="featured-video-thumb"
            />
            <div className="studio-pro-video-scrim" />
            <div className="studio-pro-play-wrap">
              <span className="play-button-circle studio-pro-play-btn" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="7 4 20 12 7 20 7 4" />
                </svg>
              </span>
            </div>
            <div className="studio-pro-video-footer">
              <span className="studio-pro-cat-pill">
                {activeVideo?.category || 'Creative Studio'}
                {activeVideo?.duration ? ` · ${activeVideo.duration}` : ''}
              </span>
              <p className="studio-pro-video-title">
                {liveVideos.length > 0 ? activeVideo.title : STUDIO_FEATURE.featuredLabel}
              </p>
            </div>
          </div>

          {videos.length > 1 && (
            <div className="studio-inline-playlist" aria-label="Studio video playlist">
              {videos.slice(0, 4).map((vid, idx) => (
                <button
                  key={vid.id}
                  type="button"
                  className={`studio-inline-pill ${selectedIndex === idx ? 'is-active' : ''}`}
                  onClick={() => setSelectedIndex(idx)}
                >
                  {vid.title}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="studio-info-column studio-pro-info">
          <span className="studio-pro-eyebrow">Smart Creative Studio · Sabira</span>
          <h2>{STUDIO_FEATURE.heading}</h2>
          <p className="studio-pro-desc">
            {STUDIO_FEATURE.description} From YouTube music productions and news updates to wedding films and brand reels, we deliver crisp editing and cinematic storytelling.
          </p>

          <ul className="studio-pro-features">
            <li>YouTube Channels: <strong>HRUDAYARA GEETA</strong> &amp; <strong>NAGEN NEWS</strong></li>
            <li>4K Video Shooting, Color Grading &amp; Audio Mixing</li>
            <li>Wedding Highlights, Pre-Wedding &amp; Social Reels</li>
          </ul>

          <div className="studio-pro-actions">
            <button
              type="button"
              className="btn-studio-cta"
              onClick={() => onOpenQuote('Studio / Video Editing Quote')}
            >
              {STUDIO_FEATURE.ctaLabel}
            </button>
            <button
              type="button"
              className="btn-studio-ghost"
              onClick={() => navigate('/studio')}
            >
              Explore All Videos →
            </button>
          </div>
        </div>
      </div>

      {isPreviewOpen && activeVideo && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-modal-title"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div className="modal-card modal-dark" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-badge modal-badge-purple">
                  {activeVideo.category}
                  {activeVideo.duration ? ` · ${activeVideo.duration}` : ''}
                </span>
                <h3 id="studio-modal-title">{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close video preview"
                onClick={() => setIsPreviewOpen(false)}
              >
                ×
              </button>
            </div>

            {activeVideo.youtubeId ? (
              <div className="youtube-embed-wrap">
                <iframe
                  title={activeVideo.title}
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : activeVideo.videoUrl ? (
              <video
                controls
                autoPlay
                poster={activeVideo.thumbnailUrl || undefined}
                className="portal-video-player"
                style={{ marginBottom: '16px', maxHeight: '360px' }}
                src={activeVideo.videoUrl}
              />
            ) : (
              <div className="video-embed-placeholder">
                <p>Studio Video Showcase</p>
                <span>
                  Add YouTube links or upload Studio videos from the Admin Panel (/admin) to play
                  them directly here.
                </span>
              </div>
            )}

            <div className="video-playlist-pills">
              {videos.map((vid, idx) => (
                <button
                  key={vid.id}
                  type="button"
                  className={`playlist-pill ${selectedIndex === idx ? 'is-active' : ''}`}
                  onClick={() => setSelectedIndex(idx)}
                >
                  {vid.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default StudioSection
