import { useEffect, useState } from 'react'
import StudioSection from '../components/StudioSection'
import { STUDIO_FEATURE, STUDIO_SERVICES } from '../data/siteData'
import { api } from '../services/api'

function StudioPage({ onOpenEnquiry }) {
  const [liveVideos, setLiveVideos] = useState([])
  const [playingVideo, setPlayingVideo] = useState(null)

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

  const showcaseVideos = liveVideos.length > 0 ? liveVideos : STUDIO_FEATURE.sampleVideos

  return (
    <div className="page-wrapper">
      <section className="page-banner page-banner-studio">
        <div className="container">
          <span className="page-eyebrow page-eyebrow-purple">Creative Studio</span>
          <h1>YouTube Entertainment, Event Films &amp; Pro Editing</h1>
          <p>
            From weekly YouTube entertainment to wedding films, reels, and before-and-after
            color grading — crafted by our in-house studio team.
          </p>
        </div>
      </section>

      <StudioSection onOpenQuote={onOpenEnquiry} />

      <section className="studio-catalog-section">
        <div className="container">
          <h2 className="section-heading">Recent Video &amp; Editing Showcases</h2>
          <div className="studio-videos-grid">
            {showcaseVideos.map((video) => (
              <article key={video.id} className="studio-video-tile">
                <button
                  type="button"
                  className="studio-tile-thumb-btn"
                  onClick={() => {
                    if (video.youtubeId || video.videoUrl) {
                      setPlayingVideo(video)
                    }
                  }}
                >
                  {video.thumbnailUrl ? (
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="studio-tile-thumb-img"
                    />
                  ) : (
                    <div className="studio-tile-thumb">
                      <span>YouTube / Video Preview</span>
                    </div>
                  )}
                  {(video.youtubeId || video.videoUrl) && (
                    <span className="studio-tile-play-badge" aria-hidden="true">
                      ▶
                    </span>
                  )}
                  {video.duration && (
                    <span className="studio-duration-badge">{video.duration}</span>
                  )}
                </button>
                <div className="studio-tile-body">
                  <span className="studio-tile-category">
                    {video.sourceType === 'youtube' ? 'YouTube · ' : ''}
                    {video.category}
                  </span>
                  <h3>{video.title}</h3>
                  <p>{video.description || video.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="why-choose-section">
        <div className="container">
          <h2 className="section-heading">Studio Services</h2>
          <div className="studio-services-grid">
            {STUDIO_SERVICES.map((service) => (
              <article key={service.title} className="highlight-card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {playingVideo && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setPlayingVideo(null)}
        >
          <div className="modal-card modal-dark" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-badge modal-badge-purple">{playingVideo.category}</span>
                <h3>{playingVideo.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close video player"
                onClick={() => setPlayingVideo(null)}
              >
                ×
              </button>
            </div>
            {playingVideo.youtubeId ? (
              <div className="youtube-embed-wrap">
                <iframe
                  title={playingVideo.title}
                  src={`https://www.youtube.com/embed/${playingVideo.youtubeId}?autoplay=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <video
                controls
                autoPlay
                poster={playingVideo.thumbnailUrl || undefined}
                className="portal-video-player"
                src={playingVideo.videoUrl}
              />
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default StudioPage
