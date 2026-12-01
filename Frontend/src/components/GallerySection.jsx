import { useEffect, useState } from 'react'
import { GALLERY_ITEMS } from '../data/siteData'
import { useRouter } from '../routerContext'
import { api } from '../services/api'

function GallerySection() {
  const { navigate } = useRouter()
  const [livePhotos, setLivePhotos] = useState([])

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

  const previewItems =
    livePhotos.length > 0 ? livePhotos.slice(0, 8) : GALLERY_ITEMS.slice(0, 4)

  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <h2 className="section-heading">Gallery preview</h2>

        <div className="gallery-grid">
          {previewItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="gallery-tile gallery-tile-photo"
              style={item.bg ? { backgroundColor: item.bg } : undefined}
              onClick={() => navigate('/gallery')}
            >
              {item.imageUrl ? (
                <>
                  <img src={item.imageUrl} alt={item.title} className="gallery-tile-img" />
                  <span className="gallery-tile-overlay">{item.title}</span>
                </>
              ) : (
                <span>{item.label}</span>
              )}
            </button>
          ))}
        </div>

        <div className="gallery-cta-wrap">
          <button
            type="button"
            className="btn-primary-blue"
            onClick={() => navigate('/gallery')}
          >
            Open full gallery
          </button>
        </div>
      </div>
    </section>
  )
}

export default GallerySection
