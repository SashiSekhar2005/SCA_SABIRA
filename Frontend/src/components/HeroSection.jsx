import { useEffect, useState } from 'react'
import hero1Img from '../assets/hero1.png'
import hero2Img from '../assets/hero2.png'
import hero3Img from '../assets/hero3.png'
import hero4Img from '../assets/hero4.png'
import hero5Img from '../assets/hero5.png'
import { useRouter } from '../routerContext'

const HERO_SLIDES = [
  {
    src: hero1Img,
    alt: 'Smart Computer Academy Students',
    phrase: 'Digital Future.',
    phraseColor: 'text-blue-600',
    odiaQuote: 'କମ୍ପ୍ୟୁଟର ଶିଖନ୍ତୁ, ଭବିଷ୍ୟତ ଗଢ଼ନ୍ତୁ! · ଆଜି ହିଁ ନାମ ଲେଖାନ୍ତୁ',
  },
  {
    src: hero2Img,
    alt: 'Smart Computer Academy Practical Lab',
    phrase: 'Practical Mastery.',
    phraseColor: 'text-emerald-600',
    odiaQuote: 'ଆପଣଙ୍କ ସ୍ୱପ୍ନ, ଆପଣଙ୍କ ସଫଳତା! · ନୂଆ କିଛି ଶିଖନ୍ତୁ',
  },
  {
    src: hero3Img,
    alt: 'Smart Computer Academy & Creative Studio',
    phrase: 'Creative Studio.',
    phraseColor: 'text-purple-600',
    odiaQuote: 'ପ୍ରାକ୍ଟିକାଲ୍ ଶିକ୍ଷା ମାଧ୍ୟମରେ ନିଜ ଦକ୍ଷତା ବଢ଼ାନ୍ତୁ।',
  },
  {
    src: hero4Img,
    alt: 'Smart Computer Academy Training',
    phrase: 'Career Confidence.',
    phraseColor: 'text-amber-600',
    odiaQuote: 'ଡିଜିଟାଲ୍ ଜ୍ଞାନ ହିଁ ସଫଳତାର ଚାବି! · ଉଜ୍ଜ୍ୱଳ ଭବିଷ୍ୟତ',
  },
  {
    src: hero5Img,
    alt: 'Smart Computer Academy Batch',
    phrase: 'OS-CIT Success.',
    phraseColor: 'text-rose-600',
    odiaQuote: 'ବର୍ତ୍ତମାନ OS-CIT ର ୩ଟି କୋର୍ସ ଉପଲବ୍ଧ ଅଛି, ଆଜି ହିଁ ଆଡମିଶନ ନିଅନ୍ତୁ।',
  },
]

