import { useEffect, useState } from 'react'
import heroStudioImg from '../assets/hero-studio.jpg'
import video1 from '../assets/video1.mp4'
import { STUDIO_FEATURE } from '../data/siteData'
import { useRouter } from '../routerContext'
import { api } from '../services/api'

const STUDIO_PACKAGES = [
  {
    icon: '🎬',
    tag: 'YOUTUBE & CREATORS',
    title: 'YouTube ଓ Music Video Production',
    odiaDesc:
      'YouTube ଚ୍ୟାନେଲ୍ (ଯଥା HRUDAYARA GEETA ଓ NAGEN NEWS ଭଳି) ପାଇଁ ପ୍ରଫେସନାଲ୍ ସୁଟିଂ, ଏଡିଟିଂ, ଥମ୍ବନେଲ୍ ଏବଂ ସାଉଣ୍ଡ ମିକ୍ସିଂ।',
    points: ['4K Multi-Cam Editing', 'Custom Odia / English Subtitles', 'Eye-Catching Thumbnail'],
  },
  {
    icon: '💍',
    tag: 'EVENTS & WEDDINGS',
    title: 'ଇଭେଣ୍ଟ ଓ ୱେଡିଂ ହାଇଲାଇଟ୍ ଫିଲ୍ମ',
    odiaDesc:
      'ବାହାଘର, ବ୍ରତଘର, ଜନ୍ମଦିନ ଏବଂ ସାଂସ୍କୃତିକ ଉତ୍ସବର ପ୍ରତ୍ୟେକ ସୁନ୍ଦର ମୁହୂର୍ତ୍ତକୁ ସିନେମାଟିକ୍ ଟିଜର୍ ଓ ହାଇଲାଇଟ୍ ଭିଡିଓରେ ସଜାଯାଏ।',
    points: ['Cinematic 4K Teaser', 'Licensed Background Score', 'Same-Week Highlight Reel'],
  },
  {
    icon: '📱',
    tag: 'REELS & BUSINESS ADS',
    title: '9:16 Reels ଓ ବିଜନେସ୍ ପ୍ରମୋସନ୍',
    odiaDesc:
      'ଆପଣଙ୍କ ଦୋକାନ, କୋଚିଂ ସେଣ୍ଟର୍ କିମ୍ବା ବ୍ରାଣ୍ଡ୍ ପାଇଁ ଆକର୍ଷଣୀୟ Instagram Reels, YouTube Shorts ଏବଂ WhatsApp ବିଜ୍ଞାପନ ଭିଡିଓ।',
    points: ['9:16 Vertical Formatting', 'Motion Titles & Logo Intro', 'Fast 24–48h Delivery'],
  },
  {
    icon: '🎨',
    tag: 'POST-PRODUCTION',
    title: 'Color Grading ଓ Audio Mastering',
    odiaDesc:
      'ସାଧାରଣ କ୍ୟାମେରା କିମ୍ବା ମୋବାଇଲ୍ ଫୁଟେଜ୍‌କୁ ସିନେମାଟିକ୍ କଲର୍ ଗ୍ରେଡିଂ ଏବଂ କ୍ରିଷ୍ଟାଲ୍ କ୍ଲିୟର୍ ଅଡିଓ ସହ ପ୍ରଫେସନାଲ୍ ଲୁକ୍ ଦିଆଯାଏ।',
    points: ['Cinematic LUTs & Color Match', 'Noise Removal & Voice Clarity', 'High-Bitrate Export'],
  },
]

