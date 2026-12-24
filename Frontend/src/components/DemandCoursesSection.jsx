import { useEffect, useRef, useState } from 'react'
import { useRouter } from '../routerContext'

const DEMAND_COURSES = [
  {
    index: '01',
    num: 'Course 01',
    id: 'oscit',
    title: 'OS-CIT',
    durationShort: '୩ ମାସ (3 Months)',
    subtitle: 'Odisha State-Certificate in Information Technology',
    badge: '୩ ମାସ · Basic Level · ₹4,000',
    cards: [
      {
        label: 'କୋର୍ସ ବିଷୟରେ',
        text: 'କମ୍ପ୍ୟୁଟରର ମୌଳିକ ଜ୍ଞାନ, MS Word, Excel, PowerPoint, ଇଣ୍ଟରନେଟ୍ ବ୍ରାଉଜିଂ, ଇମେଲ୍ ଏବଂ ଦୈନନ୍ଦିନ ଅଫିସ୍ କାର୍ଯ୍ୟ ପାଇଁ ଆବଶ୍ୟକ ସମସ୍ତ ପ୍ରାକ୍ଟିକାଲ୍ ଡିଜିଟାଲ୍ ଦକ୍ଷତା ଶିଖନ୍ତୁ।',
      },
      {
        label: 'କାହିଁକି ବାଛିବେ?',
        text: 'ନୂଆ ଶିଖୁଥିବା ଛାତ୍ରଛାତ୍ରୀ ଏବଂ ସରକାରୀ ଚାକିରି (OSSSC, OSSC, RI, Amin, Police) ଆଶାୟୀଙ୍କ ପାଇଁ ଏହା ସର୍ବୋତ୍ତମ। ଓଡ଼ିଶା ସରକାରଙ୍କ ଦ୍ୱାରା ମାନ୍ୟତାପ୍ରାପ୍ତ ସାର୍ଟିଫିକେଟ୍ ମିଳେ।',
      },
      {
        label: 'ମୁଖ୍ୟ ବିଷୟବସ୍ତୁ',
        text: 'MS Office (Word, Excel, PowerPoint), ଇଣ୍ଟରନେଟ୍ ଓ ଅନଲାଇନ୍ ଫର୍ମ ଆବେଦନ, ଇମେଲ୍ ଓ ଡିଜିଟାଲ୍ ସୁରକ୍ଷା, ଏବଂ ଦୈନିକ ୧ ଘଣ୍ଟା ପ୍ରାକ୍ଟିକାଲ୍ କମ୍ପ୍ୟୁଟର ଲ୍ୟାବ୍।',
      },
      {
        label: 'ପ୍ରମାଣପତ୍ର ଓ ସୁବିଧା',
        text: 'OKCL ଓ OSOU ମାନ୍ୟତାପ୍ରାପ୍ତ ସାର୍ଟିଫିକେଟ୍। ସରଳ ଓଡ଼ିଆ ଓ ଇଂରାଜୀ ମାଧ୍ୟମରେ ନୋଟ୍ସ ସହ ଅନୁଭବୀ ଶିକ୍ଷକଙ୍କ ଦ୍ୱାରା ବ୍ୟକ୍ତିଗତ ମାର୍ଗଦର୍ଶନ।',
      },
    ],
  },
  {
    index: '02',
    num: 'Course 02',
    id: 'oscit-a',
    title: "OS-CIT 'A'",
    durationShort: '୬ ମାସ (6 Months)',
    subtitle: 'Certificate Course of Odisha State-Certificate in IT',
    badge: '୬ ମାସ · Intermediate Level · ₹9,000',
    cards: [
      {
        label: 'କୋର୍ସ ବିଷୟରେ',
        text: 'ମୌଳିକ କମ୍ପ୍ୟୁଟର ଶିକ୍ଷା ପରେ ପରବର୍ତ୍ତୀ ସ୍ତରର ଦକ୍ଷତା ହାସଲ କରନ୍ତୁ। ଅଫିସ୍ ଅଟୋମେସନ୍, ଆଡଭାନ୍ସଡ୍ Excel ଫର୍ମୁଲା, ଡାଟା ଏଣ୍ଟ୍ରି ଏବଂ ଡିଜିଟାଲ୍ ଡକ୍ୟୁମେଣ୍ଟେସନ୍ ଶିଖାଯାଏ।',
      },
      {
        label: 'କାହିଁକି ବାଛିବେ?',
        text: 'ଯଦି ଆପଣ ଅଫିସ୍, ବ୍ୟାଙ୍କ, ସ୍କୁଲ୍ କିମ୍ବା ପ୍ରାଇଭେଟ୍ କମ୍ପାନୀରେ ଡାଟା ଏଣ୍ଟ୍ରି ଅପରେଟର୍ ଓ ଅଫିସ୍ ଆସିଷ୍ଟାଣ୍ଟ ଭାବେ କାମ କରିବାକୁ ଚାହୁଁଛନ୍ତି, ତେବେ ଏହି ୬ ମାସିଆ କୋର୍ସ ସର୍ବୋତ୍ତମ।',
      },
      {
        label: 'ମୁଖ୍ୟ ବିଷୟବସ୍ତୁ',
        text: 'ଆଡଭାନ୍ସଡ୍ MS Excel ଓ ରିପୋର୍ଟ ଫର୍ମାଟିଂ, ଇଂରାଜୀ ଓ ଓଡ଼ିଆ ସ୍ପିଡ୍ ଟାଇପିଂ, ଅଫିସ୍ ପ୍ରୋଜେକ୍ଟ ଏବଂ ପ୍ରାକ୍ଟିକାଲ୍ ଡାଟା ମ୍ୟାନେଜମେଣ୍ଟ।',
      },
      {
        label: 'ପ୍ରମାଣପତ୍ର ଓ ସୁବିଧା',
        text: '୬ ମାସର ପ୍ରଫେସନାଲ୍ ସାର୍ଟିଫିକେଟ୍, ଦୈନିକ ପ୍ରାକ୍ଟିକାଲ୍ ଟେଷ୍ଟ ଏବଂ ନିଯୁକ୍ତି ପାଇଁ ସାକ୍ଷାତକାର ପ୍ରସ୍ତୁତି ସହାୟତା।',
      },
    ],
  },
  {
    index: '03',
    num: 'Course 03',
    id: 'oscit-a-plus',
    title: "OS-CIT 'A+'",
    durationShort: '୧୨ ମାସ (12 Months)',
    subtitle: 'Diploma Course of Odisha State-Certificate in IT',
    badge: '୧୨ ମାସ · Advanced Diploma · ₹19,000',
    cards: [
      {
        label: 'କୋର୍ସ ବିଷୟରେ',
        text: 'ସମ୍ପୂର୍ଣ୍ଣ ୧ ବର୍ଷର ଡିପ୍ଲୋମା କୋର୍ସ ଯାହା ଆପଣଙ୍କୁ ଅଫିସ୍ ମ୍ୟାନେଜମେଣ୍ଟ, Tally Prime (GST ସହ), ଗ୍ରାଫିକ୍ ଡିଜାଇନ୍ ଏବଂ ୱେବ୍ ଡିଜାଇନ୍ ବେସିକ୍ସରେ ଦକ୍ଷ କରିଥାଏ।',
      },
      {
        label: 'କାହିଁକି ବାଛିବେ?',
        text: 'ଗୋଟିଏ ବର୍ଷରେ ଆକାଉଣ୍ଟିଂ, ଡିଜାଇନିଂ ଏବଂ ଅଫିସ୍ ସ୍କିଲ୍ ଶିଖି ନିଜର ବ୍ୟବସାୟ କିମ୍ବା ଭଲ ଦରମାର ପ୍ରାଇଭେଟ୍ ଓ ସରକାରୀ ଚାକିରି ପାଇବା ପାଇଁ ଏହା ସବୁଠାରୁ ଲୋକପ୍ରିୟ ଡିପ୍ଲୋମା।',
      },
      {
        label: 'ମୁଖ୍ୟ ବିଷୟବସ୍ତୁ',
        text: 'Tally Prime with GST ବିଲିଂ, DTP (Photoshop, CorelDraw), HTML/CSS ୱେବ୍ ବେସିକ୍ସ ଏବଂ ରିଅଲ୍ ଅଫିସ୍ ପ୍ରୋଜେକ୍ଟ ଟ୍ରେନିଂ।',
      },
      {
        label: 'ପ୍ରମାଣପତ୍ର ଓ ସୁବିଧା',
        text: '୧ ବର୍ଷର ସମ୍ପୂର୍ଣ୍ଣ ଆଡଭାନ୍ସଡ୍ ଡିପ୍ଲୋମା ସାର୍ଟିଫିକେଟ୍ ସହ ଜବ୍ ପ୍ଲେସମେଣ୍ଟ ଓ ପ୍ରାକ୍ଟିକାଲ୍ ଲ୍ୟାବ୍ ସୁବିଧା।',
      },
    ],
  },
  {
    index: '04',
    num: 'Course 04',
    id: 'pgdca',
    title: 'PGDCA',
    durationShort: '୧୨ ମାସ (12 Months)',
    subtitle: 'Post Graduate Diploma in Computer Applications',
    badge: '୧୨ ମାସ · Professional Diploma · ₹12,000',
    cards: [
      {
        label: 'କୋର୍ସ ବିଷୟରେ',
        text: 'ଉଚ୍ଚତର କମ୍ପ୍ୟୁଟର ଶିକ୍ଷା ଏବଂ IT କ୍ୟାରିଅର୍ ପାଇଁ PGDCA ସର୍ବୋତ୍ତମ। ଏଥିରେ ପ୍ରୋଗ୍ରାମିଂ (C, C++, Python), ଡାଟାବେସ୍ (SQL), ଅଫିସ୍ ଅଟୋମେସନ୍ ଏବଂ Tally Prime ଶିଖାଯାଏ।',
      },
      {
        label: 'କାହିଁକି ବାଛିବେ?',
        text: 'ଯୁକ୍ତ ୩ (+3) କିମ୍ବା ସ୍ନାତକ ଛାତ୍ରଛାତ୍ରୀଙ୍କ ପାଇଁ ସରକାରୀ ବିଭାଗ, ବ୍ୟାଙ୍କିଂ, ସଫ୍ଟୱେର୍ ଏବଂ ଶିକ୍ଷା କ୍ଷେତ୍ରରେ ଉଚ୍ଚ ପଦବୀ ହାସଲ କରିବାକୁ PGDCA ଅତ୍ୟନ୍ତ ଲାଭଦାୟକ।',
      },
      {
        label: 'ମୁଖ୍ୟ ବିଷୟବସ୍ତୁ',
        text: 'ପ୍ରୋଗ୍ରାମିଂ ଭାଷା (C, C++, Python ବେସିକ୍ସ), ଡାଟାବେସ୍ ମ୍ୟାନେଜମେଣ୍ଟ (SQL/Access), Tally Prime (GST) ଏବଂ ଲାଇଭ୍ ପ୍ରୋଜେକ୍ଟ ୱାର୍କ।',
      },
      {
        label: 'ପ୍ରମାଣପତ୍ର ଓ ସୁବିଧା',
        text: 'ପୋଷ୍ଟ ଗ୍ରାଜୁଏଟ୍ କମ୍ପ୍ୟୁଟର ଡିପ୍ଲୋମା ସାର୍ଟିଫିକେଟ୍ ଯାହା ଉଚ୍ଚତର ସରକାରୀ ଓ ବେସରକାରୀ ଚାକିରି ପାଇଁ ଉପଯୋଗୀ।',
      },
    ],
  },
]

