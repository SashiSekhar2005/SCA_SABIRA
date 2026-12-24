import { useEffect, useState } from 'react'
import { api } from '../services/api'

function GalleryPage() {
  const [livePhotos, setLivePhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeItem, setActiveItem] = useState(null)

  const fetchPhotos = async (isActiveCheck = () => true) => {
    setLoading(true)
    setError('')
    try {
      const res = await api.listGallery()
      if (!isActiveCheck()) return
      const photos = Array.isArray(res?.photos) ? res.photos : []
      const ordered = [...photos].sort(
        (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
      )
      setLivePhotos(ordered)
    } catch (err) {
      if (!isActiveCheck()) return
      setError(err.message || 'Unable to load gallery photos right now.')
    } finally {
      if (isActiveCheck()) setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    fetchPhotos(() => active)
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="bg-[#f4f8ff] text-[#0B1F3A] font-['Inter','Noto_Sans_Odia',system-ui,sans-serif]">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#0B1F3A] via-[#114b8b] to-[#0B2247] py-12 text-white sm:py-16">
        <div className="mx-auto w-full max-w-[1220px] px-4 text-center sm:px-6 lg:px-8" lang="or">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-bold text-amber-300">
            📸 GALLERY · ଗ୍ୟାଲେରୀ
          </span>
          <h1 className="mt-3 text-2xl leading-tight font-extrabold sm:text-4xl lg:text-[42px]">
            Inside Our Labs, Events &amp;{' '}
            <span className="text-amber-400">Creative Studio</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-[1.75] text-blue-100 sm:text-base">
            ଆମ କମ୍ପ୍ୟୁଟର ଲ୍ୟାବ୍, ବାର୍ଷିକ ଉତ୍ସବ ଏବଂ ସ୍ମାର୍ଟ କ୍ରିଏଟିଭ୍ ଷ୍ଟୁଡିଓର କିଛି ସୁନ୍ଦର ମୁହୂର୍ତ୍ତ।
          </p>
        </div>
      </section>

      {/* Gallery Grid / Searching Loader */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="space-y-8">
              {/* Searching Indicator */}
              <div className="mx-auto flex max-w-sm flex-col items-center rounded-3xl border border-blue-100 bg-white px-6 py-7 text-center shadow-sm">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[#114b8b]">
                  <span
                    className="absolute inset-0 rounded-full border-2 border-[#114b8b]/20 border-t-[#114b8b] animate-spin"
                    aria-hidden="true"
                  />
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </div>
                <p className="mt-4 text-sm font-extrabold text-[#0B1F3A]">
                  Loading Gallery Photos...
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500" lang="or">
                  ସର୍ଭରରୁ ଫଟୋ ଅଣାଯାଉଛି, ଦୟାକରି ଅପେକ୍ଷା କରନ୍ତୁ...
                </p>
              </div>

              {/* Square Skeleton Tiles */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="aspect-square w-full animate-pulse rounded-2xl border border-blue-100 bg-blue-100/60"
                  />
                ))}
              </div>
            </div>
          ) : error ? (
            <div className="mx-auto max-w-md rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-sm">
              <p className="text-sm font-bold text-rose-700">{error}</p>
              <button
                type="button"
                onClick={() => fetchPhotos()}
                className="mt-4 rounded-xl bg-[#114b8b] px-5 py-2 text-xs font-bold text-white hover:bg-[#0B1F3A]"
              >
                Retry
              </button>
            </div>
          ) : livePhotos.length === 0 ? (
            <div className="mx-auto max-w-md rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-sm">
              <p className="text-sm font-bold text-[#0B1F3A]">No gallery photos uploaded yet.</p>
              <p className="mt-1 text-xs text-slate-500">
                Photos added from the Admin Panel will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
              {livePhotos.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="group relative aspect-square w-full overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/45 to-transparent p-3 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <strong className="block truncate text-xs font-extrabold text-white sm:text-sm">
                      {item.title}
                    </strong>
                    {item.caption && (
                      <span className="block truncate text-[11px] text-blue-100">
                        {item.caption}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 id="gallery-lightbox-title" className="text-base font-extrabold text-[#0B1F3A]">
                {activeItem.title}
              </h2>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200"
              >
                ✕ Close
              </button>
            </div>

            <img
              src={activeItem.imageUrl}
              alt={activeItem.title}
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />

            {activeItem.caption && (
              <p className="mt-3 text-sm text-slate-600">{activeItem.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default GalleryPage
