import { useEffect, useState } from 'react'
import { STUDIO_FEATURE } from '../data/siteData'
import { api } from '../services/api'

function StudioSection({ onOpenQuote }) {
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

  return (
    <section className="studio-section" id="studio">
      <div className="container studio-layout">
        <div className="studio-video-column">
          <div
            className="featured-video-card"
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
            {activeVideo?.thumbnailUrl && (
              <img
                src={activeVideo.thumbnailUrl}
                alt={activeVideo.title}
                className="featured-video-thumb"
              />
            )}
            <div className="featured-video-overlay">
              <span className="play-button-circle" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="7 4 20 12 7 20 7 4" />
                </svg>
              </span>
              <p className="featured-video-label">
                {liveVideos.length > 0 ? activeVideo.title : STUDIO_FEATURE.featuredLabel}
              </p>
            </div>
          </div>
        </div>

        <div className="studio-info-column">
          <h2>{STUDIO_FEATURE.heading}</h2>
          <p>{STUDIO_FEATURE.description}</p>
          <button
            type="button"
            className="btn-studio-cta"
            onClick={() => onOpenQuote('Studio / Video Editing Quote')}
          >
            {STUDIO_FEATURE.ctaLabel}
          </button>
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
