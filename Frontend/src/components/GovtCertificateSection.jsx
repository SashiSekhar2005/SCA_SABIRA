import { useState } from 'react'
import certificateImg from '../assets/Certificate.jpeg'
import logoImg from '../assets/Logo.png'
import { useRouter } from '../routerContext'

const ORIGINALITY_ITEMS = [
  {
    step: '01',
    id: 'gazette',
    tabLabel: 'Odisha Govt. Gazette',
    eyebrow: 'GOVERNMENT OF ODISHA · ସରକାରୀ ବିଜ୍ଞପ୍ତି',
    title: 'Odisha Gazette — OS-CIT ସରକାରୀ ଅନୁମୋଦନ',
    description:
      'ଓଡ଼ିଶା ସରକାରଙ୍କ E & IT ବିଭାଗ ଦ୍ୱାରା ଜାରି Official Gazette Notification ଅନୁଯାୟୀ OKCL ଅଧୀନରେ ଥିବା OS-CIT କୋର୍ସ ସମ୍ପୂର୍ଣ୍ଣ ଭାବେ ଅନୁମୋଦିତ। This makes your certificate legally valid across all Odisha government departments & private sector jobs.',
    isGazette: true,
    exams: [
      'OSSSC (RI, ARI, Amin)',
      'OSSC CGL & Jr. Assistant',
      'Odisha Police Constable / SI',
      'District Court Jr. Clerk',
      'PEO & Livestock Inspector',
    ],
    facts: [
      {
        icon: '🏛️',
        label: 'ISSUED BY · ଜାରି କର୍ତ୍ତା',
        value: 'Govt. of Odisha — E & IT Department (ଇ ଆଣ୍ଡ ଆଇଟି ବିଭାଗ)',
      },
      {
        icon: '📋',
        label: 'AUTHORIZED BODY · ସଂସ୍ଥା',
        value: 'Odisha Knowledge Corporation Ltd. (OKCL)',
      },
      {
        icon: '✅',
        label: 'JOB VALIDITY · ଚାକିରି ମାନ୍ୟତା',
        value: 'OSSSC, OSSC, RI, Amin ଓ ସମସ୍ତ Govt. / Private Jobs',
      },
      {
        icon: '📅',
        label: 'GAZETTE NO. · ଗେଜେଟ୍ ନମ୍ବର',
        value: 'No. 465 · Cuttack, March 19, 2021 (Notification 435)',
      },
    ],
  },
  {
    step: '02',
    id: 'oscit',
    tabLabel: 'OS-CIT Certificate',
    eyebrow: 'OKCL & OSOU SAMBALPUR · ଯୁଗ୍ମ ପ୍ରମାଣପତ୍ର',
    title: 'OS-CIT — ୩ ମାସିଆ Foundation Certificate',
    description:
      '୩ ମାସର OS-CIT କୋର୍ସ ଏବଂ ଅନଲାଇନ୍ ପରୀକ୍ଷା ସଫଳତାର ସହ ସମାପ୍ତ କଲା ପରେ, ଛାତ୍ରଛାତ୍ରୀଙ୍କୁ OKCL ଏବଂ Odisha State Open University (OSOU), Sambalpur ଦ୍ୱାରା ପ୍ରଦତ୍ତ government-recognized certificate ମିଳିଥାଏ।',
    isGazette: false,
    badgeText: 'OS-CIT · ୩ ମାସ (3 Months)',
    exams: [
      'OSSSC RI, ARI & Amin',
      'OSSC Combined Graduate (CGL)',
      'Odisha Police & Forest Guard',
      'Panchayat Executive Officer (PEO)',
      'State Govt. Clerical Exams',
    ],
    facts: [
      {
        icon: '🎓',
        label: 'CERTIFIED BY · ପ୍ରଦାନକାରୀ',
        value: 'Odisha State Open University (OSOU), Sambalpur',
      },
      {
        icon: '🏢',
        label: 'LEARNING CENTER · କେନ୍ଦ୍ର',
        value: 'Smart Computer Academy, Sabira (OKCL ALC)',
      },
      {
        icon: '🔍',
        label: 'VERIFICATION · ଅନଲାଇନ୍ ଯାଞ୍ଚ',
        value: 'QR Code ଓ Online Registration No. ଦ୍ୱାରା ଯାଞ୍ଚଯୋଗ୍ୟ',
      },
      {
        icon: '💼',
        label: 'ELIGIBILITY · ଉପଯୋଗିତା',
        value: 'ସମସ୍ତ State & Central Govt. Computer Skill Tests',
      },
    ],
  },
  {
    step: '03',
    id: 'oscit-a',
    tabLabel: "OS-CIT 'A' Certificate",
    eyebrow: 'INTERMEDIATE OFFICE AUTOMATION · ୬ ମାସ',
    title: "OS-CIT 'A' — ୬ ମାସିଆ Certificate Sample",
    description:
      "ଅଫିସ୍ ଅଟୋମେସନ୍, Advanced Excel ଏବଂ Data Entry ରେ ଦକ୍ଷତା ହାସଲ କରିବାକୁ ଚାହୁଁଥିବା ଛାତ୍ରଛାତ୍ରୀଙ୍କ ପାଇଁ ଏହି ୬ ମାସର OS-CIT 'A' ସାର୍ଟିଫିକେଟ୍ ପ୍ରଦାନ କରାଯାଏ। Ideal for Office Assistant & Data Entry Operator roles.",
    isGazette: false,
    badgeText: "OS-CIT 'A' · ୬ ମାସ (6 Months)",
    exams: [
      'OSSSC Junior Clerk & DEO',
      'OSSC Block Social Security',
      'Secretariat & Court Assistant',
      'Data Entry Operator (Govt.)',
      'Banking & PSU Clerical',
    ],
    facts: [
      {
        icon: '🎓',
        label: 'CERTIFIED BY · ପ୍ରଦାନକାରୀ',
        value: 'OKCL & Odisha State Open University (OSOU)',
      },
      {
        icon: '⏱️',
        label: 'DURATION · ସମୟସୀମା',
        value: '୬ ମାସ (6 Months) · Daily Practical Lab + Theory',
      },
      {
        icon: '🔍',
        label: 'AUTHENTICITY · ପ୍ରକୃତ ପ୍ରମାଣ',
        value: 'Hologram, Official Seal ଓ Online Portal Verification',
      },
      {
        icon: '💻',
        label: 'CORE SKILLS · ମୁଖ୍ୟ ଦକ୍ଷତା',
        value: 'Advanced MS Office, Data Entry ଓ Typing',
      },
    ],
  },
  {
    step: '04',
    id: 'oscit-a-plus',
    tabLabel: "OS-CIT 'A+' Certificate",
    eyebrow: '1 YEAR DIPLOMA CERTIFICATION · ୧ ବର୍ଷ ଡିପ୍ଲୋମା',
    title: "OS-CIT 'A+' — ୧ ବର୍ଷର Diploma Certificate",
    description:
      "Tally Prime (GST ସହ), DTP Graphic Design ଏବଂ Web Basics ଶିଖିବା ପାଇଁ ଏହା ଏକ ସମ୍ପୂର୍ଣ୍ଣ ୧ ବର୍ଷର Diploma Certificate। Recognized across Odisha for Accounting, Office Administration & Design careers.",
    isGazette: false,
    badgeText: "OS-CIT 'A+' · ୧୨ ମାସ (1 Year)",
    exams: [
      'OSSC Accountant & Auditor',
      'Govt. Data Entry Operator',
      'OSSSC Junior Assistant',
      'Cooperative Bank Assistant',
      'Tally GST & Office Executive',
    ],
    facts: [
      {
        icon: '📜',
        label: 'CREDENTIAL · ଡିପ୍ଲୋମା ସ୍ତର',
        value: '1-Year Diploma in Information Technology',
      },
      {
        icon: '🧾',
        label: 'MODULES · ପାଠ୍ୟକ୍ରମ',
        value: 'Tally Prime (GST), DTP, Photoshop ଓ Web Basics',
      },
      {
        icon: '🔍',
        label: 'VERIFICATION · ଯାଞ୍ଚ ସୁବିଧା',
        value: 'Roll No. ଓ Student Portal ଦ୍ୱାରା ଅନଲାଇନ୍ ଯାଞ୍ଚ',
      },
      {
        icon: '🏛️',
        label: 'RECOGNITION · ମାନ୍ୟତା',
        value: 'ସରକାରୀ (Govt.) ଓ ବେସରକାରୀ (Private) ଚାକିରିରେ ଗ୍ରହଣୀୟ',
      },
    ],
  },
  {
    step: '05',
    id: 'pgdca',
    tabLabel: 'PGDCA Certificate',
    eyebrow: 'POST GRADUATE DIPLOMA · ୧୨ ମାସ',
    title: 'PGDCA — ପ୍ରଫେସନାଲ୍ Diploma Certificate',
    description:
      'ସ୍ନାତକ (+3) ଛାତ୍ରଛାତ୍ରୀଙ୍କ ପାଇଁ PGDCA (Post Graduate Diploma in Computer Applications) ସାର୍ଟିଫିକେଟ୍ Programming, SQL Database, Tally Prime ଏବଂ Project Work ରେ ଉଚ୍ଚତର ଦକ୍ଷତା ପ୍ରମାଣିତ କରେ।',
    isGazette: false,
    badgeText: 'PGDCA · ୧୨ ମାସ (1 Year)',
    exams: [
      'OSSC Computer Operator',
      'Govt. Jr. Stenographer',
      'IBPS RRB & Bank IT Officer',
      'OAV / KVS Computer Teacher',
      'Statistical & Database Asst.',
    ],
    facts: [
      {
        icon: '🎓',
        label: 'LEVEL · ଯୋଗ୍ୟତା ସ୍ତର',
        value: 'Post Graduate Diploma in Computer Applications',
      },
      {
        icon: '💻',
        label: 'TECH STACK · ବିଷୟବସ୍ତୁ',
        value: 'C, C++, Python, SQL Database ଓ Tally Prime',
      },
      {
        icon: '🔍',
        label: 'VERIFICATION · ପ୍ରମାଣପତ୍ର ଯାଞ୍ଚ',
        value: 'Official Academy Seal, Signature ଓ Portal Check',
      },
      {
        icon: '💼',
        label: 'CAREER SCOPE · କ୍ୟାରିଅର୍',
        value: 'Govt. Departments, Banking, Teaching ଓ IT Jobs',
      },
    ],
  },
]

function GazettePreviewCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#ea580c] via-[#f59e0b] to-[#d97706] p-3.5 shadow-2xl sm:p-4">
      <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-[#0B1F3A]/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
        Official Gazette · ସରକାରୀ ଗେଜେଟ୍
      </span>

      <div className="rounded-xl bg-white p-4 text-center text-[#111827] shadow-lg sm:p-5">
        <div className="flex items-center justify-between text-left">
          <img src={logoImg} alt="Academy Seal" className="h-8 w-8 rounded-full object-contain" />
          <span className="rounded bg-amber-50 px-2 py-0.5 text-[9px] font-bold tracking-wider text-amber-800 uppercase">
            Govt. of Odisha
          </span>
        </div>

        <p className="mt-1.5 font-serif text-lg font-black tracking-tight text-[#0B1F3A] sm:text-xl">
          The Odisha <span className="text-sm font-bold">✺</span> Gazette
        </p>

        <div className="my-1.5 border-y border-slate-300 py-1 text-[8.5px] font-bold tracking-wider text-slate-700 uppercase">
          EXTRAORDINARY · PUBLISHED BY AUTHORITY
        </div>

        <div className="flex items-center justify-between text-[8px] font-semibold text-slate-600">
          <span>No. 465</span>
          <span>CUTTACK, FRIDAY, MARCH 19, 2021</span>
          <span>1942</span>
        </div>

        <p className="mt-2 text-[9px] font-extrabold tracking-wide text-slate-800 uppercase">
          ELECTRONICS &amp; INFORMATION TECHNOLOGY DEPARTMENT
        </p>

        <p className="mt-1.5 text-[10.5px] font-extrabold tracking-widest text-[#0B1F3A] uppercase">
          NOTIFICATION
        </p>
        <p className="text-[9px] font-medium text-slate-600">The 8th February 2021</p>

        <p className="mt-2 text-left text-[10px] leading-relaxed text-slate-700">
          <strong>No. 435—EIT-SCH-I-MISC-0005/2020-E&amp;IT—</strong>Government have been pleased to declare the{' '}
          <span className="font-bold text-[#0B1F3A]">
            Odisha State Certificate in Information Technology (OS-CIT)
          </span>{' '}
          course offered through OKCL and its Authorized Learning Centers as an approved computer literacy qualification.
        </p>

        <div className="mt-2.5 flex items-center justify-between border-t border-dashed border-slate-200 pt-2 text-[8.5px] font-bold text-slate-500">
          <span>Verified Original Notification</span>
          <span className="text-emerald-700">✓ Govt. Authorized</span>
        </div>
      </div>
    </div>
  )
}

