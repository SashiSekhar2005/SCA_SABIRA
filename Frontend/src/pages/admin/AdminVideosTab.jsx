import { PaginationBar, usePaginatedView, ViewToggleButtons } from '../../components/AdminListControls'

function AdminVideosTab({
  videoListTab,
  setVideoListTab,
  vidSourceType,
  setVidSourceType,
  filteredVideos,
  searchTerm,
  setSearchTerm,
  formOpen,
  setFormOpen,
  resetVideoForm,
  handleSaveVideo,
  editingVideoId,
  setEditingVideoId,
  vidTitle,
  setVidTitle,
  vidSection,
  setVidSection,
  vidCategory,
  setVidCategory,
  vidCourse,
  setVidCourse,
  vidYoutubeUrl,
  setVidYoutubeUrl,
  setVidFile,
  setVidThumbFile,
  videoUploading,
  onDeleteVideo,
}) {
  const activeTabVideos = filteredVideos.filter((v) =>
    videoListTab === 'youtube' ? v.sourceType === 'youtube' : v.sourceType !== 'youtube'
  )
  const {
    viewMode,
    setViewMode,
    pageSize,
    setPageSize,
    page,
    setPage,
    pagedItems: pagedVideos,
  } = usePaginatedView(activeTabVideos, 'grid', 5)

  const handleEditClick = (v) => {
    setEditingVideoId(v.id)
    setVidSourceType(v.sourceType || 'cloudinary')
    setVidTitle(v.title)
    setVidSection(v.section)
    setVidCategory(v.category || 'Creative Studio')
    setVidCourse(v.course || '')
    setVidYoutubeUrl(v.youtubeUrl || '')
    setFormOpen(true)
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setVideoListTab('youtube')
              setVidSourceType('youtube')
            }}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              videoListTab === 'youtube'
                ? 'bg-[#0f214d] text-white shadow-2xs'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            YouTube Videos ({filteredVideos.filter((v) => v.sourceType === 'youtube').length})
          </button>
          <button
            type="button"
            onClick={() => {
              setVideoListTab('cloudinary')
              setVidSourceType('cloudinary')
            }}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              videoListTab === 'cloudinary'
                ? 'bg-[#0f214d] text-white shadow-2xs'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            Uploaded Videos ({filteredVideos.filter((v) => v.sourceType !== 'youtube').length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="search"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-[#0f214d] shadow-2xs outline-none placeholder:text-slate-400 focus:border-[#1d4ed8] sm:w-56"
            placeholder="Search videos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          {formOpen ? (
            <button
              type="button"
              aria-label="Close video form"
              title="Close"
              onClick={resetVideoForm}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rose-200 bg-white text-base font-extrabold text-rose-600 shadow-xs transition-all duration-200 hover:rotate-90 hover:border-rose-500 hover:bg-rose-600 hover:text-white"
            >
              ✕
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setVidSourceType(videoListTab)
                setFormOpen(true)
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0B4EA2] to-[#1d4ed8] px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-blue-900/15 transition-all hover:-translate-y-0.5 hover:shadow-lg sm:text-sm"
            >
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-xs font-black text-white"
                aria-hidden="true"
              >
                +
              </span>
              <span>{videoListTab === 'youtube' ? 'Add YouTube Video' : 'Upload Video'}</span>
            </button>
          )}
        </div>
      </div>

      {formOpen ? (
        <form
          className="w-full space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          onSubmit={handleSaveVideo}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-lg font-extrabold text-[#0f214d]">
              {editingVideoId
                ? 'Edit Video'
                : vidSourceType === 'youtube'
                  ? 'Add YouTube Video'
                  : 'Upload Video (Cloudinary)'}
            </h3>
            <button
              type="button"
              onClick={resetVideoForm}
              className="text-xs font-bold text-slate-500 hover:text-rose-600"
            >
              Cancel
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setVidSourceType('youtube')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                vidSourceType === 'youtube'
                  ? 'bg-[#0f214d] text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              YouTube Video URL
            </button>
            <button
              type="button"
              onClick={() => setVidSourceType('cloudinary')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                vidSourceType === 'cloudinary'
                  ? 'bg-[#0f214d] text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              Upload File (Cloudinary)
            </button>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Video Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Weekly Studio Vlog"
              value={vidTitle}
              onChange={(e) => setVidTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Section</label>
              <select
                value={vidSection}
                onChange={(e) => setVidSection(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              >
                <option value="Studio">Creative Studio</option>
                <option value="Academy">Academy Lecture</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Category</label>
              <input
                type="text"
                value={vidCategory}
                onChange={(e) => setVidCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
              Course (for Academy Lectures)
            </label>
            <input
              type="text"
              placeholder="Optional"
              value={vidCourse}
              onChange={(e) => setVidCourse(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
            />
          </div>

          {vidSourceType === 'youtube' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                  YouTube Video Link
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={vidYoutubeUrl}
                  onChange={(e) => setVidYoutubeUrl(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                  Custom Thumbnail (optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setVidThumbFile(e.target.files?.[0] || null)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#1d4ed8]"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                  Video File {editingVideoId ? '(optional to replace)' : '(MP4, WebM, MOV)'}
                </label>
                <input
                  type="file"
                  accept="video/*"
                  required={!editingVideoId}
                  onChange={(e) => setVidFile(e.target.files?.[0] || null)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#1d4ed8]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                  Thumbnail Image {editingVideoId ? '(optional)' : '(Required)'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  required={!editingVideoId}
                  onChange={(e) => setVidThumbFile(e.target.files?.[0] || null)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#1d4ed8]"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={videoUploading}
            className="w-full rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#1e40af] disabled:opacity-60 sm:w-auto"
          >
            {videoUploading
              ? 'Uploading to Cloudinary...'
              : editingVideoId
                ? 'Save Video Changes'
                : 'Publish Video'}
          </button>
        </form>
      ) : (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_20px_rgba(15,33,77,0.05)] sm:p-6">
          {activeTabVideos.length === 0 ? (
            <p className="py-8 text-center text-sm font-medium text-slate-500">
              No {videoListTab === 'youtube' ? 'YouTube' : 'uploaded'} videos yet. Click the + button to add one.
            </p>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pagedVideos.map((v) => {
                const thumbSrc =
                  v.thumbnailUrl ||
                  (v.videoUrl ? v.videoUrl.replace(/\.[^/.]+$/, '.jpg') : '')
                return (
                  <article
                    key={v.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 transition-shadow hover:shadow-md"
                  >
                    <div className="relative bg-[#0f214d]">
                      {thumbSrc ? (
                        <img src={thumbSrc} alt={v.title} className="h-44 w-full object-cover" />
                      ) : (
                        <div className="flex h-44 w-full items-center justify-center text-xs font-bold text-slate-300">
                          Video Preview
                        </div>
                      )}
                      <span
                        className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0f214d]/85 text-white shadow-md"
                        aria-label="Video"
                      >
                        ▶
                      </span>
                    </div>
                    <div className="p-4">
                      <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-[11px] font-bold text-[#1d4ed8]">
                        {v.sourceType === 'youtube' ? 'YouTube' : 'Cloudinary'} · {v.section}
                      </span>
                      <h4 className="mt-2 text-base font-extrabold text-[#0f214d]">{v.title}</h4>
                      <p className="mt-1 text-xs text-slate-500">
                        {v.category}
                        {v.course ? ` · ${v.course}` : ''}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3">
                        <button
                          type="button"
                          onClick={() => handleEditClick(v)}
                          className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteVideo(v)}
                          className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-100"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
                    <th className="px-4 py-3">Sl. No</th>
                    <th className="px-4 py-3">Video</th>
                    <th className="px-4 py-3">Section</th>
                    <th className="px-4 py-3">Category / Course</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {pagedVideos.map((v, idx) => {
                    const thumbSrc =
                      v.thumbnailUrl ||
                      (v.videoUrl ? v.videoUrl.replace(/\.[^/.]+$/, '.jpg') : '')
                    return (
                      <tr key={v.id} className="transition-colors hover:bg-slate-50/70">
                        <td className="px-4 py-3.5 font-bold whitespace-nowrap text-[#0f214d]">
                          {(page - 1) * pageSize + idx + 1}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            {thumbSrc && (
                              <img
                                src={thumbSrc}
                                alt={v.title}
                                className="h-9 w-12 shrink-0 rounded-md object-cover"
                              />
                            )}
                            <strong className="font-extrabold text-[#0f214d]">{v.title}</strong>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-xs font-bold text-[#1d4ed8]">
                            {v.section}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-slate-600">
                          {v.category}
                          {v.course ? ` · ${v.course}` : ''}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditClick(v)}
                              className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteVideo(v)}
                              className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-100"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
          <PaginationBar
            totalItems={activeTabVideos.length}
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

export default AdminVideosTab
