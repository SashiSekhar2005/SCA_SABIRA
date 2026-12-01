import { useEffect, useState } from 'react'
import { GALLERY_ITEMS } from '../data/siteData'
import { api } from '../services/api'

const GALLERY_FILTERS = ['All', 'Computer Lab', 'Creative Studio', 'Events']

function GalleryPage() {
  const [livePhotos, setLivePhotos] = useState([])
  const [filter, setFilter] = useState('All')
  const [activeItem, setActiveItem] = useState(null)

  useEffect(() => {
    let active = true
    api
      .listGallery()
      .then((res) => {
        if (active && Array.isArray(res.photos) && res.photos.length > 0) {
          setLivePhotos(res.photos)
        }
      })
      .catch(() => {
        // Fallback to sample GALLERY_ITEMS when backend is offline
      })
    return () => {
      active = false
    }
  }, [])

  const allItems = livePhotos.length > 0 ? livePhotos : GALLERY_ITEMS

  const filteredItems =
    filter === 'All'
      ? allItems
      : allItems.filter((item) => item.category === filter)

  return (
    <div className="page-wrapper">
      <section className="page-banner page-banner-academy">
        <div className="container">
          <span className="page-eyebrow">Gallery</span>
          <h1>Inside Our Labs, Events &amp; Creative Studio</h1>
          <p>
            A look at our computer lab sessions, annual events, wedding films, and shoot days.
          </p>
        </div>
      </section>

      <section className="gallery-page-section">
        <div className="container">
          <div className="category-tabs" role="tablist" aria-label="Gallery categories">
            {GALLERY_FILTERS.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={filter === category}
                className={`category-tab ${filter === category ? 'is-active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-full-grid">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="gallery-full-tile gallery-tile-photo"
                style={item.bg ? { backgroundColor: item.bg } : undefined}
                onClick={() => setActiveItem(item)}
              >
                {item.imageUrl ? (
                  <>
                    <img src={item.imageUrl} alt={item.title} className="gallery-tile-img" />
                    <div className="gallery-tile-overlay-bar">
                      <span className="gallery-tile-cat">{item.category}</span>
                      <strong>{item.title}</strong>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="gallery-tile-cat">{item.category}</span>
                    <strong>{item.label}</strong>
                  </>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveItem(null)}
        >
          <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-badge">{activeItem.category}</span>
                <h3>{activeItem.title || activeItem.label}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close photo preview"
                onClick={() => setActiveItem(null)}
              >
                ×
              </button>
            </div>
            {activeItem.imageUrl ? (
              <div>
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  className="gallery-lightbox-img"
                />
                {activeItem.caption && (
                  <p className="modal-description" style={{ marginTop: '12px', marginBottom: 0 }}>
                    {activeItem.caption}
                  </p>
                )}
              </div>
            ) : (
              <div
                className="gallery-modal-item"
                style={{ backgroundColor: activeItem.bg, height: '240px' }}
              >
                <span>Photo placeholder for {activeItem.label}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default GalleryPage