function HeroSection() {
  const { navigate } = useRouter()
  const [slideIndex, setSlideIndex] = useState(0)
  const [counts, setCounts] = useState({ students: 0, courses: 0, videos: 0 })

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5000)

    const durationMs = 1400
    const startTime = performance.now()
    let rafId = 0

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / durationMs)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCounts({
        students: Math.round(500 * eased),
        courses: Math.round(12 * eased),
        videos: Math.round(200 * eased),
      })
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      clearInterval(slideTimer)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white py-6 font-['Inter','Noto_Sans_Odia',system-ui,sans-serif] text-slate-900 sm:py-10 lg:py-12">
      {/* Animated Moving Boxes & Circles Background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <span className="absolute -top-12 -left-12 h-56 w-56 rounded-full border-2 border-dashed border-blue-400/30 animate-[heroDriftA_12s_ease-in-out_infinite]" />
        <span className="absolute top-12 right-[6%] h-44 w-44 rounded-full border-2 border-dashed border-purple-400/30 animate-[heroDriftB_14s_ease-in-out_infinite]" />
        <span className="absolute bottom-14 left-[44%] h-20 w-20 rounded-full bg-emerald-400/15 animate-[heroDriftC_9s_ease-in-out_infinite]" />
        <span className="absolute top-24 left-[38%] h-10 w-10 rounded-full bg-blue-500/20 animate-[heroDriftA_8s_ease-in-out_infinite]" />
        <span className="absolute right-[18%] bottom-16 h-14 w-14 rounded-full bg-amber-400/20 animate-[heroDriftB_10s_ease-in-out_infinite]" />
        <span className="absolute top-16 left-[12%] h-10 w-10 rounded-lg border-2 border-blue-400/35 bg-blue-50/40 animate-[heroDriftA_10s_ease-in-out_infinite]" />
        <span className="absolute bottom-20 left-[8%] h-12 w-12 rounded-xl border-2 border-indigo-400/30 bg-indigo-50/40 animate-[heroDriftB_11s_ease-in-out_infinite]" />
        <span className="absolute right-[4%] bottom-28 h-9 w-9 rounded-lg border-2 border-amber-400/40 bg-amber-50/40 animate-[heroDriftA_11s_ease-in-out_infinite]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          {/* Left Column */}
          <div className="flex flex-col items-start gap-6">
            

            <h1 className="text-[36px] leading-[1.16] font-extrabold tracking-tight text-[#0B1F3A] sm:text-[44px] lg:text-[48px]">
              Learn Computer Skills
              <br />
              &amp; Build Your
              <span className="mt-2 grid">
                {HERO_SLIDES.map((slide, idx) => (
                  <span
                    key={slide.phrase}
                    className={`col-start-1 row-start-1 transition-opacity duration-500 ease-in-out ${slide.phraseColor} ${
                      slideIndex === idx ? 'opacity-100' : 'pointer-events-none opacity-0'
                    }`}
                  >
                    {slide.phrase}
                  </span>
                ))}
              </span>
            </h1>

            <p className="max-w-[520px] text-[16px] leading-[1.75] text-slate-600">
              Enroll in <strong className="font-semibold text-slate-900">OS-CIT, OS-CIT A, OS-CIT A+ &amp; Diploma</strong> courses —
              plus our in-house <strong className="font-semibold text-slate-900">Creative Studio</strong> for YouTube &amp; video editing.
              Learn with daily practical lab hours at Sabira.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                className="rounded-xl bg-[#114b8b] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0B1F3A]"
                onClick={() => navigate('/admission')}
              >
                Apply for Admission
              </button>
              <button
                type="button"
                className="rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-slate-900 shadow-xs transition-colors hover:bg-slate-50"
                onClick={() => navigate('/courses')}
              >
                View All Courses
              </button>
            </div>

            <div className="mt-2 grid w-full max-w-[460px] grid-cols-3 gap-4">
              <div className="rounded-xl border border-slate-200 bg-white/95 px-4 py-4 text-center shadow-xs">
                <strong className="block text-2xl font-extrabold tabular-nums text-[#114b8b]">{counts.students}+</strong>
                <span className="mt-1 block text-xs font-medium text-slate-500">Students</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white/95 px-4 py-4 text-center shadow-xs">
                <strong className="block text-2xl font-extrabold tabular-nums text-[#114b8b]">{counts.courses}+</strong>
                <span className="mt-1 block text-xs font-medium text-slate-500">Courses</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white/95 px-4 py-4 text-center shadow-xs">
                <strong className="block text-2xl font-extrabold tabular-nums text-[#114b8b]">{counts.videos}+</strong>
                <span className="mt-1 block text-xs font-medium text-slate-500">Videos Edited</span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col">
            {/* Synced Single-Line Odia Quote Banner (5s Fade) */}
            <div className="relative z-20 grid rounded-xl border-[1.5px] border-slate-800 bg-[#b7f242] px-4 py-2.5 text-center shadow-md font-['Noto_Sans_Odia','Inter',sans-serif]">
              {HERO_SLIDES.map((slide, idx) => (
                <p
                  key={slide.odiaQuote}
                  lang="or"
                  className={`col-start-1 row-start-1 flex items-center justify-center text-[13.5px] font-bold text-[#0B1F3A] sm:whitespace-nowrap sm:text-[14px] transition-opacity duration-500 ease-in-out ${
                    slideIndex === idx ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                >
                  {slide.odiaQuote}
                </p>
              ))}
            </div>

            {/* Large Photo Showcase (Plain White, Minimum Mobile Gap, 5s Synced Fade) */}
            <div className="relative -mt-6 flex h-[240px] items-end justify-center overflow-hidden sm:-mt-4 sm:h-[360px] lg:h-[440px]">
              {HERO_SLIDES.map((slide, idx) => (
                <img
                  key={slide.alt}
                  src={slide.src}
                  alt={slide.alt}
                  className={`pointer-events-none absolute bottom-0 left-1/2 z-10 h-full w-full max-w-[540px] -translate-x-1/2 origin-bottom scale-[1.12] object-contain object-bottom drop-shadow-[0_12px_24px_rgba(15,23,42,0.12)] transition-opacity duration-500 ease-in-out ${
                    slideIndex === idx ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
