import CoursesSection from '../components/CoursesSection'
import { ACADEMY_HIGHLIGHTS } from '../data/siteData'
import { useRouter } from '../routerContext'

function AcademyPage() {
  const { navigate } = useRouter()

  return (
    <div className="bg-white text-[#0B1F3A] font-['Inter','Noto_Sans_Odia',system-ui,sans-serif]">
      {/* White & Blue Academy Banner */}
      <section className="border-b border-blue-100 bg-gradient-to-br from-[#0B1F3A] via-[#114b8b] to-[#0B2247] py-12 text-white sm:py-16">
        <div className="mx-auto w-full max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-bold text-amber-300">
            Computer Academy · Sabira
          </span>
          <h1 className="mt-3 text-2xl leading-tight font-extrabold sm:text-4xl lg:text-[42px]">
            Job-Ready Computer &amp; IT Training Programs
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
            OKCL &amp; OSOU certified batches with dedicated practical lab hours, experienced faculty,
            and guidance in Odia &amp; English.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/admission')}
              className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-[#0B1F3A] shadow-sm transition-colors hover:bg-amber-300"
            >
              Apply for Admission →
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
            >
              Book Free Demo Class
            </button>
          </div>
        </div>
      </section>

      <CoursesSection previewOnly={false} />

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">
            Training Methodology &amp; Support
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMY_HIGHLIGHTS.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-blue-100 bg-[#f8fbff] p-5 shadow-2xs"
              >
                <h3 className="text-base font-extrabold text-[#114b8b]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AcademyPage
