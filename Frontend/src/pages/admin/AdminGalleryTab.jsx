import { PaginationBar, usePaginatedView, ViewToggleButtons } from '../../components/AdminListControls'

function AdminGalleryTab({
  searchTerm,
  setSearchTerm,
  formOpen,
  setFormOpen,
  resetGalleryForm,
  handleSaveGallery,
  editingGalleryId,
  setEditingGalleryId,
  galTitle,
  setGalTitle,
  galCategory,
  setGalCategory,
  galCaption,
  setGalCaption,
  setGalFile,
  filteredGallery,
  onDeleteGalleryPhoto,
}) {
  const {
    viewMode,
    setViewMode,
    pageSize,
    setPageSize,
    page,
    setPage,
    pagedItems: pagedGallery,
  } = usePaginatedView(filteredGallery, 'grid', 5)

  const handleEditClick = (p) => {
    setEditingGalleryId(p.id)
    setGalTitle(p.title)
    setGalCategory(p.category)
    setGalCaption(p.caption || '')
    setFormOpen(true)
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0f214d] shadow-2xs outline-none placeholder:text-slate-400 focus:border-[#1d4ed8] sm:max-w-sm"
          placeholder="Search gallery photos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          {formOpen ? (
            <button
              type="button"
              aria-label="Close gallery form"
              title="Close"
              onClick={resetGalleryForm}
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
              <span>Add Photo</span>
            </button>
          )}
        </div>
      </div>

      {formOpen ? (
        <form
          className="w-full space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          onSubmit={handleSaveGallery}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-lg font-extrabold text-[#0f214d]">
              {editingGalleryId ? 'Edit Gallery Photo' : 'Upload Gallery Photo'}
            </h3>
            <button
              type="button"
              onClick={resetGalleryForm}
              className="text-xs font-bold text-slate-500 hover:text-rose-600"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Photo Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Computer Lab Practical Batch"
                value={galTitle}
                onChange={(e) => setGalTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Category</label>
              <select
                value={galCategory}
                onChange={(e) => setGalCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              >
                <option value="Computer Lab">Computer Lab</option>
                <option value="Creative Studio">Creative Studio</option>
                <option value="Events">Events</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
              Caption (Optional)
            </label>
            <textarea
              rows="2"
              placeholder="Short caption..."
              value={galCaption}
              onChange={(e) => setGalCaption(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
              Photo {editingGalleryId ? '(optional to replace)' : '(JPG, PNG, WebP)'}
            </label>
            <input
              type="file"
              accept="image/*"
              required={!editingGalleryId}
              onChange={(e) => setGalFile(e.target.files?.[0] || null)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#1d4ed8]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#1e40af] sm:w-auto"
          >
            {editingGalleryId ? 'Save Photo Changes' : 'Upload Gallery Photo'}
          </button>
        </form>
      ) : (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_20px_rgba(15,33,77,0.05)] sm:p-6">
          {filteredGallery.length === 0 ? (
            <p className="py-8 text-center text-sm font-medium text-slate-500">
              No gallery photos found. Click &quot;+ Add Photo&quot; to upload.
            </p>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pagedGallery.map((p) => (
                <article
                  key={p.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 transition-shadow hover:shadow-md"
                >
                  <img src={p.imageUrl} alt={p.title} className="h-44 w-full object-cover" />
                  <div className="p-4">
                    <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-[11px] font-bold text-[#1d4ed8]">
                      {p.category}
                    </span>
                    <h4 className="mt-2 text-base font-extrabold text-[#0f214d]">{p.title}</h4>
                    {p.caption && (
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">{p.caption}</p>
                    )}
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3">
                      <button
                        type="button"
                        onClick={() => handleEditClick(p)}
                        className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteGalleryPhoto(p)}
                        className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-100"
                      >
                        Delete
                      </button>
                    </div>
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
                    <th className="px-4 py-3">Photo</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Caption</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {pagedGallery.map((p, idx) => (
                    <tr key={p.id} className="transition-colors hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 font-bold whitespace-nowrap text-[#0f214d]">
                        {(page - 1) * pageSize + idx + 1}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.imageUrl}
                            alt={p.title}
                            className="h-9 w-12 shrink-0 rounded-md object-cover"
                          />
                          <strong className="font-extrabold text-[#0f214d]">{p.title}</strong>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-xs font-bold text-[#1d4ed8]">
                          {p.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">{p.caption || '—'}</td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditClick(p)}
                            className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteGalleryPhoto(p)}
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
            totalItems={filteredGallery.length}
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

export default AdminGalleryTab
