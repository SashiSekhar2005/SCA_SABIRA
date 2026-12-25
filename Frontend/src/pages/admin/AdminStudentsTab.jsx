import { useMemo, useState } from 'react'
import { PaginationBar, usePaginatedView, ViewToggleButtons } from '../../components/AdminListControls'
import PasswordInput from '../../components/PasswordInput'

const STANDARD_COURSES = [
  'OS-CIT - 3 Months',
  "OS-CIT 'A' - 6 Months",
  "OS-CIT 'A+' - 12 Months",
  'PGDCA - 12 Months',
]

const PAYMENT_OPTIONS = [
  'Pay at Academy / Cash',
  'UPI / QR Code',
  'Bank Transfer / Online',
]

function createInitialForm(courseDefault) {
  return {
    title: 'Mr',
    firstName: '',
    middleName: '',
    lastName: '',
    aadhaarName: '',
    dob: '',
    fatherName: '',
    motherName: '',
    gender: 'Male',
    at: '',
    po: '',
    ps: '',
    dist: '',
    pin: '',
    phone: '',
    parentPhone: '',
    email: '',
    course: courseDefault || STANDARD_COURSES[0],
    batch: 'Morning 9 AM',
    password: '',
    paymentMethod: PAYMENT_OPTIONS[0],
    paymentAmount: '0',
    transactionId: '',
    paymentStatus: 'Pending',
    eraUserId: '',
    eraPassword: '',
    admitCardReady: false,
    rollNumber: '',
    examDate: '',
    examCenter: 'Smart Computer Academy, Sabira',
    certificateReady: false,
    certificateNo: '',
  }
}

