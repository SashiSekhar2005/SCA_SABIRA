import { useEffect, useState } from 'react'
import { COURSE_CATEGORIES, COURSES } from '../data/siteData'
import { useRouter } from '../routerContext'
import { api } from '../services/api'

function CoursesSection({ onEnquireCourse, previewOnly = false }) {
  const { navigate } = useRouter()
  const [liveCourses, setLiveCourses] = useState([])
  const [activeCategory, setActiveCategory] = useState('All Courses')
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [courseMaterials, setCourseMaterials] = useState([])

  useEffect(() => {
    let active = true
    api
      .listCourses()
      .then((res) => {
        if (active && Array.isArray(res.courses) && res.courses.length > 0) {
          setLiveCourses(res.courses)
        }
      })
      .catch(() => {
        // Fallback to sample COURSES when backend is offline
      })
    return () => {
      active = false
    }
  }, [])

  const handleOpenDetails = async (course) => {
    setSelectedCourse(course)
    setCourseMaterials([])
    if (liveCourses.some((c) => c.id === course.id)) {
      try {
        const detail = await api.getCourse(course.id)
        setCourseMaterials(detail.materials || [])
      } catch {
        // Ignore if unavailable
      }
    }
  }

  const allCourses = liveCourses.length > 0 ? liveCourses : COURSES

  const visibleCourses = previewOnly
    ? allCourses.filter((course) => course.featured).slice(0, 3)
    : activeCategory === 'All Courses'
      ? allCourses
      : allCourses.filter((course) => course.category === activeCategory)

  return (
    <section className="courses-section" id="courses">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2 className="section-heading">
              {previewOnly ? 'Popular courses' : 'Academy Course Catalog'}
            </h2>
            <p className="section-subheading">
              {previewOnly
                ? 'Job-oriented computer and creative courses with practical lab training.'
                : 'Filter by category to explore classroom and online training programs.'}
            </p>
          </div>

          {previewOnly && (
            <button
              type="button"
              className="btn-outline-blue"
              onClick={() => navigate('/academy')}
            >
              View all courses
            </button>
          )}
        </div>

        {!previewOnly && (
          <div className="category-tabs" role="tablist" aria-label="Course categories">
            {COURSE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`category-tab ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <div className="courses-grid">
          {visibleCourses.map((course) => (
            <article key={course.id} className="course-card">
              <div className="course-thumb">
                <span className="course-category-pill">{course.category}</span>
                {course.imageUrl ? (
                  <img
                    src={course.imageUrl}
                    alt={course.title}
                    className="course-thumb-img"
                  />
                ) : (
                  <span>Course photo</span>
                )}
              </div>
              <div className="course-body">
                <div className="course-mode-tag">{course.mode}</div>
                <h3>{course.title}</h3>
                <p className="course-meta">
                  {course.duration} · {course.level}
                </p>
                <p className="course-price">{course.price}</p>
                <div className="course-card-actions">
                  <button
                    type="button"
                    className="course-details-link"
                    onClick={() => handleOpenDetails(course)}
                  >
                    View details
                  </button>
                  <button
                    type="button"
                    className="course-enquire-mini"
                    onClick={() => onEnquireCourse(`Course: ${course.title}`)}
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          onClick={() => setSelectedCourse(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-badge">
                  {selectedCourse.duration} · {selectedCourse.level} · {selectedCourse.mode}
                </span>
                <h3 id="course-modal-title">{selectedCourse.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close course details"
                onClick={() => setSelectedCourse(null)}
              >
                ×
              </button>
            </div>

            {selectedCourse.imageUrl && (
              <img
                src={selectedCourse.imageUrl}
                alt={selectedCourse.title}
                className="modal-course-img"
              />
            )}

            <p className="modal-description">{selectedCourse.description}</p>

            {selectedCourse.highlights?.length > 0 && (
              <div className="modal-highlights">
                <h4>What you will learn</h4>
                <ul>
                  {selectedCourse.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {courseMaterials.length > 0 && (
              <div className="modal-highlights">
                <h4>Course PDF Materials ({courseMaterials.length})</h4>
                <ul>
                  {courseMaterials.map((mat) => (
                    <li key={mat.id}>
                      {mat.title} ({mat.category})
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="modal-footer">
              <span className="modal-price">{selectedCourse.price}</span>
              <div className="modal-footer-actions">
                <button
                  type="button"
                  className="btn-secondary-ghost"
                  onClick={() => {
                    setSelectedCourse(null)
                    navigate('/portal')
                  }}
                >
                  Student PDFs
                </button>
                <button
                  type="button"
                  className="btn-primary-blue"
                  onClick={() => {
                    const title = selectedCourse.title
                    setSelectedCourse(null)
                    onEnquireCourse(`Course: ${title}`)
                  }}
                >
                  Enquire for this course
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
