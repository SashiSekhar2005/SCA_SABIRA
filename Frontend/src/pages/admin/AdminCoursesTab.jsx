import { COURSE_CATEGORIES } from '../../data/siteData'

import { PaginationBar, usePaginatedView, ViewToggleButtons } from '../../components/AdminListControls'

function AdminCoursesTab({
  searchTerm,
  setSearchTerm,
  formOpen,
  setFormOpen,
  resetCourseForm,
  handleSaveCourse,
  editingCourseId,
  setEditingCourseId,
  crsTitle,
  setCrsTitle,
  crsCategory,
  setCrsCategory,
  crsDuration,
  setCrsDuration,
  crsLevel,
  setCrsLevel,
  crsMode,
  setCrsMode,
  crsPrice,
  setCrsPrice,
  crsDesc,
  setCrsDesc,
  crsHighlights,
  setCrsHighlights,
  crsFeatured,
  setCrsFeatured,
  setCrsImage,
  filteredCourses,
  onDeleteCourse,
}) {
  const {
    viewMode,
    setViewMode,
    pageSize,
    setPageSize,
    page,
    setPage,
    pagedItems: pagedCourses,
  } = usePaginatedView(filteredCourses, 'grid', 5)

  return (
    <div className="dash-fullpage-section">
      <div className="dash-section-toolbar">
        <input
          type="search"
          className="crud-search-input"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="dash-toolbar-right-group">
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          <button
            type="button"
            className="btn-add-plus"
            onClick={() => {
              if (formOpen) resetCourseForm()
              else setFormOpen(true)
            }}
          >
            <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
            <span>{formOpen ? 'Back to Courses' : 'Add Course'}</span>
          </button>
        </div>
      </div>

      {formOpen ? (
        <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSaveCourse}>
          <div className="crud-form-head">
            <h3>{editingCourseId ? 'Edit Course' : 'Add New Course'}</h3>
            <button type="button" className="crud-cancel-link" onClick={resetCourseForm}>
              Cancel
            </button>
          </div>
          <div className="crud-form-row-2">
            <label>
              <span>Course Title</span>
              <input type="text" required placeholder="e.g. Tally Prime with GST" value={crsTitle} onChange={(e) => setCrsTitle(e.target.value)} />
            </label>
            <label>
              <span>Category</span>
              <select value={crsCategory} onChange={(e) => setCrsCategory(e.target.value)}>
                {COURSE_CATEGORIES.filter((c) => c !== 'All Courses').map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="crud-form-row-2">
            <label>
              <span>Duration</span>
              <input type="text" required placeholder="e.g. 3 months" value={crsDuration} onChange={(e) => setCrsDuration(e.target.value)} />
            </label>
            <label>
              <span>Course Fee</span>
              <input type="text" required placeholder="e.g. ₹6,000" value={crsPrice} onChange={(e) => setCrsPrice(e.target.value)} />
            </label>
          </div>
          <div className="crud-form-row-2">
            <label>
              <span>Level</span>
              <input type="text" placeholder="Beginner / Job oriented" value={crsLevel} onChange={(e) => setCrsLevel(e.target.value)} />
            </label>
            <label>
              <span>Training Mode</span>
              <input type="text" placeholder="Classroom / Online" value={crsMode} onChange={(e) => setCrsMode(e.target.value)} />
            </label>
          </div>
          <label>
            <span>Description</span>
            <textarea rows="2" placeholder="Short overview..." value={crsDesc} onChange={(e) => setCrsDesc(e.target.value)} />
          </label>
          <label>
            <span>Syllabus Highlights (one per line)</span>
            <textarea rows="3" placeholder="MS Word & Excel&#10;Practical lab hours" value={crsHighlights} onChange={(e) => setCrsHighlights(e.target.value)} />
          </label>
          <label>
            <span>Course Photo {editingCourseId ? '(optional to replace)' : '(JPG, PNG, WebP)'}</span>
            <input type="file" accept="image/*" onChange={(e) => setCrsImage(e.target.files?.[0] || null)} />
          </label>
          <label className="admin-checkbox-row">
            <input type="checkbox" checked={crsFeatured} onChange={(e) => setCrsFeatured(e.target.checked)} />
            <span>Show in Popular Courses on Home</span>
          </label>
          <button type="submit" className="btn-primary-blue">
            {editingCourseId ? 'Save Course Changes' : 'Publish Course'}
          </button>
        </form>
      ) : (
        <div className="portal-list-panel">
          {filteredCourses.length === 0 ? (
            <p className="portal-empty">No courses added yet. Click &quot;+ Add Course&quot; to create one.</p>
          ) : viewMode === 'grid' ? (
            <div className="dash-fullpage-grid">
              {pagedCourses.map((c) => (
                <article key={c.id} className="dash-item-card">
                  {c.imageUrl && (
                    <img src={c.imageUrl} alt={c.title} className="dash-item-cover" />
                  )}
                  <div className="dash-item-body">
                    <span className="modal-badge">{c.category}</span>
                    <h4>{c.title}</h4>
                    <p>{c.duration} · {c.mode} · <strong>{c.price}</strong></p>
                    <div className="admin-actions-row">
                      <button
                        type="button"
                        className="btn-action-edit"
                        onClick={() => {
                          setEditingCourseId(c.id)
                          setCrsTitle(c.title)
                          setCrsCategory(c.category)
                          setCrsDuration(c.duration)
                          setCrsLevel(c.level || '')
                          setCrsMode(c.mode || '')
                          setCrsPrice(c.price)
                          setCrsDesc(c.description || '')
                          setCrsHighlights((c.highlights || []).join('\n'))
                          setCrsFeatured(Boolean(c.featured))
                          setFormOpen(true)
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-action-delete"
                        onClick={() => onDeleteCourse(c)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Sl. No</th>
                    <th>Course</th>
                    <th>Category</th>
                    <th>Duration &amp; Mode</th>
                    <th>Fee</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedCourses.map((c, idx) => (
                    <tr key={c.id}>
                      <td className="nowrap-cell"><strong>{(page - 1) * pageSize + idx + 1}</strong></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {c.imageUrl && (
                            <img src={c.imageUrl} alt={c.title} style={{ width: '44px', height: '34px', borderRadius: '6px', objectFit: 'cover' }} />
                          )}
                          <strong>{c.title}</strong>
                        </div>
                      </td>
                      <td><span className="modal-badge">{c.category}</span></td>
                      <td>{c.duration} · {c.mode}</td>
                      <td><strong>{c.price}</strong></td>
                      <td>
                        <div className="admin-actions-row">
                          <button
                            type="button"
                            className="btn-action-edit"
                            onClick={() => {
                              setEditingCourseId(c.id)
                              setCrsTitle(c.title)
                              setCrsCategory(c.category)
                              setCrsDuration(c.duration)
                              setCrsLevel(c.level || '')
                              setCrsMode(c.mode || '')
                              setCrsPrice(c.price)
                              setCrsDesc(c.description || '')
                              setCrsHighlights((c.highlights || []).join('\n'))
                              setCrsFeatured(Boolean(c.featured))
                              setFormOpen(true)
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn-action-delete"
                            onClick={() => onDeleteCourse(c)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <PaginationBar
            totalItems={filteredCourses.length}
            page={page}
            pageSize={pageSize}
            setPage={setPage}
            setPageSize={setPageSize}
          />
        </div>
      )}
    </div>
  )
}

export default AdminCoursesTab
