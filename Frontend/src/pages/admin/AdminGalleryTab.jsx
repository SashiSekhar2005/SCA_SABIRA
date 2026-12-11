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

  return (
    <div className="dash-fullpage-section">
      <div className="dash-section-toolbar">
        <input
          type="search"
          className="crud-search-input"
          placeholder="Search gallery photos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="dash-toolbar-right-group">
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          <button
            type="button"
            className="btn-add-plus"
            onClick={() => {
              if (formOpen) resetGalleryForm()
              else setFormOpen(true)
            }}
          >
            <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
            <span>{formOpen ? 'Back to Gallery' : 'Add Photo'}</span>
          </button>
        </div>
      </div>

      {formOpen ? (
        <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSaveGallery}>
          <div className="crud-form-head">
            <h3>{editingGalleryId ? 'Edit Gallery Photo' : 'Upload Gallery Photo'}</h3>
            <button type="button" className="crud-cancel-link" onClick={resetGalleryForm}>
              Cancel
            </button>
          </div>
          <div className="crud-form-row-2">
            <label>
              <span>Photo Title</span>
              <input type="text" required placeholder="e.g. Computer Lab Practical Batch" value={galTitle} onChange={(e) => setGalTitle(e.target.value)} />
            </label>
            <label>
              <span>Category</span>
              <select value={galCategory} onChange={(e) => setGalCategory(e.target.value)}>
                <option value="Computer Lab">Computer Lab</option>
                <option value="Creative Studio">Creative Studio</option>
                <option value="Events">Events</option>
              </select>
            </label>
          </div>
          <label>
            <span>Caption (Optional)</span>
            <textarea rows="2" placeholder="Short caption..." value={galCaption} onChange={(e) => setGalCaption(e.target.value)} />
          </label>
          <label>
            <span>Photo {editingGalleryId ? '(optional to replace)' : '(JPG, PNG, WebP)'}</span>
            <input type="file" accept="image/*" required={!editingGalleryId} onChange={(e) => setGalFile(e.target.files?.[0] || null)} />
          </label>
          <button type="submit" className="btn-primary-blue">
            {editingGalleryId ? 'Save Photo Changes' : 'Upload Gallery Photo'}
          </button>
        </form>
      ) : (
        <div className="portal-list-panel">
          {filteredGallery.length === 0 ? (
            <p className="portal-empty">No gallery photos found. Click &quot;+ Add Photo&quot; to upload.</p>
          ) : viewMode === 'grid' ? (
            <div className="dash-fullpage-grid">
              {pagedGallery.map((p) => (
                <article key={p.id} className="dash-item-card">
                  <img src={p.imageUrl} alt={p.title} className="dash-item-cover" />
                  <div className="dash-item-body">
                    <span className="modal-badge">{p.category}</span>
                    <h4>{p.title}</h4>
                    {p.caption && <p>{p.caption}</p>}
                    <div className="admin-actions-row">
                      <button
                        type="button"
                        className="btn-action-edit"
                        onClick={() => {
                          setEditingGalleryId(p.id)
                          setGalTitle(p.title)
                          setGalCategory(p.category)
                          setGalCaption(p.caption || '')
                          setFormOpen(true)
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-action-delete"
                        onClick={() => onDeleteGalleryPhoto(p)}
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
                    <th>Photo</th>
                    <th>Category</th>
                    <th>Caption</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedGallery.map((p, idx) => (
                    <tr key={p.id}>
                      <td className="nowrap-cell"><strong>{(page - 1) * pageSize + idx + 1}</strong></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <img src={p.imageUrl} alt={p.title} style={{ width: '48px', height: '36px', borderRadius: '6px', objectFit: 'cover' }} />
                          <strong>{p.title}</strong>
                        </div>
                      </td>
                      <td><span className="modal-badge">{p.category}</span></td>
                      <td>{p.caption || '—'}</td>
                      <td>
                        <div className="admin-actions-row">
                          <button
                            type="button"
                            className="btn-action-edit"
                            onClick={() => {
                              setEditingGalleryId(p.id)
                              setGalTitle(p.title)
                              setGalCategory(p.category)
                              setGalCaption(p.caption || '')
                              setFormOpen(true)
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn-action-delete"
                            onClick={() => onDeleteGalleryPhoto(p)}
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
