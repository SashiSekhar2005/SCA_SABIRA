import { PaginationBar, usePaginatedView, ViewToggleButtons } from '../../components/AdminListControls'

function AdminMaterialsTab({
  searchTerm,
  setSearchTerm,
  formOpen,
  setFormOpen,
  resetMaterialForm,
  handleSaveMaterial,
  editingMaterialId,
  setEditingMaterialId,
  matTitle,
  setMatTitle,
  courses,
  matCourseId,
  setMatCourseId,
  matCourseFallback,
  setMatCourseFallback,
  selectableCourseNames,
  matCategory,
  setMatCategory,
  matDesc,
  setMatDesc,
  setMatFile,
  filteredMaterials,
  onDeleteMaterial,
}) {
  const {
    viewMode,
    setViewMode,
    pageSize,
    setPageSize,
    page,
    setPage,
    pagedItems: pagedMaterials,
  } = usePaginatedView(filteredMaterials, 'list', 5)

  return (
    <div className="dash-fullpage-section">
      <div className="dash-section-toolbar">
        <input
          type="search"
          className="crud-search-input"
          placeholder="Search PDFs by title or course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="dash-toolbar-right-group">
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          <button
            type="button"
            className="btn-add-plus"
            onClick={() => {
              if (formOpen) resetMaterialForm()
              else setFormOpen(true)
            }}
          >
            <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
            <span>{formOpen ? 'Back to PDFs' : 'Add Course PDF'}</span>
          </button>
        </div>
      </div>

      {formOpen ? (
        <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSaveMaterial}>
          <div className="crud-form-head">
            <h3>{editingMaterialId ? 'Edit Study Material' : 'Upload Course PDF (Cloudinary)'}</h3>
            <button type="button" className="crud-cancel-link" onClick={resetMaterialForm}>
              Cancel
            </button>
          </div>
          <label>
            <span>Material Title</span>
            <input type="text" required placeholder="e.g. Tally GST Notes Ch-1" value={matTitle} onChange={(e) => setMatTitle(e.target.value)} />
          </label>
          <div className="crud-form-row-2">
            <label>
              <span>Course</span>
              {courses.length > 0 ? (
                <select value={matCourseId} onChange={(e) => setMatCourseId(e.target.value)}>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              ) : (
                <select value={matCourseFallback} onChange={(e) => setMatCourseFallback(e.target.value)}>
                  {selectableCourseNames.map((title) => (
                    <option key={title} value={title}>{title}</option>
                  ))}
                </select>
              )}
            </label>
            <label>
              <span>Category</span>
              <select value={matCategory} onChange={(e) => setMatCategory(e.target.value)}>
                <option value="Notes">Notes</option>
                <option value="Assignment">Assignment</option>
                <option value="Lab Guide">Lab Guide</option>
                <option value="Syllabus">Syllabus</option>
              </select>
            </label>
          </div>
          <label>
            <span>Description (optional)</span>
            <textarea rows="2" value={matDesc} onChange={(e) => setMatDesc(e.target.value)} />
          </label>
          <label>
            <span>PDF / Document File {editingMaterialId ? '(optional to replace)' : ''}</span>
            <input type="file" accept=".pdf,application/pdf,.doc,.docx,.ppt,.pptx,.zip,image/*" required={!editingMaterialId} onChange={(e) => setMatFile(e.target.files?.[0] || null)} />
          </label>
          <button type="submit" className="btn-primary-blue">
            {editingMaterialId ? 'Save PDF Changes' : 'Upload PDF to Course'}
          </button>
        </form>
      ) : (
        <div className="portal-list-panel">
          {filteredMaterials.length === 0 ? (
            <p className="portal-empty">No study materials found. Click &quot;+ Add Course PDF&quot; to upload.</p>
          ) : viewMode === 'grid' ? (
            <div className="dash-fullpage-grid">
              {pagedMaterials.map((m) => (
                <article key={m.id} className="dash-item-card">
                  <div className="dash-item-body">
                    <span className="modal-badge">{m.category}</span>
                    <h4>{m.title}</h4>
                    <p>Course: <strong>{m.course}</strong></p>
                    {m.description && <p>{m.description}</p>}
                    <div className="admin-actions-row">
                      <a href={m.fileUrl} target="_blank" rel="noopener noreferrer" className="btn-action-view">Open</a>
                      <button
                        type="button"
                        className="btn-action-edit"
                        onClick={() => {
                          setEditingMaterialId(m.id)
                          setMatTitle(m.title)
                          setMatCategory(m.category)
                          setMatDesc(m.description || '')
                          if (m.courseId) setMatCourseId(m.courseId)
                          else setMatCourseFallback(m.course)
                          setFormOpen(true)
                        }}
                      >
                        Edit
                      </button>
                      <button type="button" className="btn-action-delete" onClick={() => onDeleteMaterial(m)}>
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
                    <th>Title</th>
                    <th>Course</th>
                    <th>Category</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedMaterials.map((m, idx) => (
                    <tr key={m.id}>
                      <td className="nowrap-cell"><strong>{(page - 1) * pageSize + idx + 1}</strong></td>
                      <td>
                        <strong>{m.title}</strong>
                        {m.description && (
                          <div className="table-subtext">{m.description}</div>
                        )}
                      </td>
                      <td>{m.course}</td>
                      <td>
                        <span className="modal-badge">{m.category}</span>
                      </td>
                      <td>
                        <div className="admin-actions-row">
                          <a
                            href={m.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-action-view"
                          >
                            Open
                          </a>
                          <button
                            type="button"
                            className="btn-action-edit"
                            onClick={() => {
                              setEditingMaterialId(m.id)
                              setMatTitle(m.title)
                              setMatCategory(m.category)
                              setMatDesc(m.description || '')
                              if (m.courseId) setMatCourseId(m.courseId)
                              else setMatCourseFallback(m.course)
                              setFormOpen(true)
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn-action-delete"
                            onClick={() => onDeleteMaterial(m)}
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
            totalItems={filteredMaterials.length}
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

export default AdminMaterialsTab