function DemandCoursesSection() {
  const { navigate } = useRouter()
  const [activeIndex, setActiveIndex] = useState(0)
  const courseRefs = useRef([])

  useEffect(() => {
    const observers = courseRefs.current.map((el, idx) => {
      if (!el) return null
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(idx)
            }
          })
        },
        {
          root: null,
          rootMargin: '-25% 0px -55% 0px',
          threshold: 0.05,
        }
      )
      observer.observe(el)
      return observer
    })

    return () => {
      observers.forEach((obs) => obs?.disconnect())
    }
  }, [])

  const scrollToCourse = (idx) => {
    setActiveIndex(idx)
    courseRefs.current[idx]?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      className="relative bg-gradient-to-b from-[#eaf2ff] via-[#e4efff] to-[#eff6ff] py-14 text-[#0B1F3A] lg:py-20 font-['Noto_Sans_Odia','Inter',system-ui,sans-serif]"
      aria-label="Our Most In-Demand Courses"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header in Odia */}
        <div className="mb-10 text-center lg:mb-12" lang="or">
         
          <h2 className="mt-3 text-[28px] leading-tight font-extrabold tracking-tight text-[#0B1F3A] sm:text-[38px]">
            ଆମର ସବୁଠାରୁ ଲୋକପ୍ରିୟ –{' '}
            <span className="text-[#0B4EA2]">କୋର୍ସଗୁଡ଼ିକ</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-[15px] text-slate-700 sm:text-base">
            ଆପଣଙ୍କ ଶିକ୍ଷା ସ୍ତର ଏବଂ କ୍ୟାରିଅର୍ ଲକ୍ଷ୍ୟ ଅନୁଯାୟୀ ସଠିକ୍ କୋର୍ସ ବାଛନ୍ତୁ।
          </p>
        </div>

        {/* Reference-Style Layout: Sticky Left Index Card + Wide Dark Blue Course Grid */}
        <div className="grid gap-8 lg:grid-cols-[270px_1fr] lg:items-start">
          {/* Left Sticky Navigation Card ("ON THIS PAGE" style) */}
          <aside className="rounded-2xl border border-blue-200/90 bg-white p-5 shadow-md lg:sticky lg:top-[92px]">
            <p className="text-[11px] font-extrabold tracking-widest text-slate-500 uppercase" lang="or">
              କୋର୍ସ ତାଲିକା · ON THIS PAGE
            </p>

            <nav className="mt-4 border-l-2 border-slate-200 pl-3.5" aria-label="Demand courses index">
              <ul className="space-y-2">
                {DEMAND_COURSES.map((course, idx) => {
                  const isActive = activeIndex === idx
                  return (
                    <li key={course.id}>
                      <button
                        type="button"
                        onClick={() => scrollToCourse(idx)}
                        className={`relative flex w-full flex-col rounded-xl px-3 py-2.5 text-left transition-all duration-200 ${
                          isActive
                            ? 'bg-[#eaf2ff] text-[#0B4EA2] shadow-xs'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B1F3A]'
                        }`}
                      >
                        {isActive && (
                          <span
                            className="absolute top-2 bottom-2 -left-[16px] w-[3px] rounded-full bg-[#0B4EA2]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-[14px] font-extrabold">{course.title}</span>
                        <span lang="or" className="text-[11.5px] font-medium text-slate-500">
                          {course.durationShort}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <button
                type="button"
                lang="or"
                onClick={() => navigate('/admission')}
                className="w-full rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#143563]"
              >
                ଆଜି ହିଁ ନାମ ଲେଖାନ୍ତୁ →
              </button>
            </div>
          </aside>

          {/* Right Wide Stack of Dark Blue Course Boxes with Reference-Style Key Fact Cards */}
          <div className="space-y-8">
            {DEMAND_COURSES.map((course, idx) => {
              const isActive = activeIndex === idx
              return (
                <article
                  key={course.id}
                  ref={(el) => {
                    courseRefs.current[idx] = el
                  }}
                  className={`scroll-mt-[92px] rounded-3xl border bg-gradient-to-br from-[#0B1F3A] via-[#0e2d5c] to-[#08172e] p-6 text-white shadow-xl transition-all duration-300 sm:p-8 ${
                    isActive
                      ? 'border-amber-400/50 shadow-[0_20px_50px_-15px_rgba(11,31,58,0.45)]'
                      : 'border-[#14376b]'
                  }`}
                >
                  {/* Top Header Row */}
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-md bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-[#0B1F3A] uppercase">
                          {course.num}
                        </span>
                        <span
                          lang="or"
                          className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/20 px-3 py-0.5 text-xs font-bold text-blue-100"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                          {course.badge}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-[28px] leading-tight font-extrabold tracking-tight text-amber-400 sm:text-[34px]">
                        {course.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-blue-100/90 sm:text-[15px]">
                        {course.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        lang="or"
                        onClick={() => navigate('/admission')}
                        className="rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-[#0B1F3A] shadow-sm transition-colors hover:bg-amber-300 sm:text-sm"
                      >
                        ଆଜି ହିଁ ନାମ ଲେଖାନ୍ତୁ →
                      </button>
                      <button
                        type="button"
                        lang="or"
                        onClick={() => navigate('/courses')}
                        className="rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/20 sm:text-sm"
                      >
                        ସିଲାବସ୍ ଦେଖନ୍ତୁ
                      </button>
                    </div>
                  </div>

                  {/* Clean Paragraph Format in Odia */}
                  <div className="mt-5 space-y-4" lang="or">
                    {course.cards.map((para) => (
                      <div key={para.label}>
                        <h4 className="text-xs font-extrabold tracking-wider text-amber-300 uppercase">
                          {para.label}
                        </h4>
                        <p className="mt-1 text-[15px] leading-[1.85] text-slate-100">
                          {para.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default DemandCoursesSection
