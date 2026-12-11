import { PaginationBar, usePaginatedView, ViewToggleButtons } from '../../components/AdminListControls'

function AdminCertificatesTab({
  searchTerm,
  setSearchTerm,
  formOpen,
  setFormOpen,
  resetCertForm,
  handleSaveCertificate,
  editingCertId,
  setEditingCertId,
  students,
  certStudentId,
  setCertStudentId,
  certStudentName,
  setCertStudentName,
  certCourse,
  setCertCourse,
  selectableCourseNames,
  certNo,
  setCertNo,
  certGrade,
  setCertGrade,
  certIssueDate,
  setCertIssueDate,
  certRemarks,
  setCertRemarks,
  setCertFile,
  filteredCertificates,
  onDeleteCertificate,
}) {
  const {
    viewMode,
    setViewMode,
    pageSize,
    setPageSize,
    page,
    setPage,
    pagedItems: pagedCertificates,
  } = usePaginatedView(filteredCertificates, 'list', 5)

  return (
    <div className="dash-fullpage-section">
      <div className="dash-section-toolbar">
        <input
          type="search"
          className="crud-search-input"
          placeholder="Search certificates by ID, student name, course, or cert no..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="dash-toolbar-right-group">
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          <button
            type="button"
            className="btn-add-plus"
            onClick={() => {
              if (formOpen) resetCertForm()
              else setFormOpen(true)
            }}
          >
            <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
            <span>{formOpen ? 'Back to Certificates' : 'Add Certificate'}</span>
          </button>
        </div>
      </div>

      {formOpen ? (
        <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSaveCertificate}>
          <div className="crud-form-head">
            <h3>{editingCertId ? 'Edit Student Certificate' : 'Issue & Upload Certificate'}</h3>
            <button type="button" className="crud-cancel-link" onClick={resetCertForm}>
              Cancel
            </button>
          </div>
          {students.length > 0 && (
            <label>
              <span>Quick-Fill from Registered Student (Optional)</span>
              <select
                value=""
                onChange={(e) => {
                  const selected = students.find((s) => s.studentId === e.target.value)
                  if (selected) {
                    setCertStudentId(selected.studentId)
                    setCertStudentName(selected.name)
                    setCertCourse(selected.course)
                  }
                }}
              >
                <option value="">-- Select registered student to auto-fill --</option>
                {students.map((s) => (
                  <option key={s.id} value={s.studentId}>
                    {s.studentId} — {s.name} ({s.course})
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="crud-form-row-2">
            <label>
              <span>Student ID</span>
              <input
                type="text"
                required
                placeholder="e.g. SCA-2026-0001"
                value={certStudentId}
                onChange={(e) => setCertStudentId(e.target.value)}
              />
            </label>
            <label>
              <span>Student Full Name</span>
              <input
                type="text"
                required
                placeholder="Enter student full name"
                value={certStudentName}
                onChange={(e) => setCertStudentName(e.target.value)}
              />
            </label>
          </div>
          <div className="crud-form-row-2">
            <label>
              <span>Course</span>
              <select value={certCourse} onChange={(e) => setCertCourse(e.target.value)}>
                {selectableCourseNames.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Certificate Number (Optional — auto-generated if blank)</span>
              <input
                type="text"
                placeholder="e.g. SCA-CERT-2026-0001"
                value={certNo}
                onChange={(e) => setCertNo(e.target.value)}
              />
            </label>
          </div>
          <div className="crud-form-row-2">
            <label>
              <span>Grade / Result</span>
              <input
                type="text"
                placeholder="e.g. A+ / Distinction"
                value={certGrade}
                onChange={(e) => setCertGrade(e.target.value)}
              />
            </label>
            <label>
              <span>Issue Date</span>
              <input
                type="date"
                value={certIssueDate}
                onChange={(e) => setCertIssueDate(e.target.value)}
              />
            </label>
          </div>
          <label>
            <span>Remarks (Optional)</span>
            <input
              type="text"
              placeholder="e.g. Completed with 94% practical score"
              value={certRemarks}
              onChange={(e) => setCertRemarks(e.target.value)}
            />
          </label>
          <label>
            <span>Certificate File {editingCertId ? '(optional to replace)' : '(PDF, JPG, PNG, WebP)'}</span>
            <input
              type="file"
              accept=".pdf,application/pdf,image/*"
              required={!editingCertId}
              onChange={(e) => setCertFile(e.target.files?.[0] || null)}
            />
          </label>
          <button type="submit" className="btn-primary-blue">
            {editingCertId ? 'Save Certificate Changes' : 'Upload & Issue Certificate'}
          </button>
        </form>
      ) : (
        <div className="portal-list-panel">
          {filteredCertificates.length === 0 ? (
            <p className="portal-empty">No certificates issued yet. Click &quot;+ Add Certificate&quot; to upload one.</p>
          ) : viewMode === 'grid' ? (
            <div className="dash-fullpage-grid">
              {pagedCertificates.map((c) => (
                <article key={c.id} className="dash-item-card">
                  <div className="dash-item-body">
                    <span className="modal-badge">{c.certificateNo}</span>
                    <h4>{c.studentName}</h4>
                    <p>{c.studentId} · <strong>{c.course}</strong></p>
                    <p>Grade: {c.grade || 'A+'} · {c.issueDate ? String(c.issueDate).slice(0, 10) : '-'}</p>
                    <div className="admin-actions-row">
                      <a href={c.fileUrl} target="_blank" rel="noopener noreferrer" className="btn-action-open">Open</a>
                      <button
                        type="button"
                        className="btn-action-edit"
                        onClick={() => {
                          setEditingCertId(c.id)
                          setCertNo(c.certificateNo || '')
                          setCertStudentId(c.studentId || '')
                          setCertStudentName(c.studentName || '')
                          setCertCourse(c.course || selectableCourseNames[0])
                          setCertGrade(c.grade || 'A+')
                          setCertIssueDate(c.issueDate ? String(c.issueDate).slice(0, 10) : '')
                          setCertRemarks(c.remarks || '')
                          setCertFile(null)
                          setFormOpen(true)
                        }}
                      >
                        Edit
                      </button>
                      <button type="button" className="btn-action-delete" onClick={() => onDeleteCertificate(c)}>Delete</button>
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
                    <th>Cert No</th>
                    <th>Student ID</th>
                    <th>Student Name</th>
                    <th>Course</th>
                    <th>Grade</th>
                    <th>Issue Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedCertificates.map((c, idx) => (
                    <tr key={c.id}>
                      <td className="nowrap-cell"><strong>{(page - 1) * pageSize + idx + 1}</strong></td>
                      <td><strong>{c.certificateNo}</strong></td>
                      <td>{c.studentId}</td>
                      <td>{c.studentName}</td>
                      <td>{c.course}</td>
                      <td>{c.grade || 'A+'}</td>
                      <td>{c.issueDate ? String(c.issueDate).slice(0, 10) : '-'}</td>
                      <td>
                        <div className="admin-actions-row">
                          <a
                            href={c.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-action-open"
                          >
                            Open
                          </a>
                          <button
                            type="button"
                            className="btn-action-edit"
                            onClick={() => {
                              setEditingCertId(c.id)
                              setCertNo(c.certificateNo || '')
                              setCertStudentId(c.studentId || '')
                              setCertStudentName(c.studentName || '')
                              setCertCourse(c.course || selectableCourseNames[0])
                              setCertGrade(c.grade || 'A+')
                              setCertIssueDate(c.issueDate ? String(c.issueDate).slice(0, 10) : '')
                              setCertRemarks(c.remarks || '')
                              setCertFile(null)
                              setFormOpen(true)
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn-action-delete"
                            onClick={() => onDeleteCertificate(c)}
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
            totalItems={filteredCertificates.length}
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

export default AdminCertificatesTab
