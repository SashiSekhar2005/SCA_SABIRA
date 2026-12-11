import { useMemo, useState } from 'react'
import { PaginationBar, usePaginatedView, ViewToggleButtons } from '../../components/AdminListControls'
import PasswordInput from '../../components/PasswordInput'

const STANDARD_COURSES = [
  'OSCIT - 3 Months',
  'OSCIT A - 6 Months',
  'OSCIT A+ - 1 Year',
  'DCA - 3 Months',
  'PGDCA - 1 Year',
  'CCC - 3 Months',
  'O LEVEL - 1 Year',
  'SUMMER COURSE - 1 Month',
  'SUMMER COURSE - 2 Months',
  'SUMMER COURSE - 3 Months',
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
    <div className="dash-fullpage-section">
      <div className="dash-section-toolbar">
        <input
          type="search"
          className="crud-search-input"
          placeholder="Search ID, name, course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="dash-toolbar-right-group">
          {!formOpen && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
          <button
            type="button"
            className="btn-add-plus"
            onClick={() => {
              if (formOpen) resetForm()
              else {
                setEditingStudent(null)
                setForm(createInitialForm(allCourseOptions[0]))
                setPreviewMode(false)
                setFormOpen(true)
              }
            }}
          >
            <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
            <span>{formOpen ? 'Back to Students' : 'Add Student'}</span>
          </button>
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
        <div className="portal-list-panel">
          {filteredStudents.length === 0 ? (
            <p className="portal-empty">No students registered yet. Click &quot;+ Add Student&quot; to create an ID.</p>
          ) : viewMode === 'grid' ? (
            <div className="dash-fullpage-grid">
              {pagedStudents.map((s) => (
                <article key={s.id} className="dash-item-card">
                  {s.photoUrl && <img src={s.photoUrl} alt={s.name} className="dash-item-cover" />}
                  <div className="dash-item-body">
                    <div className="notif-card-badges">
                      <span className="modal-badge">{s.studentId}</span>
                      <span className={`status-chip ${s.isActive ? 'is-active' : 'is-inactive'}`}>
                        {s.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <h4>{s.name}</h4>
                    <p>{s.course} · {s.batch}</p>
                    <p>{s.phone || s.email || '—'}</p>
                    <div className="admin-actions-row">
                      <button type="button" className="btn-action-edit" onClick={() => openEdit(s)}>Edit</button>
                      <button type="button" className="btn-action-view" onClick={() => onToggleStudentStatus(s)}>
                        {s.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button type="button" className="btn-action-delete" onClick={() => onDeleteStudent(s)}>Delete</button>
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
                    <th>Student ID</th>
                    <th>Student</th>
                    <th>Course</th>
                    <th>Contact</th>
                    <th>Parent / Guardian</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedStudents.map((s, idx) => (
                    <tr key={s.id}>
                      <td className="nowrap-cell"><strong>{(page - 1) * pageSize + idx + 1}</strong></td>
                      <td className="nowrap-cell"><strong>{s.studentId}</strong></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {s.photoUrl && (
                            <img
                              src={s.photoUrl}
                              alt={s.name}
                              style={{ width: '34px', height: '34px', borderRadius: '50%', objectFit: 'cover' }}
                            />
                          )}
                          <div>
                            <strong>{s.name}</strong>
                            <div className="table-subtext">{s.batch}</div>
                          </div>
                        </div>
                      </td>
                      <td>{s.course}</td>
                      <td>
                        {s.phone && <div>{s.phone}</div>}
                        {s.email && <div className="table-subtext">{s.email}</div>}
                        {!s.phone && !s.email && '—'}
                      </td>
                      <td>
                        {s.parentName || s.parentPhone ? (
                          <div>
                            <strong>{s.parentName || '—'}</strong>
                            {s.parentPhone && <div className="table-subtext">{s.parentPhone}</div>}
                          </div>
                        ) : (
                          '—'
                        )}
                      </td>
                      <td>
                        <span className={`status-chip ${s.isActive ? 'is-active' : 'is-inactive'}`}>
                          {s.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td>
                        <div className="admin-actions-row">
                          <button
                            type="button"
                            className="btn-action-edit"
                            onClick={() => openEdit(s)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn-action-view"
                            onClick={() => onToggleStudentStatus(s)}
                          >
                            {s.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                          <button
                            type="button"
                            className="btn-action-delete"
                            onClick={() => onDeleteStudent(s)}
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