function StudioPage() {
  const { navigate } = useRouter()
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
        // Fallback to static sampleVideos when backend is offline
      })
    return () => {
      active = false
    }
  }, [])

  const showcaseVideos = liveVideos.length > 0 ? liveVideos : STUDIO_FEATURE.sampleVideos

  return (
    <div className="bg-white text-[#0B1F3A] font-['Noto_Sans_Odia','Inter',system-ui,sans-serif]">
      {/* Studio Hero Banner (Deep Navy & Gold) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#0e2d5c] to-[#07152c] py-12 text-white lg:py-20">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-500/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1220px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <div lang="or">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1 text-xs font-bold text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" aria-hidden="true" />
              ସ୍ମାର୍ଟ କ୍ରିଏଟିଭ୍ ଷ୍ଟୁଡିଓ · SABIRA
            </span>

            <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-[44px]">
              ଆପଣଙ୍କ ସ୍ୱପ୍ନର ଭିଡିଓ,{' '}
              <span className="text-amber-400">ପ୍ରଫେସନାଲ୍ ଏଡିଟିଂ</span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.82] text-slate-200 sm:text-base">
              YouTube କଣ୍ଟେଣ୍ଟ, ମ୍ୟୁଜିକ୍ ଭିଡିଓ, ଇଭେଣ୍ଟ ଫିଲ୍ମ, 9:16 ରିଲ୍ସ ଏବଂ ବିଜ୍ଞାପନ ସୁଟିଂ ଓ ଏଡିଟିଂ —
              ଆମ ଇନ୍-ହାଉସ୍ ଷ୍ଟୁଡିଓ ଟିମ୍ ଦ୍ୱାରା ସିନେମାଟିକ୍ କ୍ୱାଲିଟିରେ ପ୍ରସ୍ତୁତ।
            </p>

            {/* Studio Quick Stats */}
            <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-lg">
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-3 text-center">
                <strong className="block text-xl font-extrabold text-amber-400">200+</strong>
                <span className="text-[11px] font-semibold text-slate-300">ଭିଡିଓ ଏଡିଟିଂ</span>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-3 text-center">
                <strong className="block text-xl font-extrabold text-amber-400">4K</strong>
                <span className="text-[11px] font-semibold text-slate-300">କ୍ୟାମେରା ଓ ଏଡିଟ୍</span>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-3 text-center">
                <strong className="block text-xl font-extrabold text-amber-400">24–48h</strong>
                <span className="text-[11px] font-semibold text-slate-300">ଦ୍ରୁତ ଡେଲିଭରି</span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-[#0B1F3A] shadow-md transition-colors hover:bg-amber-300"
              >
                📞 ପ୍ରୋଜେକ୍ଟ ବୁକ୍ କରନ୍ତୁ →
              </button>
              <button
                type="button"
                onClick={() => navigate('/admission')}
                className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                ଭିଡିଓ ଏଡିଟିଂ ଶିଖନ୍ତୁ
              </button>
            </div>
          </div>

          {/* Right: Studio Photo + 9:16 Showreel Preview */}
          <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_195px]">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl">
              <img
                src={heroStudioImg}
                alt="Smart Creative Studio Editing Setup"
                className="h-[220px] w-full rounded-2xl object-cover sm:h-[330px]"
              />
            </div>

            <div className="mx-auto w-full max-w-[230px] overflow-hidden rounded-3xl border-2 border-amber-400/50 bg-[#061124] p-2 shadow-2xl sm:max-w-none">
              <video
                src={video1}
                controls
                playsInline
                preload="metadata"
                className="aspect-[9/16] w-full rounded-2xl bg-black object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Studio Services Section (White & Blue) */}
      <section className="bg-[#f4f8ff] py-14 lg:py-20" lang="or">
        <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1 text-xs font-bold text-[#114b8b]">
              STUDIO SERVICES · ଆମର ସେବାସମୂହ
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0B1F3A] sm:text-4xl">
              ଆମେ କ’ଣ କ’ଣ <span className="text-[#114b8b]">ଭିଡିଓ ସେବା</span> ଦେଉଛୁ?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              YouTube ଚ୍ୟାନେଲ୍‌ରୁ ଆରମ୍ଭ କରି ପାରିବାରିକ ଉତ୍ସବ ଓ ବ୍ୟବସାୟିକ ବିଜ୍ଞାପନ — ପ୍ରତ୍ୟେକ କାମ ପାଇଁ ସ୍ୱତନ୍ତ୍ର ପ୍ୟାକେଜ୍।
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {STUDIO_PACKAGES.map((pkg) => (
              <article
                key={pkg.title}
                className="flex flex-col justify-between rounded-3xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                      {pkg.icon}
                    </span>
                    <span className="rounded-full bg-[#eff6ff] px-3 py-1 text-[10.5px] font-extrabold tracking-wider text-[#114b8b] uppercase">
                      {pkg.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-[#0B1F3A]">{pkg.title}</h3>
                  <p className="mt-2 text-sm leading-[1.78] text-slate-600">{pkg.odiaDesc}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                    {pkg.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-xs font-bold text-[#0B1F3A]">
                        <span className="text-emerald-600">✓</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="mt-6 w-full rounded-xl bg-[#0B1F3A] py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#114b8b]"
                >
                  ଏହି ସେବା ପାଇଁ ଯୋଗାଯୋଗ କରନ୍ତୁ →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Video & Editing Showcases */}
      <section className="bg-white py-14 lg:py-20" lang="or">
        <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-extrabold tracking-wider text-[#114b8b] uppercase">
                SHOWCASE · ପ୍ରୋଜେକ୍ଟ ନମୁନା
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">
                ସାମ୍ପ୍ରତିକ ଭିଡିଓ ଓ ଏଡିଟିଂ ନମୁନା
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="self-start rounded-full border border-[#114b8b] px-4 py-2 text-xs font-bold text-[#114b8b] transition-colors hover:bg-[#114b8b] hover:text-white"
            >
              ଆପଣଙ୍କ ପ୍ରୋଜେକ୍ଟ ଆରମ୍ଭ କରନ୍ତୁ →
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {showcaseVideos.map((video) => (
              <article
                key={video.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (video.youtubeId || video.videoUrl) {
                      setPlayingVideo(video)
                    }
                  }}
                  className="relative block w-full overflow-hidden bg-[#0B1F3A] text-left"
                >
                  {video.thumbnailUrl ? (
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src={heroStudioImg}
                      alt={video.title}
                      className="h-44 w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                  {(video.youtubeId || video.videoUrl) && (
                    <span
                      className="absolute inset-0 flex items-center justify-center bg-black/25 text-3xl text-white"
                      aria-hidden="true"
                    >
                      ▶
                    </span>
                  )}
                  {video.duration && (
                    <span className="absolute right-2.5 bottom-2.5 rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-bold text-white">
                      {video.duration}
                    </span>
                  )}
                </button>

                <div className="p-4">
                  <span className="text-[10.5px] font-extrabold tracking-wider text-[#114b8b] uppercase">
                    {video.sourceType === 'youtube' ? 'YouTube · ' : ''}
                    {video.category}
                  </span>
                  <h3 className="mt-1 text-sm font-extrabold text-[#0B1F3A]">{video.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {video.description || video.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video Player Modal */}
      {playingVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-video-modal-title"
          onClick={() => setPlayingVideo(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 id="studio-video-modal-title" className="text-base font-extrabold text-[#0B1F3A]">
                {playingVideo.title}
              </h3>
              <button
                type="button"
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200"
                onClick={() => setPlayingVideo(null)}
              >
                ✕ Close
              </button>
            </div>
            <div className="overflow-hidden rounded-xl bg-black">
              {playingVideo.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${playingVideo.youtubeId}?autoplay=1`}
                  title={playingVideo.title}
                  className="aspect-video w-full"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={playingVideo.videoUrl}
                  controls
                  autoPlay
                  className="aspect-video w-full"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StudioPage
