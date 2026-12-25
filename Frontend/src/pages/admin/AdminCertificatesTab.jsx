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

  const handleEditClick = (c) => {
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
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0f214d] shadow-2xs outline-none placeholder:text-slate-400 focus:border-[#1d4ed8] sm:max-w-sm"
          placeholder="Search certificates by ID, student name, course, or cert no..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          {formOpen ? (
            <button
              type="button"
              aria-label="Close certificate form"
              title="Close"
              onClick={resetCertForm}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rose-200 bg-white text-base font-extrabold text-rose-600 shadow-xs transition-all duration-200 hover:rotate-90 hover:border-rose-500 hover:bg-rose-600 hover:text-white"
            >
              ✕
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0B4EA2] to-[#1d4ed8] px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-blue-900/15 transition-all hover:-translate-y-0.5 hover:shadow-lg sm:text-sm"
            >
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-xs font-black text-white"
                aria-hidden="true"
              >
                +
              </span>
              <span>Add Certificate</span>
            </button>
          )}
        </div>
      </div>

      {formOpen ? (
        <form
          className="w-full space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          onSubmit={handleSaveCertificate}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-lg font-extrabold text-[#0f214d]">
              {editingCertId ? 'Edit Student Certificate' : 'Issue & Upload Certificate'}
            </h3>
            <button
              type="button"
              onClick={resetCertForm}
              className="text-xs font-bold text-slate-500 hover:text-rose-600"
            >
              Cancel
            </button>
          </div>

          {students.length > 0 && (
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Quick-Fill from Registered Student (Optional)
              </label>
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
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              >
                <option value="">-- Select registered student to auto-fill --</option>
                {students.map((s) => (
                  <option key={s.id} value={s.studentId}>
                    {s.studentId} — {s.name} ({s.course})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Student ID</label>
              <input
                type="text"
                required
                placeholder="e.g. SCA-2026-0001"
                value={certStudentId}
                onChange={(e) => setCertStudentId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Student Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Enter student full name"
                value={certStudentName}
                onChange={(e) => setCertStudentName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Course</label>
              <select
                value={certCourse}
                onChange={(e) => setCertCourse(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              >
                {selectableCourseNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Certificate Number (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. SCA-CERT-2026-0001"
                value={certNo}
                onChange={(e) => setCertNo(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Grade / Result</label>
              <input
                type="text"
                placeholder="e.g. A+ / Distinction"
                value={certGrade}
                onChange={(e) => setCertGrade(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Issue Date</label>
              <input
                type="date"
                value={certIssueDate}
                onChange={(e) => setCertIssueDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
              Remarks (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Completed with 94% practical score"
              value={certRemarks}
              onChange={(e) => setCertRemarks(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
              Certificate File {editingCertId ? '(optional to replace)' : '(PDF, JPG, PNG, WebP)'}
            </label>
            <input
              type="file"
              accept=".pdf,application/pdf,image/*"
              required={!editingCertId}
              onChange={(e) => setCertFile(e.target.files?.[0] || null)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#1d4ed8]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#1e40af] sm:w-auto"
          >
            {editingCertId ? 'Save Certificate Changes' : 'Upload & Issue Certificate'}
          </button>
        </form>
      ) : (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_20px_rgba(15,33,77,0.05)] sm:p-6">
          {filteredCertificates.length === 0 ? (
            <p className="py-8 text-center text-sm font-medium text-slate-500">
              No certificates issued yet. Click &quot;+ Add Certificate&quot; to upload one.
            </p>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pagedCertificates.map((c) => (
                <article
                  key={c.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-4 transition-shadow hover:shadow-md"
                >
                  <div>
                    <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-[11px] font-bold text-[#1d4ed8]">
                      {c.certificateNo}
                    </span>
                    <h4 className="mt-2.5 text-base font-extrabold text-[#0f214d]">
                      {c.studentName}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600">
                      {c.studentId} · <strong className="text-[#0f214d]">{c.course}</strong>
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Grade: {c.grade || 'A+'} ·{' '}
                      {c.issueDate ? String(c.issueDate).slice(0, 10) : '-'}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3">
                    <a
                      href={c.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-[#0f214d] transition-colors hover:bg-slate-100"
                    >
                      Open
                    </a>
                    <button
                      type="button"
                      onClick={() => handleEditClick(c)}
                      className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCertificate(c)}
                      className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-100"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
                    <th className="px-4 py-3">Sl. No</th>
                    <th className="px-4 py-3">Cert No</th>
                    <th className="px-4 py-3">Student ID</th>
                    <th className="px-4 py-3">Student Name</th>
                    <th className="px-4 py-3">Course</th>
                    <th className="px-4 py-3">Grade</th>
                    <th className="px-4 py-3">Issue Date</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {pagedCertificates.map((c, idx) => (
                    <tr key={c.id} className="transition-colors hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 font-bold whitespace-nowrap text-[#0f214d]">
                        {(page - 1) * pageSize + idx + 1}
                      </td>
                      <td className="px-4 py-3.5 font-extrabold text-[#0f214d]">
                        {c.certificateNo}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">{c.studentId}</td>
                      <td className="px-4 py-3.5 font-bold text-[#0f214d]">{c.studentName}</td>
                      <td className="px-4 py-3.5 text-slate-700">{c.course}</td>
                      <td className="px-4 py-3.5 text-slate-700">{c.grade || 'A+'}</td>
                      <td className="px-4 py-3.5 text-slate-600">
                        {c.issueDate ? String(c.issueDate).slice(0, 10) : '-'}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={c.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-[#0f214d] transition-colors hover:bg-slate-100"
                          >
                            Open
                          </a>
                          <button
                            type="button"
                            onClick={() => handleEditClick(c)}
                            className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteCertificate(c)}
                            className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-100"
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
