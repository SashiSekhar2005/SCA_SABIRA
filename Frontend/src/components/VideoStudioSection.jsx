import { useRef, useState } from 'react'
import video1 from '../assets/video1.mp4'
import { useRouter } from '../routerContext'

const STUDIO_SERVICES = [
  {
    id: 'youtube-reels',
    icon: '🎬',
    title: 'YouTube & Reels Editing',
    desc: 'ଆକର୍ଷଣୀୟ କଟ୍, ଟ୍ରାଞ୍ଜିସନ୍, Odia/English ସବ୍-ଟାଇଟଲ୍ ଓ ଥମ୍ବନେଲ୍ ସହ 4K ଏଡିଟିଂ।',
    turnaround: '୨୪–୪୮ ଘଣ୍ଟା ଡେଲିଭରି',
    deliverables: [
      '9:16 Reels ଓ YouTube Shorts',
      '16:9 Full YouTube Video',
      'Custom Thumbnail ଡିଜାଇନ୍',
      'Odia & English Captions',
    ],
  },
  {
    id: 'events-wedding',
    icon: '💍',
    title: 'Event & Wedding Highlights',
    desc: 'ଉତ୍ସବ, ବାହାଘର ଓ ସାଂସ୍କୃତିକ କାର୍ଯ୍ୟକ୍ରମର ସିନେମାଟିକ୍ ହାଇଲାଇଟ୍ ଭିଡିଓ।',
    turnaround: '୩–୫ ଦିନ ଡେଲିଭରି',
    deliverables: [
      'Cinematic 4K ଟିଜର୍',
      'Full HD Event Highlight',
      'Music & Audio ସିଙ୍କିଂ',
      'Family Invitation ରିଲ୍ସ',
    ],
  },
  {
    id: 'business-promo',
    icon: '📢',
    title: 'Business Promo & Ads',
    desc: 'ଦୋକାନ, ସ୍କୁଲ୍ ଓ ବ୍ୟବସାୟ ପାଇଁ ପ୍ରଫେସନାଲ୍ ବିଜ୍ଞାପନ ଭିଡିଓ।',
    turnaround: '୪୮ ଘଣ୍ଟା ଡେଲିଭରି',
    deliverables: [
      'WhatsApp Status Ad ଭିଡିଓ',
      'Instagram Promo ରିଲ୍',
      'Voiceover & Logo ଇଣ୍ଟ୍ରୋ',
      'Offer Motion ଗ୍ରାଫିକ୍ସ',
    ],
  },
  {
    id: 'color-audio',
    icon: '🎨',
    title: 'Color Grading & Audio',
    desc: 'କ୍ରିଷ୍ଟାଲ୍ କ୍ଲିୟର୍ ସାଉଣ୍ଡ ମିକ୍ସିଂ ଏବଂ ପ୍ରୋ କଲର୍ ଗ୍ରେଡିଂ।',
    turnaround: '୨୪ ଘଣ୍ଟା ଡେଲିଭରି',
    deliverables: [
      'Background Noise ରିମୁଭାଲ୍',
      'Cinematic LUTs କଲର୍ ଗ୍ରେଡ୍',
      'BGM & Voice ବାଲାନ୍ସିଂ',
      '4K Ultra-HD Export',
    ],
  },
]

const SERVICE_STEPS = [
  {
    step: '01',
    title: 'ଆଲୋଚନା ଓ ପ୍ଲାନିଂ',
    detail: 'ଆପଣଙ୍କ ଭିଡିଓ ଆବଶ୍ୟକତା, ଥିମ୍ ଏବଂ ବଜେଟ୍ ଅନୁଯାୟୀ ପ୍ଲାନ୍ ପ୍ରସ୍ତୁତ ହୁଏ।',
    output: 'Script & Concept Ready',
  },
  {
    step: '02',
    title: 'ସୁଟିଂ / ଫୁଟେଜ୍ ସଂଗ୍ରହ',
    detail: 'ଆମ ଷ୍ଟୁଡିଓରେ ସୁଟିଂ କିମ୍ବା ଆପଣଙ୍କ କ୍ୟାମେରା/ମୋବାଇଲ୍ ଫୁଟେଜ୍ ଗ୍ରହଣ କରାଯାଏ।',
    output: 'Raw Footage Verified',
  },
  {
    step: '03',
    title: 'ପ୍ରୋ ଏଡିଟିଂ ଓ ଗ୍ରାଫିକ୍ସ',
    detail: 'ପ୍ରଫେସନାଲ୍ ଏଡିଟିଂ, ମୋସନ୍ ଟାଇଟଲ୍, ମ୍ୟୁଜିକ୍ ଓ କଲର୍ ଗ୍ରେଡିଂ କରାଯାଏ।',
    output: 'Preview Draft Shared',
  },
  {
    step: '04',
    title: 'ସମୟାନୁବର୍ତ୍ତୀ ଡେଲିଭରି',
    detail: 'ଆପଣଙ୍କ ମତାମତ ଅନୁଯାୟୀ ଫାଇନାଲ୍ HD/4K ଭିଡିଓ ଠିକ୍ ସମୟରେ ଦିଆଯାଏ।',
    output: 'Final 4K / Reel Delivered',
  },
]