function AdminStudentsTab({
  searchTerm,
  setSearchTerm,
  formOpen,
  setFormOpen,
  selectableCourseNames,
  onSaveStudent,
  filteredStudents,
  onToggleStudentStatus,
  onDeleteStudent,
}) {
  const allCourseOptions = useMemo(() => {
    const set = new Set([...STANDARD_COURSES, ...(selectableCourseNames || [])])
    return Array.from(set)
  }, [selectableCourseNames])

  const {
    viewMode,
    setViewMode,
    pageSize,
    setPageSize,
    page,
    setPage,
    pagedItems: pagedStudents,
  } = usePaginatedView(filteredStudents, 'list', 5)

  const [editingStudent, setEditingStudent] = useState(null)
  const [form, setForm] = useState(() => createInitialForm(allCourseOptions[0]))
  const [previewMode, setPreviewMode] = useState(false)
  const [photoFile, setPhotoFile] = useState(null)
  const [signatureFile, setSignatureFile] = useState(null)
  const [aadhaarFile, setAadhaarFile] = useState(null)

  const photoPreviewUrl = useMemo(
    () => (photoFile ? URL.createObjectURL(photoFile) : editingStudent?.photoUrl || ''),
    [photoFile, editingStudent]
  )
  const signaturePreviewUrl = useMemo(
    () => (signatureFile ? URL.createObjectURL(signatureFile) : editingStudent?.signatureUrl || ''),
    [signatureFile, editingStudent]
  )
  const aadhaarPreviewUrl = useMemo(() => {
    if (aadhaarFile) {
      return aadhaarFile.type.startsWith('image/') ? URL.createObjectURL(aadhaarFile) : ''
    }
    return editingStudent?.aadhaarUrl || ''
  }, [aadhaarFile, editingStudent])

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const fullName = [form.title, form.firstName, form.middleName, form.lastName]
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()

  const resetForm = () => {
    setEditingStudent(null)
    setForm(createInitialForm(allCourseOptions[0]))
    setPhotoFile(null)
    setSignatureFile(null)
    setAadhaarFile(null)
    setPreviewMode(false)
    setFormOpen(false)
  }

  const openEdit = (s) => {
    const nameParts = String(s.name || '').trim().split(/\s+/)
    const hasTitle = ['Mr', 'Mrs', 'Miss'].includes(nameParts[0])
    setEditingStudent(s)
    setForm({
      title: s.title || (hasTitle ? nameParts[0] : 'Mr'),
      firstName: s.firstName || (hasTitle ? nameParts[1] || '' : nameParts[0] || ''),
      middleName: s.middleName || '',
      lastName:
        s.lastName ||
        (hasTitle
          ? nameParts.slice(2).join(' ')
          : nameParts.slice(1).join(' ')),
      aadhaarName: s.aadhaarName || s.name || '',
      dob: s.dob || '',
      fatherName: s.fatherName || s.parentName || '',
      motherName: s.motherName || '',
      gender: s.gender || 'Male',
      at: s.at || '',
      po: s.po || '',
      ps: s.ps || '',
      dist: s.dist || '',
      pin: s.pin || '',
      phone: s.phone || '',
      parentPhone: s.parentPhone || '',
      email: s.email || '',
      course: s.course || allCourseOptions[0],
      batch: s.batch || 'Morning 9 AM',
      password: '',
      paymentMethod: s.paymentMethod || PAYMENT_OPTIONS[0],
      paymentAmount: String(s.paymentAmount ?? 0),
      transactionId: s.transactionId || '',
      paymentStatus: s.paymentStatus || 'Pending',
      eraUserId: s.eraUserId || '',
      eraPassword: s.eraPassword || '',
      admitCardReady: Boolean(s.admitCardReady),
      rollNumber: s.rollNumber || '',
      examDate: s.examDate || '',
      examCenter: s.examCenter || 'Smart Computer Academy, Sabira',
      certificateReady: Boolean(s.certificateReady),
      certificateNo: s.certificateNo || '',
    })
    setPhotoFile(null)
    setSignatureFile(null)
    setAadhaarFile(null)
    setPreviewMode(false)
    setFormOpen(true)
  }

  const buildFormData = () => {
    const fd = new FormData()
    fd.append('name', fullName || form.aadhaarName)
    fd.append('title', form.title)
    fd.append('firstName', form.firstName)
    fd.append('middleName', form.middleName)
    fd.append('lastName', form.lastName)
    fd.append('aadhaarName', form.aadhaarName)
    fd.append('dob', form.dob)
    fd.append('fatherName', form.fatherName)
    fd.append('motherName', form.motherName)
    fd.append('parentName', form.fatherName)
    fd.append('parentPhone', form.parentPhone)
    fd.append('gender', form.gender)
    fd.append('at', form.at)
    fd.append('po', form.po)
    fd.append('ps', form.ps)
    fd.append('dist', form.dist)
    fd.append('pin', form.pin)
    fd.append('phone', form.phone)
    if (form.email.trim()) fd.append('email', form.email.trim())
    fd.append('course', form.course)
    fd.append('batch', form.batch)
    if (form.password) fd.append('password', form.password)
    fd.append('paymentMethod', form.paymentMethod)
    fd.append('paymentAmount', form.paymentAmount || '0')
    fd.append('transactionId', form.transactionId)
    fd.append('paymentStatus', form.paymentStatus)
    fd.append('eraUserId', form.eraUserId)
    fd.append('eraPassword', form.eraPassword)
    fd.append('admitCardReady', String(form.admitCardReady))
    fd.append('rollNumber', form.rollNumber)
    fd.append('examDate', form.examDate)
    fd.append('examCenter', form.examCenter)
    fd.append('certificateReady', String(form.certificateReady))
    fd.append('certificateNo', form.certificateNo)
    if (photoFile) fd.append('photo', photoFile)
    if (signatureFile) fd.append('signature', signatureFile)
    if (aadhaarFile) fd.append('aadhaar', aadhaarFile)
    return fd
  }

  const handleFinalSubmit = async (e) => {
    if (e) e.preventDefault()
    await onSaveStudent(editingStudent?.id || null, buildFormData(), resetForm)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0f214d] shadow-2xs outline-none placeholder:text-slate-400 focus:border-[#1d4ed8] sm:max-w-sm"
          placeholder="Search ID, name, course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          {formOpen ? (
            <button
              type="button"
              aria-label="Close student form"
              title="Close"
              onClick={resetForm}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rose-200 bg-white text-base font-extrabold text-rose-600 shadow-xs transition-all duration-200 hover:rotate-90 hover:border-rose-500 hover:bg-rose-600 hover:text-white"
            >
              ✕
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setEditingStudent(null)
                setForm(createInitialForm(allCourseOptions[0]))
                setPreviewMode(false)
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
              <span>Add Student</span>
            </button>
          )}
        </div>
      </div>

      {formOpen ? (
        previewMode ? (
          <div className="contact-form-card dash-fullpage-form">
            <div className="crud-form-head">
              <h3>Preview Student Registration</h3>
              <button type="button" className="crud-cancel-link" onClick={() => setPreviewMode(false)}>
                ← Back to Edit
              </button>
            </div>

            <div className="reg-preview-grid">
              <div>
                <dl className="reg-dl">
                  <dt>Full Name</dt><dd>{fullName}</dd>
                  <dt>Aadhaar Name</dt><dd>{form.aadhaarName || '—'}</dd>
                  <dt>Date of Birth</dt><dd>{form.dob || '—'}</dd>
                  <dt>Gender</dt><dd>{form.gender}</dd>
                  <dt>Father&apos;s Name</dt><dd>{form.fatherName || '—'}</dd>
                  <dt>Mother&apos;s Name</dt><dd>{form.motherName || '—'}</dd>
                  <dt>Address</dt><dd>At: {form.at || '—'}, Po: {form.po || '—'}, Ps: {form.ps || '—'}, Dist: {form.dist || '—'}, Pin: {form.pin || '—'}</dd>
                  <dt>Mobile</dt><dd>{form.phone || '—'}</dd>
                  <dt>Email Id</dt><dd>{form.email || '—'}</dd>
                  <dt>Course &amp; Batch</dt><dd><strong>{form.course}</strong> ({form.batch})</dd>
                  <dt>Payment</dt><dd>{form.paymentMethod} — ₹{form.paymentAmount || 0} ({form.paymentStatus})</dd>
                </dl>
              </div>
              <div className="reg-preview-docs">
                {photoPreviewUrl && (
                  <div className="reg-doc-box">
                    <span>Photo</span>
                    <img src={photoPreviewUrl} alt="Photo" />
                  </div>
                )}
                {signaturePreviewUrl && (
                  <div className="reg-doc-box">
                    <span>Signature</span>
                    <img src={signaturePreviewUrl} alt="Signature" />
                  </div>
                )}
                {aadhaarPreviewUrl && (
                  <div className="reg-doc-box">
                    <span>Aadhaar</span>
                    <img src={aadhaarPreviewUrl} alt="Aadhaar" />
                  </div>
                )}
              </div>
            </div>

            <div className="reg-preview-actions">
              <button type="button" className="notif-popup-dismiss-btn" onClick={() => setPreviewMode(false)}>
                ← Edit Details
              </button>
              <button type="button" className="btn-primary-blue" onClick={handleFinalSubmit}>
                {editingStudent ? 'Final Submit & Save Changes' : 'Final Submit & Generate Student ID'}
              </button>
            </div>
          </div>
        ) : (
          <form
            className="contact-form-card enquiry-form dash-fullpage-form"
            onSubmit={(e) => {
              e.preventDefault()
              setPreviewMode(true)
            }}
          >
            <div className="crud-form-head">
              <h3>{editingStudent ? `Edit Student (${editingStudent.studentId})` : 'Register New Student'}</h3>
              <button type="button" className="crud-cancel-link" onClick={resetForm}>
                Cancel
              </button>
            </div>

            <h4 className="reg-section-title">1. Personal Details</h4>
            <div className="reg-grid-4">
              <label>
                <span>Title *</span>
                <select value={form.title} onChange={(e) => setField('title', e.target.value)}>
                  <option value="Mr">Mr</option>
                  <option value="Mrs">Mrs</option>
                  <option value="Miss">Miss</option>
                </select>
              </label>
              <label>
                <span>First Name *</span>
                <input type="text" required placeholder="First Name" value={form.firstName} onChange={(e) => setField('firstName', e.target.value)} />
              </label>
              <label>
                <span>Middle Name</span>
                <input type="text" placeholder="Middle Name" value={form.middleName} onChange={(e) => setField('middleName', e.target.value)} />
              </label>
              <label>
                <span>Last Name *</span>
                <input type="text" required placeholder="Last Name" value={form.lastName} onChange={(e) => setField('lastName', e.target.value)} />
              </label>
            </div>

            <div className="crud-form-row-2">
              <label>
                <span>Name as Per Aadhaar / Admission Name</span>
                <input type="text" placeholder="Full Name as on Aadhaar" value={form.aadhaarName} onChange={(e) => setField('aadhaarName', e.target.value)} />
              </label>
              <label>
                <span>Date of Birth</span>
                <input type="date" value={form.dob} onChange={(e) => setField('dob', e.target.value)} />
              </label>
            </div>

            <div className="reg-grid-3">
              <label>
                <span>Father&apos;s Name</span>
                <input type="text" placeholder="Father's Name" value={form.fatherName} onChange={(e) => setField('fatherName', e.target.value)} />
              </label>
              <label>
                <span>Mother&apos;s Name</span>
                <input type="text" placeholder="Mother's Name" value={form.motherName} onChange={(e) => setField('motherName', e.target.value)} />
              </label>
              <label>
                <span>Gender</span>
                <select value={form.gender} onChange={(e) => setField('gender', e.target.value)}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </label>
            </div>

            <h4 className="reg-section-title">2. Address &amp; Contact</h4>
            <div className="reg-grid-3">
              <label>
                <span>At</span>
                <input type="text" placeholder="Village / Street" value={form.at} onChange={(e) => setField('at', e.target.value)} />
              </label>
              <label>
                <span>Po</span>
                <input type="text" placeholder="Post Office" value={form.po} onChange={(e) => setField('po', e.target.value)} />
              </label>
              <label>
                <span>Ps</span>
                <input type="text" placeholder="Police Station" value={form.ps} onChange={(e) => setField('ps', e.target.value)} />
              </label>
            </div>

            <div className="reg-grid-3">
              <label>
                <span>Dist</span>
                <input type="text" placeholder="District" value={form.dist} onChange={(e) => setField('dist', e.target.value)} />
              </label>
              <label>
                <span>Pin</span>
                <input type="text" maxLength={6} placeholder="6-digit Pin" value={form.pin} onChange={(e) => setField('pin', e.target.value)} />
              </label>
              <label>
                <span>Mobile</span>
                <input type="tel" placeholder="10-digit Mobile" value={form.phone} onChange={(e) => setField('phone', e.target.value)} />
              </label>
            </div>

            <div className="crud-form-row-2">
              <label>
                <span>Parent Phone Number</span>
                <input type="tel" placeholder="Parent contact number" value={form.parentPhone} onChange={(e) => setField('parentPhone', e.target.value)} />
              </label>
              <label>
                <span>Email Id (for Welcome Mail)</span>
                <input type="email" placeholder="student@example.com" value={form.email} onChange={(e) => setField('email', e.target.value)} />
              </label>
            </div>

            <h4 className="reg-section-title">3. Course &amp; Portal Access</h4>
            <div className="reg-grid-3">
              <label>
                <span>Course *</span>
                <select value={form.course} onChange={(e) => setField('course', e.target.value)}>
                  {allCourseOptions.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Batch</span>
                <input type="text" value={form.batch} onChange={(e) => setField('batch', e.target.value)} />
              </label>
              <label>
                <span>{editingStudent ? 'Reset Password (optional)' : 'Student Password (min 6 chars) *'}</span>
                <PasswordInput
                  required={!editingStudent}
                  minLength={6}
                  placeholder={editingStudent ? 'Leave blank to keep current' : 'Enter student password'}
                  value={form.password}
                  onChange={(e) => setField('password', e.target.value)}
                />
              </label>
            </div>

            <h4 className="reg-section-title">4. Upload Documents (Photo, Signature, Aadhaar)</h4>
            <div className="reg-grid-3">
              <label>
                <span>Upload Photo</span>
                <input type="file" accept="image/*" onChange={(e) => setPhotoFile(e.target.files?.[0] || null)} />
                {photoPreviewUrl && <img src={photoPreviewUrl} alt="Photo" className="reg-upload-thumb" />}
              </label>
              <label>
                <span>Upload Signature</span>
                <input type="file" accept="image/*" onChange={(e) => setSignatureFile(e.target.files?.[0] || null)} />
                {signaturePreviewUrl && <img src={signaturePreviewUrl} alt="Signature" className="reg-upload-thumb" />}
              </label>
              <label>
                <span>Upload Aadhaar</span>
                <input type="file" accept="image/*,application/pdf" onChange={(e) => setAadhaarFile(e.target.files?.[0] || null)} />
                {aadhaarPreviewUrl && <img src={aadhaarPreviewUrl} alt="Aadhaar" className="reg-upload-thumb" />}
              </label>
            </div>

            <h4 className="reg-section-title">5. Payment, Era ID, Admit Card &amp; Certificate</h4>
            <div className="reg-grid-4">
              <label>
                <span>Payment Option</span>
                <select value={form.paymentMethod} onChange={(e) => setField('paymentMethod', e.target.value)}>
                  {PAYMENT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Amount Paid (₹)</span>
                <input type="number" min="0" value={form.paymentAmount} onChange={(e) => setField('paymentAmount', e.target.value)} />
              </label>
              <label>
                <span>Transaction / Receipt Ref</span>
                <input type="text" placeholder="UTR / Ref No." value={form.transactionId} onChange={(e) => setField('transactionId', e.target.value)} />
              </label>
              <label>
                <span>Payment Status</span>
                <select value={form.paymentStatus} onChange={(e) => setField('paymentStatus', e.target.value)}>
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Partial">Partial</option>
                </select>
              </label>
            </div>

            <div className="reg-grid-4">
              <label>
                <span>Era User ID</span>
                <input type="text" placeholder="Era ID" value={form.eraUserId} onChange={(e) => setField('eraUserId', e.target.value)} />
              </label>
              <label>
                <span>Era Password</span>
                <input type="text" placeholder="Era Password" value={form.eraPassword} onChange={(e) => setField('eraPassword', e.target.value)} />
              </label>
              <label>
                <span>Roll Number (Admit Card)</span>
                <input type="text" placeholder="Roll No." value={form.rollNumber} onChange={(e) => setField('rollNumber', e.target.value)} />
              </label>
              <label>
                <span>Exam Date</span>
                <input type="text" placeholder="e.g. 25 Dec 2026" value={form.examDate} onChange={(e) => setField('examDate', e.target.value)} />
              </label>
            </div>

            <div className="crud-form-row-2">
              <label>
                <span>Exam Center</span>
                <input type="text" value={form.examCenter} onChange={(e) => setField('examCenter', e.target.value)} />
              </label>
              <label>
                <span>Certificate No (Optional)</span>
                <input type="text" placeholder="Certificate No." value={form.certificateNo} onChange={(e) => setField('certificateNo', e.target.value)} />
              </label>
            </div>

            <div className="crud-form-row-2">
              <label className="crud-checkbox-row">
                <input type="checkbox" checked={form.admitCardReady} onChange={(e) => setField('admitCardReady', e.target.checked)} />
                <span>Admit Card Ready</span>
              </label>
              <label className="crud-checkbox-row">
                <input type="checkbox" checked={form.certificateReady} onChange={(e) => setField('certificateReady', e.target.checked)} />
                <span>Certificate Ready</span>
              </label>
            </div>

            <div className="reg-preview-actions">
              <button type="submit" className="notif-popup-dismiss-btn">
                Preview Application
              </button>
              <button type="button" className="btn-primary-blue" onClick={handleFinalSubmit}>
                {editingStudent ? 'Save Student Changes' : 'Final Submit (Generate Student ID)'}
              </button>
            </div>
          </form>
        )
      ) : (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_20px_rgba(15,33,77,0.05)] sm:p-6">
          {filteredStudents.length === 0 ? (
            <p className="py-8 text-center text-sm font-medium text-slate-500">
              No students registered yet. Click &quot;+ Add Student&quot; to create an ID.
            </p>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pagedStudents.map((s) => (
                <article
                  key={s.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 transition-shadow hover:shadow-md"
                >
                  {s.photoUrl && (
                    <img src={s.photoUrl} alt={s.name} className="h-44 w-full object-cover" />
                  )}
                  <div className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#1d4ed8]">
                        {s.studentId}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          s.source === 'registration'
                            ? 'border border-amber-200 bg-amber-50 text-amber-800'
                            : 'border border-blue-200 bg-blue-50 text-[#1d4ed8]'
                        }`}
                      >
                        {s.source === 'registration'
                          ? `From Registration${s.registrationNo ? ` (${s.registrationNo})` : ''}`
                          : 'Added by Admin'}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                          s.isActive
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-600'
                        }`}
                      >
                        {s.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-base font-extrabold text-[#0f214d]">{s.name}</h4>
                    <p className="mt-0.5 text-xs font-bold text-[#1d4ed8]">
                      {s.course} · {s.batch}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{s.phone || s.email || '—'}</p>
                    {s.parentName && (
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        Parent: {s.parentName}
                        {s.parentPhone ? ` (${s.parentPhone})` : ''}
                      </p>
                    )}
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3">
                      <button
                        type="button"
                        onClick={() => openEdit(s)}
                        className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleStudentStatus(s)}
                        className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-200"
                      >
                        {s.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteStudent(s)}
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
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
                    <th className="px-2 py-2.5 whitespace-nowrap">#</th>
                    <th className="px-2 py-2.5 whitespace-nowrap">Student ID</th>
                    <th className="px-2 py-2.5 whitespace-nowrap">Student</th>
                    <th className="px-2 py-2.5 whitespace-nowrap">Course</th>
                    <th className="px-2 py-2.5 whitespace-nowrap">Contact</th>
                    <th className="px-2 py-2.5 whitespace-nowrap">Source</th>
                    <th className="px-2 py-2.5 whitespace-nowrap">Status</th>
                    <th className="px-2 py-2.5 text-right whitespace-nowrap">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {pagedStudents.map((s, idx) => (
                    <tr key={s.id} className="transition-colors hover:bg-slate-50/70">
                      <td className="px-2 py-3 font-bold whitespace-nowrap text-[#0f214d]">
                        {(page - 1) * pageSize + idx + 1}
                      </td>
                      <td className="px-2 py-3 font-extrabold whitespace-nowrap text-[#0f214d]">
                        {s.studentId}
                      </td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-2">
                          {s.photoUrl ? (
                            <img
                              src={s.photoUrl}
                              alt={s.name}
                              className="h-8 w-8 shrink-0 rounded-full border border-slate-200 object-cover"
                            />
                          ) : (
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-extrabold text-[#1d4ed8]">
                              {(s.name || 'S').charAt(0).toUpperCase()}
                            </div>
                          )}
                          <div className="min-w-0">
                            <strong className="block text-xs font-extrabold whitespace-nowrap text-[#0f214d]">
                              {s.name}
                            </strong>
                            <span className="block text-[11px] whitespace-nowrap text-slate-500">
                              {s.batch}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-2 py-3 font-medium whitespace-nowrap text-slate-700">
                        {s.course}
                      </td>
                      <td className="px-2 py-3 text-[11px] text-slate-700">
                        {s.phone && <div className="font-semibold text-[#0f214d]">{s.phone}</div>}
                        {s.email && <div className="max-w-[160px] truncate text-slate-500">{s.email}</div>}
                        {s.parentName && (
                          <div className="text-[10px] text-slate-400">
                            Parent: {s.parentName}
                          </div>
                        )}
                        {!s.phone && !s.email && !s.parentName && '—'}
                      </td>
                      <td className="px-2 py-3 whitespace-nowrap">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            s.source === 'registration'
                              ? 'border border-amber-200 bg-amber-50 text-amber-800'
                              : 'border border-blue-200 bg-blue-50 text-[#1d4ed8]'
                          }`}
                        >
                          {s.source === 'registration' ? 'From Registration' : 'Added by Admin'}
                        </span>
                        {s.source === 'registration' && s.registrationNo && (
                          <div className="mt-0.5 text-[10px] text-slate-500">
                            {s.registrationNo}
                          </div>
                        )}
                      </td>
                      <td className="px-2 py-3 whitespace-nowrap">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                            s.isActive
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-rose-50 text-rose-600'
                          }`}
                        >
                          {s.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-2 py-3 whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(s)}
                            className="rounded-md bg-blue-50 px-2 py-1 text-[11px] font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleStudentStatus(s)}
                            className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-700 transition-colors hover:bg-slate-200"
                          >
                            {s.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteStudent(s)}
                            className="rounded-md bg-rose-50 px-2 py-1 text-[11px] font-bold text-rose-600 transition-colors hover:bg-rose-100"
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
            totalItems={filteredStudents.length}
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

export default AdminStudentsTab
