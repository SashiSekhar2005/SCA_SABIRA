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

  return (
    <div className="dash-fullpage-section">
      <div className="dash-section-toolbar">
        <div className="category-tabs" style={{ marginBottom: 0 }}>
          <button
            type="button"
            className={`category-tab ${videoListTab === 'youtube' ? 'is-active' : ''}`}
            onClick={() => {
              setVideoListTab('youtube')
              setVidSourceType('youtube')
            }}
          >
            YouTube Videos ({filteredVideos.filter((v) => v.sourceType === 'youtube').length})
          </button>
          <button
            type="button"
            className={`category-tab ${videoListTab === 'cloudinary' ? 'is-active' : ''}`}
            onClick={() => {
              setVideoListTab('cloudinary')
              setVidSourceType('cloudinary')
            }}
          >
            Uploaded Videos ({filteredVideos.filter((v) => v.sourceType !== 'youtube').length})
          </button>
        </div>

        <div className="admin-actions-row">
          <input
            type="search"
            className="crud-search-input"
            placeholder="Search videos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          <button
            type="button"
            className="btn-add-plus"
            onClick={() => {
              if (formOpen) {
                resetVideoForm()
              } else {
                setVidSourceType(videoListTab)
                setFormOpen(true)
              }
            }}
          >
            <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
            <span>
              {formOpen
                ? 'Back to Videos'
                : videoListTab === 'youtube'
                  ? 'Add YouTube Video'
                  : 'Upload Video'}
            </span>
          </button>
        </div>
      </div>

      {formOpen ? (
        <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSaveVideo}>
          <div className="crud-form-head">
            <h3>
              {editingVideoId
                ? 'Edit Video'
                : vidSourceType === 'youtube'
                  ? 'Add YouTube Video'
                  : 'Upload Video (Cloudinary)'}
            </h3>
            <button type="button" className="crud-cancel-link" onClick={resetVideoForm}>
              Cancel
            </button>
          </div>

          <div className="category-tabs" style={{ marginBottom: '4px' }}>
            <button
              type="button"
              className={`category-tab ${vidSourceType === 'youtube' ? 'is-active' : ''}`}
              onClick={() => setVidSourceType('youtube')}
            >
              YouTube Video URL
            </button>
            <button
              type="button"
              className={`category-tab ${vidSourceType === 'cloudinary' ? 'is-active' : ''}`}
              onClick={() => setVidSourceType('cloudinary')}
            >
              Upload File (Cloudinary)
            </button>
          </div>

          <label>
            <span>Video Title</span>
            <input type="text" required placeholder="e.g. Weekly Studio Vlog" value={vidTitle} onChange={(e) => setVidTitle(e.target.value)} />
          </label>
          <div className="crud-form-row-2">
            <label>
              <span>Section</span>
              <select value={vidSection} onChange={(e) => setVidSection(e.target.value)}>
                <option value="Studio">Creative Studio</option>
                <option value="Academy">Academy Lecture</option>
              </select>
            </label>
            <label>
              <span>Category</span>
              <input type="text" value={vidCategory} onChange={(e) => setVidCategory(e.target.value)} />
            </label>
          </div>
          <label>
            <span>Course (for Academy Lectures)</span>
            <input type="text" placeholder="Optional" value={vidCourse} onChange={(e) => setVidCourse(e.target.value)} />
          </label>

          {vidSourceType === 'youtube' ? (
            <div className="crud-form-row-2">
              <label>
                <span>YouTube Video Link</span>
                <input
                  type="url"
                  required
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={vidYoutubeUrl}
                  onChange={(e) => setVidYoutubeUrl(e.target.value)}
                />
              </label>
              <label>
                <span>Custom Thumbnail (optional, auto from YouTube)</span>
                <input type="file" accept="image/*" onChange={(e) => setVidThumbFile(e.target.files?.[0] || null)} />
              </label>
            </div>
          ) : (
            <div className="crud-form-row-2">
              <label>
                <span>Video File {editingVideoId ? '(optional to replace)' : '(MP4, WebM, MOV)'}</span>
                <input type="file" accept="video/*" required={!editingVideoId} onChange={(e) => setVidFile(e.target.files?.[0] || null)} />
              </label>
              <label>
                <span>Video Thumbnail Image {editingVideoId ? '(optional)' : '(Required to publish)'}</span>
                <input type="file" accept="image/*" required={!editingVideoId} onChange={(e) => setVidThumbFile(e.target.files?.[0] || null)} />
              </label>
            </div>
          )}

          <button type="submit" className="btn-primary-blue" disabled={videoUploading}>
            {videoUploading
              ? 'Uploading to Cloudinary...'
              : editingVideoId
                ? 'Save Video Changes'
                : 'Publish Video'}
          </button>
        </form>
      ) : (
        <div className="portal-list-panel">
          {activeTabVideos.length === 0 ? (
            <p className="portal-empty">
              No {videoListTab === 'youtube' ? 'YouTube' : 'uploaded'} videos yet. Click the + button to add one.
            </p>
          ) : viewMode === 'grid' ? (
            <div className="dash-fullpage-grid">
              {pagedVideos.map((v) => {
                  const thumbSrc =
                    v.thumbnailUrl ||
                    (v.videoUrl ? v.videoUrl.replace(/\.[^/.]+$/, '.jpg') : '')
                  return (
                    <article key={v.id} className="dash-item-card">
                      <div className="admin-video-thumb-wrap">
                        {thumbSrc ? (
                          <img src={thumbSrc} alt={v.title} className="dash-item-cover" />
                        ) : (
                          <div className="admin-video-placeholder">Video Preview</div>
                        )}
                        <span className="admin-video-icon-badge" aria-label="Video">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <polygon points="7 4 20 12 7 20 7 4" />
                          </svg>
                        </span>
                      </div>
                      <div className="dash-item-body">
                        <span className="modal-badge">
                          {v.sourceType === 'youtube' ? 'YouTube' : 'Cloudinary'} · {v.section}
                        </span>
                        <h4>{v.title}</h4>
                        <p>{v.category}{v.course ? ` · ${v.course}` : ''}</p>
                        <div className="admin-actions-row">
                          <button
                            type="button"
                            className="btn-action-edit"
                            onClick={() => {
                              setEditingVideoId(v.id)
                              setVidSourceType(v.sourceType || 'cloudinary')
                              setVidTitle(v.title)
                              setVidSection(v.section)
                              setVidCategory(v.category || 'Creative Studio')
                              setVidCourse(v.course || '')
                              setVidYoutubeUrl(v.youtubeUrl || '')
                              setFormOpen(true)
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn-action-delete"
                            onClick={() => onDeleteVideo(v)}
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
            <div className="admin-table-wrap">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Sl. No</th>
                    <th>Video</th>
                    <th>Section</th>
                    <th>Category / Course</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedVideos.map((v, idx) => {
                    const thumbSrc =
                      v.thumbnailUrl ||
                      (v.videoUrl ? v.videoUrl.replace(/\.[^/.]+$/, '.jpg') : '')
                    return (
                      <tr key={v.id}>
                        <td className="nowrap-cell"><strong>{(page - 1) * pageSize + idx + 1}</strong></td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {thumbSrc && (
                              <img src={thumbSrc} alt={v.title} style={{ width: '48px', height: '34px', borderRadius: '6px', objectFit: 'cover' }} />
                            )}
                            <strong>{v.title}</strong>
                          </div>
                        </td>
                        <td><span className="modal-badge">{v.section}</span></td>
                        <td>{v.category}{v.course ? ` · ${v.course}` : ''}</td>
                        <td>
                          <div className="admin-actions-row">
                            <button
                              type="button"
                              className="btn-action-edit"
                              onClick={() => {
                                setEditingVideoId(v.id)
                                setVidSourceType(v.sourceType || 'cloudinary')
                                setVidTitle(v.title)
                                setVidSection(v.section)
                                setVidCategory(v.category || 'Creative Studio')
                                setVidCourse(v.course || '')
                                setVidYoutubeUrl(v.youtubeUrl || '')
                                setFormOpen(true)
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn-action-delete"
                              onClick={() => onDeleteVideo(v)}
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
