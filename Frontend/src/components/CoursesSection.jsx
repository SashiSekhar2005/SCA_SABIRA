import { useState } from 'react'
import { COURSE_CATEGORIES, COURSES } from '../data/siteData'
import { useRouter } from '../routerContext'

function CoursesSection({ previewOnly = false }) {
  const { navigate } = useRouter()
  const [activeCategory, setActiveCategory] = useState('All Courses')
  const [selectedCourse, setSelectedCourse] = useState(null)

  const handleOpenDetails = (course) => {
    if (course.detailSlug) {
      navigate(`/courses/${course.detailSlug}`)
      return
    }
    setSelectedCourse(course)
  }

  const visibleCourses = previewOnly
    ? COURSES.filter((course) => course.featured).slice(0, 3)
    : activeCategory === 'All Courses'
      ? COURSES
      : COURSES.filter((course) => course.category === activeCategory)

  return (
    <section
      className="bg-[#f4f8ff] py-10 text-[#0B1F3A] sm:py-14 lg:py-20 font-['Inter','Noto_Sans_Odia',system-ui,sans-serif]"
      id="courses"
    >
      <div className="mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-bold text-[#114b8b] shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
              Course Fee &amp; Structure
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              {previewOnly ? 'Popular Courses & Fees' : 'All Courses & Fee Structure'}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
              Pay in full or in easy monthly installments — transparent fees with study material, exam &amp; certificate included.
            </p>
          </div>

          {previewOnly && (
            <button
              type="button"
              onClick={() => navigate('/courses')}
              className="self-start rounded-full border border-[#114b8b] bg-white px-5 py-2 text-sm font-bold text-[#114b8b] transition-colors hover:bg-[#114b8b] hover:text-white"
            >
              View All Courses →
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        {!previewOnly && (
          <div className="mt-7 flex flex-wrap gap-2.5" role="tablist" aria-label="Course categories">
            {COURSE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    isActive
                      ? 'bg-[#0B1F3A] text-white shadow-sm'
                      : 'border border-blue-200 bg-white text-[#0B1F3A] hover:border-[#114b8b] hover:bg-blue-50'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        )}

        {/* 3-Column Reference-Style Fee Cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-9 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleCourses.map((course) => (
            <article
              key={course.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_12px_34px_-12px_rgba(11,31,58,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_22px_45px_-14px_rgba(11,31,58,0.2)] sm:p-6"
            >
              <div>
                {/* Top Badges Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B2247] px-3 py-1 text-[11px] font-bold text-amber-300">
                    🔥 Special Price Live
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#eff6ff] px-3 py-1 text-[11px] font-bold text-[#114b8b]">
                    📅 {course.duration}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="mt-4 text-[22px] font-extrabold tracking-tight text-[#0B1F3A]">
                  {course.title}
                </h3>
                <p className="mt-1.5 min-h-[42px] text-[13px] leading-relaxed text-slate-500">
                  {course.description}
                </p>

                {/* Dual Pricing Boxes: ONE-TIME vs INSTALLMENT */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Left: One-Time */}
                  <div className="flex flex-col justify-between rounded-2xl border border-blue-100 bg-[#f3f6fc] p-3.5">
                    <div>
                      <p className="text-[10px] font-extrabold tracking-wider text-slate-500 uppercase">
                        💳 ONE-TIME
                      </p>
                      <strong className="mt-1.5 block text-2xl font-black tracking-tight text-[#0B1F3A]">
                        {course.price}
                      </strong>
                    </div>
                    <span className="mt-2 text-[11px] font-medium text-slate-500">
                      Pay Full &amp; Relax
                    </span>
                  </div>

                  {/* Right: Installment */}
                  <div className="flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-[#fdf3e3] p-3.5">
                    <div>
                      <p className="text-[10px] font-extrabold tracking-wider text-amber-900/80 uppercase">
                        🗓️ INSTALLMENT
                      </p>
                      <div className="mt-1.5 space-y-1">
                        {(course.installments || []).map((inst) => (
                          <div
                            key={inst.label}
                            className="flex items-center justify-between text-[11.5px]"
                          >
                            <span className="text-slate-600">{inst.label}</span>
                            <strong className="font-extrabold text-[#0B1F3A]">{inst.amount}</strong>
                          </div>
                        ))}
                      </div>
                    </div>
                    <span className="mt-2 text-[10.5px] leading-tight font-medium text-amber-900/75">
                      {course.installmentNote || 'Easy monthly installments'}
                    </span>
                  </div>
                </div>

                {/* WHAT'S INCLUDED */}
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-extrabold tracking-wider text-[#0B1F3A] uppercase">
                    WHAT&apos;S INCLUDED
                  </p>
                  <ul className="mt-2.5 grid grid-cols-1 gap-x-3 gap-y-1.5 sm:grid-cols-2">
                    {(course.included || ['Admission Fee', 'Course Fee', 'Study Material Fee', 'Exam Fee', 'Certificate Fee']).map(
                      (inc) => (
                        <li
                          key={inc}
                          className="flex items-center gap-1.5 text-[12px] font-medium text-slate-700"
                        >
                          <span className="font-extrabold text-emerald-600">✓</span>
                          <span className="truncate">{inc}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              {/* Bottom Special Offer + Enroll Now */}
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-[#fde4aa] px-3 py-2 text-[11.5px] font-bold text-[#0B1F3A] transition-colors hover:bg-amber-300"
                >
                  ⓘ Call or Message To Know Special Offer Price
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/admission')}
                  className="w-full rounded-xl bg-[#0B2247] px-4 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#114b8b]"
                >
                  Enroll Now →
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenDetails(course)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-[#114b8b] transition-colors hover:bg-blue-50"
                >
                  {course.detailSlug ? 'View Full Course Details →' : 'View Syllabus & Highlights'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Syllabus Modal for courses without a dedicated full page */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#114b8b]">
                  {selectedCourse.category} · {selectedCourse.duration}
                </span>
                <h3 id="course-modal-title" className="mt-2.5 text-2xl font-extrabold text-[#0B1F3A]">
                  {selectedCourse.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-bold text-slate-600 hover:bg-slate-200"
                aria-label="Close course details"
              >
                ×
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {selectedCourse.description}
            </p>

            {Array.isArray(selectedCourse.highlights) && selectedCourse.highlights.length > 0 && (
              <div className="mt-5 rounded-2xl border border-blue-100 bg-[#f4f8ff] p-4">
                <h4 className="text-xs font-extrabold tracking-wider text-[#114b8b] uppercase">
                  What you will learn
                </h4>
                <ul className="mt-2.5 space-y-1.5">
                  {selectedCourse.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs font-semibold text-[#0B1F3A]">
                      <span className="text-emerald-600">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase">One-Time Fee</span>
                <strong className="text-xl font-black text-[#0B1F3A]">{selectedCourse.price}</strong>
              </div>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCourse(null)
                    navigate('/contact')
                  }}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0B1F3A] hover:bg-slate-50"
                >
                  Ask Special Offer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCourse(null)
                    navigate('/admission')
                  }}
                  className="rounded-xl bg-[#0B2247] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#114b8b]"
                >
                  Enroll Now →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default CoursesSection
