import { useState } from 'react'
import { PaginationBar, usePaginatedView, ViewToggleButtons } from '../../components/AdminListControls'
import NotificationPopup from '../../components/NotificationPopup'

function toDatetimeLocalValue(isoString) {
  if (!isoString) return ''
  const d = new Date(isoString)
  if (Number.isNaN(d.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function getScheduleStatus(n) {
  if (!n.isActive) return { label: 'OFF', className: 'is-off' }
  const now = new Date()
  if (n.startAt && new Date(n.startAt) > now) {
    return { label: 'Scheduled', className: 'is-scheduled' }
  }
  if (n.endAt && new Date(n.endAt) < now) {
    return { label: 'Expired', className: 'is-expired' }
  }
  return { label: 'Live (ON)', className: 'is-live' }
}

function formatDateTime(isoString) {
  if (!isoString) return 'Anytime'
  const d = new Date(isoString)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function AdminNotificationsTab({
  searchTerm,
  setSearchTerm,
  formOpen,
  setFormOpen,
  resetNotificationForm,
  handleSaveNotification,
  editingNotifId,
  setEditingNotifId,
  notifTitle,
  setNotifTitle,
  notifSection,
  setNotifSection,
  notifCourseOrBatch,
  setNotifCourseOrBatch,
  selectableCourseNames,
  notifDetails,
  setNotifDetails,
  notifIsActive,
  setNotifIsActive,
  notifStartAt,
  setNotifStartAt,
  notifEndAt,
  setNotifEndAt,
  notifDuration,
  setNotifDuration,
  notifDelay,
  setNotifDelay,
  notifCtaText,
  setNotifCtaText,
  notifCtaLink,
  setNotifCtaLink,
  notifExistingImageUrl,
  setNotifExistingImageUrl,
  notifRemoveImage,
  setNotifRemoveImage,
  setNotifFile,
  filteredNotifications,
  onToggleNotificationStatus,
  onDeleteNotification,
}) {
  const [previewNotif, setPreviewNotif] = useState(null)
  const {
    viewMode,
    setViewMode,
    pageSize,
    setPageSize,
    page,
    setPage,
    pagedItems: pagedNotifications,
  } = usePaginatedView(filteredNotifications, 'grid', 5)

  return (
    <div className="dash-fullpage-section">
      {previewNotif && (
        <NotificationPopup
          notification={previewNotif}
          onClose={() => setPreviewNotif(null)}
          isPreview
        />
      )}

      <div className="dash-section-toolbar">
        <input
          type="search"
          className="crud-search-input"
          placeholder="Search notifications by title, batch, or course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="dash-toolbar-right-group">
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          <button
            type="button"
            className="btn-add-plus"
            onClick={() => {
              if (formOpen) resetNotificationForm()
              else setFormOpen(true)
            }}
          >
            <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
            <span>{formOpen ? 'Back to Notifications' : 'Add Notification'}</span>
          </button>
        </div>
      </div>

      {formOpen ? (
        <form
          className="contact-form-card enquiry-form dash-fullpage-form"
          onSubmit={handleSaveNotification}
        >
          <div className="crud-form-head">
            <h3>{editingNotifId ? 'Edit Popup Notification' : 'Create Popup Notification'}</h3>
            <button
              type="button"
              className="crud-cancel-link"
              onClick={resetNotificationForm}
            >
              Cancel
            </button>
          </div>

          <div className="crud-form-row-2">
            <label>
              <span>Notification Title</span>
              <input
                type="text"
                required
                placeholder="e.g. New ADCA Morning Batch Starting Soon!"
                value={notifTitle}
                onChange={(e) => setNotifTitle(e.target.value)}
              />
            </label>
            <label>
              <span>Section Type</span>
              <select
                value={notifSection}
                onChange={(e) => setNotifSection(e.target.value)}
              >
                <option value="Batch">Batch</option>
                <option value="Course">Course</option>
                <option value="General">General</option>
              </select>
            </label>
          </div>

          <label>
            <span>Course / Batch Name (Optional)</span>
            <input
              type="text"
              list="notif-course-suggestions"
              placeholder="e.g. DCA / Morning 9 AM Batch"
              value={notifCourseOrBatch}
              onChange={(e) => setNotifCourseOrBatch(e.target.value)}
            />
            <datalist id="notif-course-suggestions">
              {selectableCourseNames.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </label>

          <label>
            <span>Batch / Course Details</span>
            <textarea
              rows="3"
              placeholder="Enter batch timings, course highlights, admission dates, or offer details..."
              value={notifDetails}
              onChange={(e) => setNotifDetails(e.target.value)}
            />
          </label>

          <div className="crud-form-row-2">
            <label>
              <span>Start Date &amp; Time (Optional Schedule)</span>
              <input
                type="datetime-local"
                value={notifStartAt}
                onChange={(e) => setNotifStartAt(e.target.value)}
              />
            </label>
            <label>
              <span>End Date &amp; Time (Optional Expiry)</span>
              <input
                type="datetime-local"
                value={notifEndAt}
                onChange={(e) => setNotifEndAt(e.target.value)}
              />
            </label>
          </div>

          <div className="crud-form-row-2">
            <label>
              <span>Display Duration in Seconds (0 = Stay Until Closed)</span>
              <input
                type="number"
                min="0"
                max="300"
                value={notifDuration}
                onChange={(e) => setNotifDuration(e.target.value)}
              />
            </label>
            <label>
              <span>Entry Delay in Seconds (After Entering Website)</span>
              <input
                type="number"
                min="0"
                max="60"
                value={notifDelay}
                onChange={(e) => setNotifDelay(e.target.value)}
              />
            </label>
          </div>

          <div className="crud-form-row-2">
            <label>
              <span>Action Button Text</span>
              <input
                type="text"
                placeholder="e.g. Explore Courses"
                value={notifCtaText}
                onChange={(e) => setNotifCtaText(e.target.value)}
              />
            </label>
            <label>
              <span>Action Button Link</span>
              <select
                value={notifCtaLink}
                onChange={(e) => setNotifCtaLink(e.target.value)}
              >
                <option value="/academy">Academy &amp; Courses (/academy)</option>
                <option value="/studio">Creative Studio (/studio)</option>
                <option value="/gallery">Gallery (/gallery)</option>
                <option value="/about-contact">Contact &amp; Admission (/about-contact)</option>
                <option value="/portal">Student Portal (/portal)</option>
              </select>
            </label>
          </div>

          <label>
            <span>Popup Image {editingNotifId ? '(optional to replace)' : '(Optional JPG, PNG, WebP)'}</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                setNotifFile(e.target.files?.[0] || null)
                if (e.target.files?.[0]) setNotifRemoveImage(false)
              }}
            />
          </label>

          {editingNotifId && notifExistingImageUrl && !notifRemoveImage && (
            <div className="notif-form-image-preview">
              <img src={notifExistingImageUrl} alt="Current popup banner" />
              <button
                type="button"
                className="btn-action-delete"
                onClick={() => setNotifRemoveImage(true)}
              >
                Remove Current Image
              </button>
            </div>
          )}

          <label className="crud-checkbox-row">
            <input
              type="checkbox"
              checked={notifIsActive}
              onChange={(e) => setNotifIsActive(e.target.checked)}
            />
            <span>Turn ON (Show popup to website visitors when within schedule)</span>
          </label>

          <button type="submit" className="btn-primary-blue">
            {editingNotifId ? 'Save Notification Changes' : 'Create Popup Notification'}
          </button>
        </form>
      ) : (
        <div className="portal-list-panel">
          {filteredNotifications.length === 0 ? (
            <p className="portal-empty">
              No popup notifications found. Click &quot;+ Add Notification&quot; to create one.
            </p>
          ) : viewMode === 'grid' ? (
            <div className="dash-fullpage-grid">
              {pagedNotifications.map((n) => {
                const status = getScheduleStatus(n)
                return (
                  <article key={n.id} className="dash-item-card">
                    {n.imageUrl ? (
                      <img src={n.imageUrl} alt={n.title} className="dash-item-cover" />
                    ) : (
                      <div className="notif-card-no-img">
                        <span>{n.sectionType || 'Batch'} Announcement</span>
                      </div>
                    )}
                    <div className="dash-item-body">
                      <div className="notif-card-badges">
                        <span className="modal-badge">{n.sectionType}</span>
                        <span className={`notif-status-pill ${status.className}`}>
                          {status.label}
                        </span>
                      </div>
                      <h4>{n.title}</h4>
                      {n.courseOrBatch && (
                        <p className="notif-card-sub">{n.courseOrBatch}</p>
                      )}
                      {n.details && <p>{n.details}</p>}

                      <div className="notif-card-meta">
                        <span>
                          Display:{' '}
                          {n.displayDurationSeconds > 0
                            ? `${n.displayDurationSeconds}s auto-close`
                            : 'Until closed'}
                        </span>
                        <span>Delay: {n.delaySeconds ?? 1}s</span>
                        {(n.startAt || n.endAt) && (
                          <span>
                            Window: {formatDateTime(n.startAt)} → {formatDateTime(n.endAt)}
                          </span>
                        )}
                      </div>

                      <div className="admin-actions-row">
                        <button
                          type="button"
                          className={n.isActive ? 'btn-action-off' : 'btn-action-on'}
                          onClick={() => onToggleNotificationStatus(n)}
                        >
                          {n.isActive ? 'Turn OFF' : 'Turn ON'}
                        </button>
                        <button
                          type="button"
                          className="btn-action-view"
                          onClick={() => setPreviewNotif(n)}
                        >
                          Preview
                        </button>
                        <button
                          type="button"
                          className="btn-action-edit"
                          onClick={() => {
                            setEditingNotifId(n.id)
                            setNotifTitle(n.title)
                            setNotifSection(n.sectionType || 'Batch')
                            setNotifCourseOrBatch(n.courseOrBatch || '')
                            setNotifDetails(n.details || '')
                            setNotifIsActive(Boolean(n.isActive))
                            setNotifStartAt(toDatetimeLocalValue(n.startAt))
                            setNotifEndAt(toDatetimeLocalValue(n.endAt))
                            setNotifDuration(String(n.displayDurationSeconds ?? 0))
                            setNotifDelay(String(n.delaySeconds ?? 1))
                            setNotifCtaText(n.ctaText || 'Explore Courses')
                            setNotifCtaLink(n.ctaLink || '/academy')
                            setNotifExistingImageUrl(n.imageUrl || '')
                            setNotifRemoveImage(false)
                            setNotifFile(null)
                            setFormOpen(true)
                          }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn-action-delete"
                          onClick={() => onDeleteNotification(n)}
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
                    <th>Title</th>
                    <th>Section / Batch</th>
                    <th>Status</th>
                    <th>Duration</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedNotifications.map((n, idx) => {
                    const status = getScheduleStatus(n)
                    return (
                      <tr key={n.id}>
                        <td className="nowrap-cell"><strong>{(page - 1) * pageSize + idx + 1}</strong></td>
                        <td><strong>{n.title}</strong></td>
                        <td>{n.sectionType}{n.courseOrBatch ? ` · ${n.courseOrBatch}` : ''}</td>
                        <td><span className={`notif-status-pill ${status.className}`}>{status.label}</span></td>
                        <td>{n.displayDurationSeconds > 0 ? `${n.displayDurationSeconds}s` : 'Until closed'}</td>
                        <td>
                          <div className="admin-actions-row">
                            <button type="button" className={n.isActive ? 'btn-action-off' : 'btn-action-on'} onClick={() => onToggleNotificationStatus(n)}>
                              {n.isActive ? 'Turn OFF' : 'Turn ON'}
                            </button>
                            <button type="button" className="btn-action-view" onClick={() => setPreviewNotif(n)}>Preview</button>
                            <button
                              type="button"
                              className="btn-action-edit"
                              onClick={() => {
                                setEditingNotifId(n.id)
                                setNotifTitle(n.title)
                                setNotifSection(n.sectionType || 'Batch')
                                setNotifCourseOrBatch(n.courseOrBatch || '')
                                setNotifDetails(n.details || '')
                                setNotifIsActive(Boolean(n.isActive))
                                setNotifStartAt(toDatetimeLocalValue(n.startAt))
                                setNotifEndAt(toDatetimeLocalValue(n.endAt))
                                setNotifDuration(String(n.displayDurationSeconds ?? 0))
                                setNotifDelay(String(n.delaySeconds ?? 1))
                                setNotifCtaText(n.ctaText || 'Explore Courses')
                                setNotifCtaLink(n.ctaLink || '/academy')
                                setNotifExistingImageUrl(n.imageUrl || '')
                                setNotifRemoveImage(false)
                                setNotifFile(null)
                                setFormOpen(true)
                              }}
                            >
                              Edit
                            </button>
                            <button type="button" className="btn-action-delete" onClick={() => onDeleteNotification(n)}>Delete</button>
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
            totalItems={filteredNotifications.length}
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

export default AdminNotificationsTab
