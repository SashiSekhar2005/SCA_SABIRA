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

  const handleEditClick = (m) => {
    setEditingMaterialId(m.id)
    setMatTitle(m.title)
    setMatCategory(m.category)
    setMatDesc(m.description || '')
    if (m.courseId) setMatCourseId(m.courseId)
    else setMatCourseFallback(m.course)
    setFormOpen(true)
  }

  return (
    <div className="space-y-5">
      {/* Top Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0f214d] shadow-2xs outline-none transition-colors placeholder:text-slate-400 focus:border-[#1d4ed8] sm:max-w-sm"
          placeholder="Search PDFs by title or course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          {formOpen ? (
            <button
              type="button"
              aria-label="Close PDF form"
              title="Close"
              onClick={resetMaterialForm}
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
              <span>Add Course PDF</span>
            </button>
          )}
        </div>
      </div>

      {formOpen ? (
        <form
          className="w-full space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          onSubmit={handleSaveMaterial}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-lg font-extrabold text-[#0f214d]">
              {editingMaterialId ? 'Edit Study Material' : 'Upload Course PDF (Cloudinary)'}
            </h3>
            <button
              type="button"
              onClick={resetMaterialForm}
              className="text-xs font-bold text-slate-500 hover:text-rose-600"
            >
              Cancel
            </button>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Material Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Tally GST Notes Ch-1"
              value={matTitle}
              onChange={(e) => setMatTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Course</label>
              {courses.length > 0 ? (
                <select
                  value={matCourseId}
                  onChange={(e) => setMatCourseId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              ) : (
                <select
                  value={matCourseFallback}
                  onChange={(e) => setMatCourseFallback(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
                >
                  {selectableCourseNames.map((title) => (
                    <option key={title} value={title}>
                      {title}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Category</label>
              <select
                value={matCategory}
                onChange={(e) => setMatCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              >
                <option value="Notes">Notes</option>
                <option value="Assignment">Assignment</option>
                <option value="Lab Guide">Lab Guide</option>
                <option value="Syllabus">Syllabus</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
              Description (optional)
            </label>
            <textarea
              rows="2"
              value={matDesc}
              onChange={(e) => setMatDesc(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
              PDF / Document File {editingMaterialId ? '(optional to replace)' : ''}
            </label>
            <input
              type="file"
              accept=".pdf,application/pdf,.doc,.docx,.ppt,.pptx,.zip,image/*"
              required={!editingMaterialId}
              onChange={(e) => setMatFile(e.target.files?.[0] || null)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#1d4ed8]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#1e40af] sm:w-auto"
          >
            {editingMaterialId ? 'Save PDF Changes' : 'Upload PDF to Course'}
          </button>
        </form>
      ) : (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_20px_rgba(15,33,77,0.05)] sm:p-6">
          {filteredMaterials.length === 0 ? (
            <p className="py-8 text-center text-sm font-medium text-slate-500">
              No study materials found. Click &quot;+ Add Course PDF&quot; to upload.
            </p>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pagedMaterials.map((m) => (
                <article
                  key={m.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-4 transition-shadow hover:shadow-md"
                >
                  <div>
                    <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-[11px] font-bold text-[#1d4ed8]">
                      {m.category}
                    </span>
                    <h4 className="mt-2.5 text-base font-extrabold text-[#0f214d]">{m.title}</h4>
                    <p className="mt-1 text-xs text-slate-600">
                      Course: <strong className="text-[#0f214d]">{m.course}</strong>
                    </p>
                    {m.description && (
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                        {m.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3">
                    <a
                      href={m.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-[#0f214d] transition-colors hover:bg-slate-100"
                    >
                      Open
                    </a>
                    <button
                      type="button"
                      onClick={() => handleEditClick(m)}
                      className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteMaterial(m)}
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
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
                    <th className="px-4 py-3">Sl. No</th>
                    <th className="px-4 py-3">Title</th>
                    <th className="px-4 py-3">Course</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {pagedMaterials.map((m, idx) => (
                    <tr key={m.id} className="transition-colors hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 font-bold whitespace-nowrap text-[#0f214d]">
                        {(page - 1) * pageSize + idx + 1}
                      </td>
                      <td className="px-4 py-3.5">
                        <strong className="block font-extrabold text-[#0f214d]">{m.title}</strong>
                        {m.description && (
                          <span className="block text-xs text-slate-500">{m.description}</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 font-medium text-slate-700">{m.course}</td>
                      <td className="px-4 py-3.5">
                        <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-xs font-bold text-[#1d4ed8]">
                          {m.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={m.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-[#0f214d] transition-colors hover:bg-slate-100"
                          >
                            Open
                          </a>
                          <button
                            type="button"
                            onClick={() => handleEditClick(m)}
                            className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteMaterial(m)}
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
