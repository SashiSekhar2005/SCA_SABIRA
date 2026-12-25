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
  if (!n.isActive) return { label: 'OFF', pillClass: 'bg-slate-100 text-slate-600' }
  const now = new Date()
  if (n.startAt && new Date(n.startAt) > now) {
    return { label: 'Scheduled', pillClass: 'bg-amber-50 text-amber-700' }
  }
  if (n.endAt && new Date(n.endAt) < now) {
    return { label: 'Expired', pillClass: 'bg-rose-50 text-rose-600' }
  }
  return { label: 'Live (ON)', pillClass: 'bg-emerald-50 text-emerald-700' }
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

  const handleEditClick = (n) => {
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
  }

  return (
    <div className="space-y-5">
      {previewNotif && (
        <NotificationPopup
          notification={previewNotif}
          onClose={() => setPreviewNotif(null)}
          isPreview
        />
      )}

      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0f214d] shadow-2xs outline-none placeholder:text-slate-400 focus:border-[#1d4ed8] sm:max-w-sm"
          placeholder="Search notifications by title, batch, or course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          {formOpen ? (
            <button
              type="button"
              aria-label="Close notification form"
              title="Close"
              onClick={resetNotificationForm}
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
              <span>Add Notification</span>
            </button>
          )}
        </div>
      </div>

      {formOpen ? (
        <form
          className="w-full space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          onSubmit={handleSaveNotification}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-lg font-extrabold text-[#0f214d]">
              {editingNotifId ? 'Edit Popup Notification' : 'Create Popup Notification'}
            </h3>
            <button
              type="button"
              onClick={resetNotificationForm}
              className="text-xs font-bold text-slate-500 hover:text-rose-600"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Notification Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. New ADCA Morning Batch Starting Soon!"
                value={notifTitle}
                onChange={(e) => setNotifTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Section Type
              </label>
              <select
                value={notifSection}
                onChange={(e) => setNotifSection(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              >
                <option value="Batch">Batch</option>
                <option value="Course">Course</option>
                <option value="General">General</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
              Course / Batch Name (Optional)
            </label>
            <input
              type="text"
              list="notif-course-suggestions"
              placeholder="e.g. DCA / Morning 9 AM Batch"
              value={notifCourseOrBatch}
              onChange={(e) => setNotifCourseOrBatch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
            />
            <datalist id="notif-course-suggestions">
              {selectableCourseNames.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
              Batch / Course Details
            </label>
            <textarea
              rows="3"
              placeholder="Enter batch timings, course highlights, admission dates, or offer details..."
              value={notifDetails}
              onChange={(e) => setNotifDetails(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Start Date &amp; Time (Optional Schedule)
              </label>
              <input
                type="datetime-local"
                value={notifStartAt}
                onChange={(e) => setNotifStartAt(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                End Date &amp; Time (Optional Expiry)
              </label>
              <input
                type="datetime-local"
                value={notifEndAt}
                onChange={(e) => setNotifEndAt(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Display Duration in Seconds (0 = Until Closed)
              </label>
              <input
                type="number"
                min="0"
                max="300"
                value={notifDuration}
                onChange={(e) => setNotifDuration(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Entry Delay in Seconds
              </label>
              <input
                type="number"
                min="0"
                max="60"
                value={notifDelay}
                onChange={(e) => setNotifDelay(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Action Button Text
              </label>
              <input
                type="text"
                placeholder="e.g. Explore Courses"
                value={notifCtaText}
                onChange={(e) => setNotifCtaText(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Action Button Link
              </label>
              <select
                value={notifCtaLink}
                onChange={(e) => setNotifCtaLink(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              >
                <option value="/courses">Courses (/courses)</option>
                <option value="/admission">Admission (/admission)</option>
                <option value="/studio">Creative Studio (/studio)</option>
                <option value="/gallery">Gallery (/gallery)</option>
                <option value="/contact">Contact (/contact)</option>
                <option value="/portal">Student Portal (/portal)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
              Popup Image {editingNotifId ? '(optional to replace)' : '(Optional JPG, PNG, WebP)'}
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                setNotifFile(e.target.files?.[0] || null)
                if (e.target.files?.[0]) setNotifRemoveImage(false)
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#1d4ed8]"
            />
          </div>

          {editingNotifId && notifExistingImageUrl && !notifRemoveImage && (
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <img
                src={notifExistingImageUrl}
                alt="Current popup banner"
                className="h-16 w-24 rounded-lg object-cover"
              />
              <button
                type="button"
                onClick={() => setNotifRemoveImage(true)}
                className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-100"
              >
                Remove Current Image
              </button>
            </div>
          )}

          <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-[#0f214d]">
            <input
              type="checkbox"
              checked={notifIsActive}
              onChange={(e) => setNotifIsActive(e.target.checked)}
              className="h-4 w-4 accent-[#1d4ed8]"
            />
            <span>Turn ON (Show popup to website visitors when within schedule)</span>
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#1e40af] sm:w-auto"
          >
            {editingNotifId ? 'Save Notification Changes' : 'Create Popup Notification'}
          </button>
        </form>
      ) : (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_20px_rgba(15,33,77,0.05)] sm:p-6">
          {filteredNotifications.length === 0 ? (
            <p className="py-8 text-center text-sm font-medium text-slate-500">
              No popup notifications found. Click &quot;+ Add Notification&quot; to create one.
            </p>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pagedNotifications.map((n) => {
                const status = getScheduleStatus(n)
                return (
                  <article
                    key={n.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 transition-shadow hover:shadow-md"
                  >
                    {n.imageUrl ? (
                      <img src={n.imageUrl} alt={n.title} className="h-40 w-full object-cover" />
                    ) : (
                      <div className="flex h-32 items-center justify-center bg-gradient-to-br from-[#0f214d] to-[#1d4ed8] px-4 text-center text-xs font-extrabold text-white">
                        {n.sectionType || 'Batch'} Announcement
                      </div>
                    )}
                    <div className="p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-[11px] font-bold text-[#1d4ed8]">
                          {n.sectionType}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${status.pillClass}`}
                        >
                          {status.label}
                        </span>
                      </div>
                      <h4 className="mt-2.5 text-base font-extrabold text-[#0f214d]">{n.title}</h4>
                      {n.courseOrBatch && (
                        <p className="mt-0.5 text-xs font-bold text-[#1d4ed8]">
                          {n.courseOrBatch}
                        </p>
                      )}
                      {n.details && (
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{n.details}</p>
                      )}

                      <div className="mt-2.5 flex flex-col gap-0.5 text-[11px] text-slate-500">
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

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3">
                        <button
                          type="button"
                          onClick={() => onToggleNotificationStatus(n)}
                          className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors ${n.isActive
                              ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                              : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            }`}
                        >
                          {n.isActive ? 'Turn OFF' : 'Turn ON'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewNotif(n)}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-[#0f214d] hover:bg-slate-100"
                        >
                          Preview
                        </button>
                        <button
                          type="button"
                          onClick={() => handleEditClick(n)}
                          className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] hover:bg-blue-100"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteNotification(n)}
                          className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 hover:bg-rose-100"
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
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
                    <th className="px-4 py-3">Sl. No</th>
                    <th className="px-4 py-3">Title</th>
                    <th className="px-4 py-3">Section / Batch</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Duration</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {pagedNotifications.map((n, idx) => {
                    const status = getScheduleStatus(n)
                    return (
                      <tr key={n.id} className="transition-colors hover:bg-slate-50/70">
                        <td className="px-4 py-3.5 font-bold whitespace-nowrap text-[#0f214d]">
                          {(page - 1) * pageSize + idx + 1}
                        </td>
                        <td className="px-4 py-3.5 font-extrabold text-[#0f214d]">{n.title}</td>
                        <td className="px-4 py-3.5 text-slate-700">
                          {n.sectionType}
                          {n.courseOrBatch ? ` · ${n.courseOrBatch}` : ''}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold ${status.pillClass}`}
                          >
                            {status.label}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-slate-600">
                          {n.displayDurationSeconds > 0 ? `${n.displayDurationSeconds}s` : 'Until closed'}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => onToggleNotificationStatus(n)}
                              className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors ${n.isActive
                                  ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                }`}
                            >
                              {n.isActive ? 'Turn OFF' : 'Turn ON'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setPreviewNotif(n)}
                              className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-[#0f214d] hover:bg-slate-100"
                            >
                              Preview
                            </button>
                            <button
                              type="button"
                              onClick={() => handleEditClick(n)}
                              className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] hover:bg-blue-100"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteNotification(n)}
                              className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 hover:bg-rose-100"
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