function GovtCertificateSection() {
  const { navigate } = useRouter()
  const [activeTabId, setActiveTabId] = useState('gazette')
  const [showPreviewModal, setShowPreviewModal] = useState(false)

  const activeItem =
    ORIGINALITY_ITEMS.find((item) => item.id === activeTabId) || ORIGINALITY_ITEMS[0]

  return (
    <section
      className="relative bg-[#FAF8F3] py-16 text-[#0B1F3A] lg:py-22 font-['Inter','Noto_Sans_Odia',system-ui,sans-serif]"
      aria-label="Government Gazette and Certificate Samples"
    >
      <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center" lang="or">
        
          <h2 className="mt-3 text-[28px] leading-tight font-extrabold tracking-tight text-[#0B1F3A] sm:text-[40px]">
            Govt. Gazette &amp;{' '}
            <span className="text-[#C8972B]">ସାର୍ଟିଫିକେଟ୍ ନମୁନା</span>
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.75] text-slate-600 sm:text-base">
            <strong>Smart Computer Academy, Sabira (OKCL Partner)</strong> ର ସମସ୍ତ କୋର୍ସ ଓଡ଼ିଶା ସରକାରଙ୍କ{' '}
            <strong>Govt. Gazette</strong> ବିଜ୍ଞପ୍ତି ଏବଂ <strong>OSOU, Sambalpur</strong> ଦ୍ୱାରା ମାନ୍ୟତାପ୍ରାପ୍ତ —
            valid for all government &amp; private sector jobs.
          </p>
        </div>

        {/* Main Deep Navy & Gold Showcase Frame */}
        <div className="mt-9 overflow-hidden rounded-3xl border border-[#14376b] bg-[#0B1F3A] text-white shadow-[0_24px_60px_-15px_rgba(11,31,58,0.38)]">
          {/* Top Numbered Tab Strip */}
          <div className="grid grid-cols-2 border-b border-white/10 bg-[#07152c] sm:grid-cols-3 lg:grid-cols-5">
            {ORIGINALITY_ITEMS.map((item) => {
              const isActive = item.id === activeTabId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTabId(item.id)}
                  className={`relative flex items-center gap-2.5 border-r border-b border-white/10 px-4 py-3.5 text-left transition-colors last:border-r-0 lg:border-b-0 ${
                    isActive
                      ? 'bg-[#0e2d5c] text-white'
                      : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-extrabold ${
                      isActive ? 'bg-[#C8972B] text-[#0B1F3A]' : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="truncate text-xs font-bold sm:text-[13px]">{item.tabLabel}</span>
                  {isActive && (
                    <span
                      className="absolute right-0 bottom-0 left-0 h-[3px] bg-[#C8972B]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Showcase Content: Left Details + Right Hover-Animated Certificate/Gazette */}
          <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.25fr_0.95fr] lg:gap-10 lg:p-10">
            {/* Left: Bilingual Details, Target Exams & Spec List */}
            <div>
              <p className="text-[11px] font-extrabold tracking-widest text-[#C8972B] uppercase" lang="or">
                {activeItem.eyebrow}
              </p>
              <h3 className="mt-2 text-2xl leading-snug font-extrabold text-white sm:text-[30px]" lang="or">
                {activeItem.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.82] text-slate-200" lang="or">
                {activeItem.description}
              </p>

              {/* Exams Requiring This Certificate (4-5 Exams) */}
              <div className="mt-5" lang="or">
                <p className="text-[11px] font-extrabold tracking-wider text-amber-300 uppercase">
                  🎯 କେଉଁ ପରୀକ୍ଷା ପାଇଁ ଆବଶ୍ୟକ · Required In Exams
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeItem.exams.map((exam) => (
                    <span
                      key={exam}
                      className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-200"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                      {exam}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hairline Key-Value Verification List */}
              <div className="mt-5 divide-y divide-white/10 border-y border-white/10" lang="or">
                {activeItem.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                      <span>{fact.icon}</span>
                      <span>{fact.label}</span>
                    </span>
                    <span className="text-xs font-semibold text-white sm:text-right sm:text-[13.5px]">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  lang="or"
                  onClick={() => navigate('/admission')}
                  className="rounded-xl bg-[#C8972B] px-5 py-2.5 text-sm font-extrabold text-[#0B1F3A] shadow-md transition-colors hover:bg-amber-400"
                >
                  ଆଜି ହିଁ ନାମ ଲେଖାନ୍ତୁ (Enroll Now) →
                </button>
                <button
                  type="button"
                  lang="or"
                  onClick={() => navigate('/portal')}
                  className="rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
                >
                  ଛାତ୍ର ସ୍ଥିତି ଯାଞ୍ଚ (Verify Status)
                </button>
              </div>
            </div>

            {/* Right: Certificate Image / Gazette Directly (No Outer Box) with Hover Animation */}
            <div className="flex flex-col items-center justify-center">
              <div
                onClick={() => setShowPreviewModal(true)}
                className="w-full max-w-[420px] cursor-pointer transition-all duration-500 ease-out lg:rotate-1 hover:-translate-y-2 hover:scale-[1.04] hover:rotate-0 hover:drop-shadow-[0_24px_45px_rgba(200,151,43,0.35)]"
                title="Click to view full sample"
              >
                {activeItem.isGazette ? (
                  <GazettePreviewCard />
                ) : (
                  <img
                    src={certificateImg}
                    alt={activeItem.title}
                    className="w-full rounded-xl object-contain shadow-2xl"
                  />
                )}
              </div>

              <button
                type="button"
                lang="or"
                onClick={() => setShowPreviewModal(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                🔍 ସମ୍ପୂର୍ଣ୍ଣ ନମୁନା ଦେଖନ୍ତୁ (View Full Sample)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Sample Preview Modal */}
      {showPreviewModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/85 p-4 backdrop-blur-xs"
          onClick={() => setShowPreviewModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-base font-extrabold text-[#0B1F3A]" lang="or">
                {activeItem.title}
              </h4>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200"
              >
                ✕ Close
              </button>
            </div>

            {activeItem.isGazette ? (
              <GazettePreviewCard />
            ) : (
              <img
                src={certificateImg}
                alt={activeItem.title}
                className="max-h-[75vh] w-full rounded-xl border border-slate-200 object-contain"
              />
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default GovtCertificateSection