function VideoStudioSection({ onOpenEnquiry }) {
  const { navigate } = useRouter()
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0)
  const [activeStepIdx, setActiveStepIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const videoRef = useRef(null)

  const activeService = STUDIO_SERVICES[selectedServiceIdx]

  const togglePlay = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      el.play()
      setIsPlaying(true)
    } else {
      el.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const el = videoRef.current
    if (!el) return
    el.muted = !el.muted
    setIsMuted(el.muted)
  }

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#0e2d5c] to-[#07152c] py-16 text-white lg:py-22 font-['Noto_Sans_Odia','Inter',system-ui,sans-serif]"
      aria-label="Smart Creative Studio Video Services"
    >
      {/* Subtle Ambient Glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="mx-auto max-w-4xl text-center" lang="or">
         
          <h2 className="mt-3 text-[22px] leading-tight font-extrabold tracking-tight text-white sm:text-[32px] lg:text-[36px] sm:whitespace-nowrap">
            Smart Creative Studio —{' '}
            <span className="text-amber-400">ଭିଡିଓ ସେବା ଓ ନମୁନା</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-[15px] leading-[1.75] text-slate-300 sm:text-base">
            ଆମର ଇନ୍-ହାଉସ୍ କ୍ରିଏଟିଭ୍ ଷ୍ଟୁଡିଓରେ YouTube ଭିଡିଓ, ଇଭେଣ୍ଟ ହାଇଲାଇଟ୍ ଏବଂ ବିଜ୍ଞାପନ ଭିଡିଓ
            ପ୍ରଫେସନାଲ୍ ଭାବରେ ସୁଟିଂ ଓ ଏଡିଟିଂ କରାଯାଏ।
          </p>
        </div>

        {/* Main Interactive Split: Left Interactive Services + Right 9:16 Reel Frame */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Left: Interactive Service Selector + Live Deliverables Box */}
          <div lang="or">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-extrabold tracking-widest text-amber-300 uppercase">
                SELECT A SERVICE · ସେବା ବାଛନ୍ତୁ
              </p>
              <span className="text-xs font-semibold text-slate-300">
                କ୍ଲିକ୍ କରି ବିବରଣୀ ଦେଖନ୍ତୁ
              </span>
            </div>

            {/* 2x2 Interactive Service Cards */}
            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {STUDIO_SERVICES.map((item, idx) => {
                const isSelected = selectedServiceIdx === idx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedServiceIdx(idx)}
                    className={`group rounded-2xl border p-4 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-amber-400 bg-gradient-to-br from-amber-400/20 to-white/10 shadow-[0_12px_30px_-10px_rgba(251,191,36,0.35)] -translate-y-0.5'
                        : 'border-white/15 bg-white/[0.05] hover:border-white/30 hover:bg-white/[0.09]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg transition-colors ${
                            isSelected ? 'bg-amber-400 text-[#0B1F3A]' : 'bg-amber-400/15'
                          }`}
                        >
                          {item.icon}
                        </span>
                        <h3 className={`text-sm font-extrabold ${isSelected ? 'text-amber-300' : 'text-white'}`}>
                          {item.title}
                        </h3>
                      </div>
                      <span
                        className={`h-2 w-2 rounded-full transition-opacity ${
                          isSelected ? 'bg-amber-400 opacity-100' : 'opacity-0'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-xs leading-[1.68] text-slate-300 sm:text-[13px]">
                      {item.desc}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Live Selected Service Details Panel */}
            <div className="mt-5 rounded-2xl border border-amber-400/30 bg-[#07152c]/80 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-base">{activeService.icon}</span>
                  <h4 className="text-sm font-extrabold text-amber-300 sm:text-base">
                    {activeService.title} — କ’ଣ କ’ଣ ମିଳିବ?
                  </h4>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-0.5 text-[11px] font-bold text-emerald-300">
                  ⏱ {activeService.turnaround}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {activeService.deliverables.map((feat) => (
                  <span
                    key={feat}
                    className="rounded-lg border border-white/15 bg-white/[0.07] px-3 py-1.5 text-xs font-semibold text-slate-100"
                  >
                    ✓ {feat}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-[#0B1F3A] shadow-md transition-all hover:bg-amber-300 hover:shadow-lg"
              >
                {activeService.title} ବୁକ୍ କରନ୍ତୁ →
              </button>
              <button
                type="button"
                onClick={() => navigate('/studio')}
                className="rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                ଷ୍ଟୁଡିଓ ବିବରଣୀ ଦେଖନ୍ତୁ
              </button>
            </div>
          </div>

          {/* Right: Interactive 9:16 Reel Phone Frame */}
          <div className="relative flex justify-center">
            {/* Floating Studio Stat Pills on Desktop */}
            <div
              className="pointer-events-none absolute top-8 -left-2 z-20 hidden rounded-xl border border-white/15 bg-[#07152c]/90 px-3 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-md xl:block"
              lang="or"
            >
              <span className="text-amber-400">★ 200+</span> ଭିଡିଓ ଏଡିଟିଂ
            </div>
            <div
              className="pointer-events-none absolute right-0 bottom-14 z-20 hidden rounded-xl border border-emerald-400/30 bg-[#07152c]/90 px-3 py-2 text-xs font-bold text-emerald-300 shadow-xl backdrop-blur-md xl:block"
              lang="or"
            >
            </div>

            <div className="w-full max-w-[300px] overflow-hidden rounded-[30px] border-2 border-amber-400/50 bg-[#061124] p-3 shadow-[0_25px_65px_-15px_rgba(0,0,0,0.7)] transition-transform duration-300 hover:scale-[1.01] sm:max-w-[320px] sm:p-3.5">
              {/* Frame Top Bar with Interactive Quick Controls */}
              <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                 
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-300 transition-colors hover:bg-amber-400 hover:text-[#0B1F3A]"
                  >
                    {isPlaying ? '⏸ Pause' : '▶ Play'}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-bold text-white transition-colors hover:bg-white/20"
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  >
                    {isMuted ? '🔇' : '🔊'}
                  </button>
                </div>
              </div>

              {/* 9:16 Video Player */}
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black">
                <video
                  ref={videoRef}
                  src={video1}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="aspect-[9/16] w-full bg-black object-contain"
                >
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Frame Footer Caption */}
              <div className="mt-2.5 flex items-center justify-between gap-2 px-1 text-[11px] text-slate-300" lang="or">
                <span className="truncate font-semibold">{activeService.icon} {activeService.title}</span>
                <span className="shrink-0 text-[10px] font-bold text-amber-300">Smart Studio</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 4-Step Workflow: How Service Is Delivered */}
        <div className="mt-12 rounded-3xl border border-white/12 bg-white/[0.05] p-5 backdrop-blur-xs sm:p-7" lang="or">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-extrabold tracking-wider text-amber-300 uppercase">
              HOW WE DELIVER · ଆମେ କିପରି ସେବା ପ୍ରଦାନ କରୁ
            </p>
            <span className="text-xs font-medium text-slate-300">
              ପଦକ୍ଷେପ ଉପରେ କ୍ଲିକ୍ କରନ୍ତୁ (Step {SERVICE_STEPS[activeStepIdx].step} / 04)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_STEPS.map((item, idx) => {
              const isActive = activeStepIdx === idx
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                    isActive
                      ? 'border-amber-400 bg-[#07152c] shadow-lg -translate-y-1'
                      : 'border-white/10 bg-[#07152c]/55 hover:border-white/25 hover:bg-[#07152c]/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold ${
                        isActive ? 'bg-amber-400 text-[#0B1F3A]' : 'bg-white/15 text-white'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="text-[10px] font-bold text-amber-300">{item.output}</span>
                  </div>
                  <h4 className={`mt-2.5 text-sm font-extrabold ${isActive ? 'text-amber-300' : 'text-white'}`}>
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-[1.68] text-slate-300">{item.detail}</p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default VideoStudioSection
