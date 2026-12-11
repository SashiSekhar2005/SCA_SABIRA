import { useEffect, useMemo, useState } from 'react'
import logoImg from '../assets/Logo.png'
import { SITE_BRAND } from '../data/siteData'
import { api } from '../services/api'

const COURSE_OPTIONS = [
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

function RegistrationPage() {
  const [mode, setMode] = useState('register') // 'register' | 'status'
  const [step, setStep] = useState('form') // 'form' | 'preview' | 'submitted'

  // Form fields
  const [title, setTitle] = useState('Mr')
  const [firstName, setFirstName] = useState('')
  const [middleName, setMiddleName] = useState('')
  const [lastName, setLastName] = useState('')
  const [aadhaarName, setAadhaarName] = useState('')
  const [dob, setDob] = useState('')
  const [fatherName, setFatherName] = useState('')
  const [motherName, setMotherName] = useState('')
  const [gender, setGender] = useState('Male')

  // Address
  const [at, setAt] = useState('')
  const [po, setPo] = useState('')
  const [ps, setPs] = useState('')
  const [dist, setDist] = useState('')
  const [pin, setPin] = useState('')

  // Contact & Course
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState(COURSE_OPTIONS[0])

  // Files
  const [photoFile, setPhotoFile] = useState(null)
  const [signatureFile, setSignatureFile] = useState(null)
  const [aadhaarFile, setAadhaarFile] = useState(null)

  // Payment
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0])
  const [paymentAmount, setPaymentAmount] = useState('')
  const [transactionId, setTransactionId] = useState('')

  // Submission state
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [submittedReg, setSubmittedReg] = useState(null)

  // Check Status state
  const [lookupRegNo, setLookupRegNo] = useState('')
  const [lookupCheck, setLookupCheck] = useState('')
  const [statusLoading, setStatusLoading] = useState(false)
  const [statusError, setStatusError] = useState('')
  const [statusResult, setStatusResult] = useState(null)
  const [activeStatusTab, setActiveStatusTab] = useState('details')
  const [siteSettings, setSiteSettings] = useState(null)
  const [upiCopied, setUpiCopied] = useState(false)

  useEffect(() => {
    let active = true
    api
      .getSiteSettings()
      .then((res) => {
        if (active && res?.settings) setSiteSettings(res.settings)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const photoPreviewUrl = useMemo(
    () => (photoFile ? URL.createObjectURL(photoFile) : ''),
    [photoFile]
  )
  const signaturePreviewUrl = useMemo(
    () => (signatureFile ? URL.createObjectURL(signatureFile) : ''),
    [signatureFile]
  )
  const aadhaarPreviewUrl = useMemo(
    () =>
      aadhaarFile && aadhaarFile.type.startsWith('image/')
        ? URL.createObjectURL(aadhaarFile)
        : '',
    [aadhaarFile]
  )

  const fullName = [title, firstName, middleName, lastName]
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()

  const handleGoToPreview = (e) => {
    e.preventDefault()
    setFormError('')
    if (!/^\d{6}$/.test(pin.trim())) {
      setFormError('Pin code must be a valid 6-digit number.')
      return
    }
    if (!/^\d{10}$/.test(mobile.trim())) {
      setFormError('Mobile number must be a valid 10-digit number.')
      return
    }
    if (!photoFile || !signatureFile || !aadhaarFile) {
      setFormError('Please upload Photo, Signature, and Aadhaar document.')
      return
    }
    setStep('preview')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleFinalSubmit = async () => {
    setFormError('')
    setSubmitting(true)
    try {
      const fd = new FormData()
      fd.append('title', title)
      fd.append('firstName', firstName)
      fd.append('middleName', middleName)
      fd.append('lastName', lastName)
      fd.append('aadhaarName', aadhaarName)
      fd.append('dob', dob)
      fd.append('fatherName', fatherName)
      fd.append('motherName', motherName)
      fd.append('gender', gender)
      fd.append('at', at)
      fd.append('po', po)
      fd.append('ps', ps)
      fd.append('dist', dist)
      fd.append('pin', pin)
      fd.append('mobile', mobile)
      fd.append('email', email)
      fd.append('course', course)
      fd.append('paymentMethod', paymentMethod)
      fd.append('paymentAmount', paymentAmount || '0')
      fd.append('transactionId', transactionId)
      if (photoFile) fd.append('photo', photoFile)
      if (signatureFile) fd.append('signature', signatureFile)
      if (aadhaarFile) fd.append('aadhaar', aadhaarFile)

      const res = await api.submitRegistration(fd)
      setSubmittedReg(res.registration)
      setStep('submitted')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setFormError(err.message || 'Failed to submit registration.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleCheckStatus = async (e) => {
    e.preventDefault()
    setStatusError('')
    setStatusLoading(true)
    setStatusResult(null)
    try {
      const res = await api.checkRegistrationStatus(lookupRegNo, lookupCheck)
      setStatusResult(res.registration)
      setActiveStatusTab('details')
    } catch (err) {
      setStatusError(err.message || 'Could not find registration.')
    } finally {
      setStatusLoading(false)
    }
  }

  const resetForm = () => {
    setStep('form')
    setTitle('Mr')
    setFirstName('')
    setMiddleName('')
    setLastName('')
    setAadhaarName('')
    setDob('')
    setFatherName('')
    setMotherName('')
    setGender('Male')
    setAt('')
    setPo('')
    setPs('')
    setDist('')
    setPin('')
    setMobile('')
    setEmail('')
    setCourse(COURSE_OPTIONS[0])
    setPhotoFile(null)
    setSignatureFile(null)
    setAadhaarFile(null)
    setPaymentMethod(PAYMENT_OPTIONS[0])
    setPaymentAmount('')
    setTransactionId('')
    setSubmittedReg(null)
    setFormError('')
  }

  return (
    <section className="reg-page-section">
      <div className="container">
        <div className="reg-page-header">
          <span className="modal-badge">Smart Computer Academy</span>
          <h1>Student Admission &amp; Registration</h1>
          <p>
            Apply online for OSCIT, DCA, PGDCA, CCC, O Level &amp; Summer Courses or check your registration status.
          </p>
          <div className="reg-mode-tabs">
            <button
              type="button"
              className={`reg-mode-btn ${mode === 'register' ? 'is-active' : ''}`}
              onClick={() => setMode('register')}
            >
              Student Registration Form
            </button>
            <button
              type="button"
              className={`reg-mode-btn ${mode === 'status' ? 'is-active' : ''}`}
              onClick={() => setMode('status')}
            >
              Check Status
            </button>
          </div>
        </div>

        {mode === 'register' && step === 'form' && (
          <form className="contact-form-card enquiry-form reg-form-card" onSubmit={handleGoToPreview}>
            {formError && <div className="portal-alert-error">{formError}</div>}

            <h2 className="reg-section-title">1. Personal Details</h2>
            <div className="reg-grid-4">
              <label>
                <span>Title *</span>
                <select value={title} onChange={(e) => setTitle(e.target.value)}>
                  <option value="Mr">Mr</option>
                  <option value="Mrs">Mrs</option>
                  <option value="Miss">Miss</option>
                </select>
              </label>
              <label>
                <span>First Name *</span>
                <input type="text" required placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              </label>
              <label>
                <span>Middle Name</span>
                <input type="text" placeholder="Middle Name" value={middleName} onChange={(e) => setMiddleName(e.target.value)} />
              </label>
              <label>
                <span>Last Name *</span>
                <input type="text" required placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
              </label>
            </div>

            <div className="crud-form-row-2">
              <label>
                <span>Name as Per Aadhaar / Admission Name *</span>
                <input type="text" required placeholder="Full Name as on Aadhaar Card" value={aadhaarName} onChange={(e) => setAadhaarName(e.target.value)} />
              </label>
              <label>
                <span>Date of Birth *</span>
                <input type="date" required value={dob} onChange={(e) => setDob(e.target.value)} />
              </label>
            </div>

            <div className="reg-grid-3">
              <label>
                <span>Father&apos;s Name *</span>
                <input type="text" required placeholder="Father's Name" value={fatherName} onChange={(e) => setFatherName(e.target.value)} />
              </label>
              <label>
                <span>Mother&apos;s Name *</span>
                <input type="text" required placeholder="Mother's Name" value={motherName} onChange={(e) => setMotherName(e.target.value)} />
              </label>
              <label>
                <span>Gender *</span>
                <select value={gender} onChange={(e) => setGender(e.target.value)}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </label>
            </div>

            <h2 className="reg-section-title">2. Address &amp; Contact Details</h2>
            <div className="reg-grid-3">
              <label>
                <span>At (Village / Street) *</span>
                <input type="text" required placeholder="At" value={at} onChange={(e) => setAt(e.target.value)} />
              </label>
              <label>
                <span>Po (Post Office) *</span>
                <input type="text" required placeholder="Po" value={po} onChange={(e) => setPo(e.target.value)} />
              </label>
              <label>
                <span>Ps (Police Station) *</span>
                <input type="text" required placeholder="Ps" value={ps} onChange={(e) => setPs(e.target.value)} />
              </label>
            </div>

            <div className="reg-grid-3">
              <label>
                <span>Dist (District) *</span>
                <input type="text" required placeholder="District" value={dist} onChange={(e) => setDist(e.target.value)} />
              </label>
              <label>
                <span>Pin Code *</span>
                <input type="text" required maxLength={6} placeholder="6-digit Pin" value={pin} onChange={(e) => setPin(e.target.value)} />
              </label>
              <label>
                <span>Mobile Number *</span>
                <input type="tel" required maxLength={10} placeholder="10-digit Mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} />
              </label>
            </div>

            <div className="crud-form-row-2">
              <label>
                <span>Email Id *</span>
                <input type="email" required placeholder="student@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
              <label>
                <span>Select Course *</span>
                <select value={course} onChange={(e) => setCourse(e.target.value)}>
                  {COURSE_OPTIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
            </div>

            <h2 className="reg-section-title">3. Document Uploads</h2>
            <div className="reg-grid-3">
              <label>
                <span>Upload Photo (JPG/PNG/WebP) *</span>
                <input type="file" accept="image/*" required={!photoFile} onChange={(e) => setPhotoFile(e.target.files?.[0] || null)} />
                {photoPreviewUrl && <img src={photoPreviewUrl} alt="Photo preview" className="reg-upload-thumb" />}
              </label>
              <label>
                <span>Upload Signature (JPG/PNG/WebP) *</span>
                <input type="file" accept="image/*" required={!signatureFile} onChange={(e) => setSignatureFile(e.target.files?.[0] || null)} />
                {signaturePreviewUrl && <img src={signaturePreviewUrl} alt="Signature preview" className="reg-upload-thumb" />}
              </label>
              <label>
                <span>Upload Aadhaar (Image or PDF) *</span>
                <input type="file" accept="image/*,application/pdf" required={!aadhaarFile} onChange={(e) => setAadhaarFile(e.target.files?.[0] || null)} />
                {aadhaarPreviewUrl ? (
                  <img src={aadhaarPreviewUrl} alt="Aadhaar preview" className="reg-upload-thumb" />
                ) : (
                  aadhaarFile && <span className="reg-file-pill">{aadhaarFile.name}</span>
                )}
              </label>
            </div>

            <button type="submit" className="btn-primary-blue reg-submit-btn">
              Preview Application &amp; Payment →
            </button>
          </form>
        )}

        {mode === 'register' && step === 'preview' && (
          <div className="contact-form-card reg-form-card">
            <div className="crud-form-head">
              <h2>Preview Application &amp; Payment</h2>
              <button type="button" className="crud-cancel-link" onClick={() => setStep('form')}>
                ← Edit Details
              </button>
            </div>
            {formError && <div className="portal-alert-error">{formError}</div>}

            <div className="reg-preview-grid">
              <div>
                <h3>Student &amp; Course Information</h3>
                <dl className="reg-dl">
                  <dt>Full Name</dt><dd>{fullName}</dd>
                  <dt>Name as Per Aadhaar</dt><dd>{aadhaarName}</dd>
                  <dt>Date of Birth</dt><dd>{dob}</dd>
                  <dt>Gender</dt><dd>{gender}</dd>
                  <dt>Father&apos;s Name</dt><dd>{fatherName}</dd>
                  <dt>Mother&apos;s Name</dt><dd>{motherName}</dd>
                  <dt>Address</dt><dd>At: {at}, Po: {po}, Ps: {ps}, Dist: {dist}, Pin: {pin}</dd>
                  <dt>Mobile</dt><dd>{mobile}</dd>
                  <dt>Email Id</dt><dd>{email}</dd>
                  <dt>Selected Course</dt><dd><strong>{course}</strong></dd>
                </dl>
              </div>
              <div className="reg-preview-docs">
                <h3>Uploaded Documents</h3>
                {photoPreviewUrl && (
                  <div className="reg-doc-box">
                    <span>Photo</span>
                    <img src={photoPreviewUrl} alt="Student photo" />
                  </div>
                )}
                {signaturePreviewUrl && (
                  <div className="reg-doc-box">
                    <span>Signature</span>
                    <img src={signaturePreviewUrl} alt="Student signature" />
                  </div>
                )}
                <div className="reg-doc-box">
                  <span>Aadhaar</span>
                  {aadhaarPreviewUrl ? (
                    <img src={aadhaarPreviewUrl} alt="Aadhaar document" />
                  ) : (
                    <p>{aadhaarFile?.name}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="reg-payment-box">
              <h3>Payment Option</h3>
              {(siteSettings?.paymentScannerUrl || siteSettings?.upiId) && (
                <div className="reg-upi-scanner-box">
                  {siteSettings.paymentScannerUrl && (
                    <img
                      src={siteSettings.paymentScannerUrl}
                      alt="Payment QR Scanner"
                      className="reg-upi-qr-img"
                    />
                  )}
                  <div className="reg-upi-details">
                    <strong>Scan &amp; Pay via UPI</strong>
                    {siteSettings.upiId && (
                      <div className="reg-upi-id-row">
                        <span>UPI ID: <code>{siteSettings.upiId}</code></span>
                        <button
                          type="button"
                          className="btn-action-view"
                          onClick={() => {
                            navigator.clipboard?.writeText(siteSettings.upiId)
                            setUpiCopied(true)
                            setTimeout(() => setUpiCopied(false), 1800)
                          }}
                        >
                          {upiCopied ? 'Copied!' : 'Copy UPI ID'}
                        </button>
                      </div>
                    )}
                    {siteSettings.paymentNote && <p>{siteSettings.paymentNote}</p>}
                  </div>
                </div>
              )}
              <div className="reg-grid-3 enquiry-form">
                <label>
                  <span>Payment Method</span>
                  <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                    {PAYMENT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Amount Paid (₹)</span>
                  <input type="number" min="0" placeholder="e.g. 1000 or 0 if paying at academy" value={paymentAmount} onChange={(e) => setPaymentAmount(e.target.value)} />
                </label>
                <label>
                  <span>Transaction / UTR ID (Optional)</span>
                  <input type="text" placeholder="UPI / Bank Reference No." value={transactionId} onChange={(e) => setTransactionId(e.target.value)} />
                </label>
              </div>
            </div>

            <div className="reg-preview-actions">
              <button type="button" className="notif-popup-dismiss-btn" onClick={() => setStep('form')}>
                ← Back to Edit
              </button>
              <button
                type="button"
                className="btn-primary-blue"
                disabled={submitting}
                onClick={handleFinalSubmit}
              >
                {submitting ? 'Submitting Application...' : 'Final Submit'}
              </button>
            </div>
          </div>
        )}

        {mode === 'register' && step === 'submitted' && submittedReg && (
          <div className="contact-form-card reg-form-card reg-success-card">
            <span className="modal-badge">Registration Submitted</span>
            <h2>Thank You, {submittedReg.fullName}!</h2>
            <p>Your registration has been received. Please save your Registration Number to check your status, payment receipt, Era credentials, Admit Card, and Certificate.</p>
            <div className="reg-number-banner">
              <span>Registration Number</span>
              <strong>{submittedReg.registrationNo}</strong>
            </div>
            <div className="reg-preview-actions" style={{ justifyContent: 'center' }}>
              <button
                type="button"
                className="btn-primary-blue"
                onClick={() => {
                  setLookupRegNo(submittedReg.registrationNo)
                  setLookupCheck(submittedReg.mobile)
                  setStatusResult(submittedReg)
                  setMode('status')
                }}
              >
                Check Status Now
              </button>
              <button type="button" className="notif-popup-dismiss-btn" onClick={resetForm}>
                Register Another Student
              </button>
            </div>
          </div>
        )}

        {mode === 'status' && (
          <div className="reg-status-wrap">
            <form className="contact-form-card enquiry-form reg-lookup-card" onSubmit={handleCheckStatus}>
              <h2>Check Registration Status</h2>
              <p>Enter your Registration Number along with your Date of Birth or Mobile Number.</p>
              {statusError && <div className="portal-alert-error">{statusError}</div>}
              <div className="reg-grid-3">
                <label>
                  <span>Registration Number *</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. REG-2026-0001"
                    value={lookupRegNo}
                    onChange={(e) => setLookupRegNo(e.target.value)}
                  />
                </label>
                <label>
                  <span>Mobile Number or DOB (YYYY-MM-DD) *</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 9876543210 or 2004-05-12"
                    value={lookupCheck}
                    onChange={(e) => setLookupCheck(e.target.value)}
                  />
                </label>
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <button type="submit" className="btn-primary-blue" style={{ width: '100%' }} disabled={statusLoading}>
                    {statusLoading ? 'Checking...' : 'Check Status'}
                  </button>
                </div>
              </div>
            </form>

            {statusResult && (
              <div className="contact-form-card reg-status-result">
                <div className="reg-status-tabs">
                  {[
                    { id: 'details', label: '1. Course / Student Details' },
                    { id: 'receipt', label: '2. Payment Receipt' },
                    { id: 'era', label: '3. Era User ID / Password' },
                    { id: 'admit', label: '4. Admit Card' },
                    { id: 'certificate', label: '5. Certificate' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`reg-status-tab-btn ${activeStatusTab === tab.id ? 'is-active' : ''}`}
                      onClick={() => setActiveStatusTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {activeStatusTab === 'details' && (
                  <div className="reg-preview-grid">
                    <div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
                        <span className="modal-badge">{statusResult.registrationNo}</span>
                        <span className={`notif-status-pill ${statusResult.status === 'Approved' ? 'is-live' : statusResult.status === 'Rejected' ? 'is-off' : 'is-scheduled'}`}>
                          Status: {statusResult.status}
                        </span>
                      </div>
                      <dl className="reg-dl">
                        <dt>Student Name</dt><dd>{statusResult.fullName}</dd>
                        <dt>Aadhaar Name</dt><dd>{statusResult.aadhaarName}</dd>
                        <dt>Course</dt><dd><strong>{statusResult.course}</strong></dd>
                        <dt>Date of Birth</dt><dd>{statusResult.dob}</dd>
                        <dt>Gender</dt><dd>{statusResult.gender}</dd>
                        <dt>Father&apos;s Name</dt><dd>{statusResult.fatherName}</dd>
                        <dt>Mother&apos;s Name</dt><dd>{statusResult.motherName}</dd>
                        <dt>Address</dt><dd>At: {statusResult.at}, Po: {statusResult.po}, Ps: {statusResult.ps}, Dist: {statusResult.dist}, Pin: {statusResult.pin}</dd>
                        <dt>Mobile</dt><dd>{statusResult.mobile}</dd>
                        <dt>Email</dt><dd>{statusResult.email}</dd>
                        {statusResult.remarks && (<><dt>Admin Remarks</dt><dd>{statusResult.remarks}</dd></>)}
                      </dl>
                    </div>
                    <div className="reg-preview-docs">
                      {statusResult.photoUrl && (
                        <div className="reg-doc-box">
                          <span>Photo</span>
                          <img src={statusResult.photoUrl} alt="Student" />
                        </div>
                      )}
                      {statusResult.signatureUrl && (
                        <div className="reg-doc-box">
                          <span>Signature</span>
                          <img src={statusResult.signatureUrl} alt="Signature" />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeStatusTab === 'receipt' && (
                  <div className="reg-printable-box">
                    <div className="crud-form-head no-print">
                      <h3>Official Payment Receipt</h3>
                      <button type="button" className="btn-primary-blue" onClick={() => window.print()}>
                        Print Receipt
                      </button>
                    </div>
                    <div className="official-receipt-sheet print-sheet-target">
                      <div className="official-sheet-head">
                        <div className="official-sheet-brand">
                          <img src={logoImg} alt="Smart Logo" className="official-sheet-logo" />
                          <div>
                            <strong>{SITE_BRAND.fullName}</strong>
                            <span>{SITE_BRAND.address} · Ph: {SITE_BRAND.phones.join(' / ')}</span>
                          </div>
                        </div>
                        <span className="official-sheet-tag">PAYMENT RECEIPT</span>
                      </div>

                      <div className="official-receipt-meta">
                        <span>Receipt No: <strong>{statusResult.paymentReceiptNo || '—'}</strong></span>
                        <span>
                          Date:{' '}
                          <strong>
                            {statusResult.paymentDate
                              ? new Date(statusResult.paymentDate).toLocaleDateString()
                              : new Date(statusResult.createdAt || Date.now()).toLocaleDateString()}
                          </strong>
                        </span>
                      </div>

                      <table className="official-receipt-table">
                        <tbody>
                          <tr>
                            <th>Registration No</th>
                            <td><strong>{statusResult.registrationNo}</strong></td>
                            <th>Payment Status</th>
                            <td><strong>{statusResult.paymentStatus}</strong></td>
                          </tr>
                          <tr>
                            <th>Student Name</th>
                            <td>{statusResult.fullName}</td>
                            <th>Father&apos;s Name</th>
                            <td>{statusResult.fatherName}</td>
                          </tr>
                          <tr>
                            <th>Course Enrolled</th>
                            <td>{statusResult.course}</td>
                            <th>Mobile</th>
                            <td>{statusResult.mobile}</td>
                          </tr>
                          <tr>
                            <th>Payment Method</th>
                            <td>{statusResult.paymentMethod}</td>
                            <th>Transaction / UTR ID</th>
                            <td>{statusResult.transactionId || 'N/A'}</td>
                          </tr>
                          <tr className="official-receipt-total">
                            <th colSpan="3">Total Amount Paid</th>
                            <td><strong>₹{statusResult.paymentAmount}</strong></td>
                          </tr>
                        </tbody>
                      </table>

                      <div className="official-sheet-footer">
                        <span>This is a computer-generated receipt from {SITE_BRAND.fullName}.</span>
                        <div className="official-sign-stamp-wrap">
                          <div className="official-sign-stamp-media">
                            {siteSettings?.stampUrl && (
                              <img src={siteSettings.stampUrl} alt="Academy Stamp" className="official-stamp-img" />
                            )}
                            {siteSettings?.digitalSignatureUrl && (
                              <img src={siteSettings.digitalSignatureUrl} alt="Digital Signature" className="official-sign-img" />
                            )}
                          </div>
                          <span>Authorized Signatory</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeStatusTab === 'era' && (
                  <div className="reg-printable-box">
                    <h3>Era Portal Credentials</h3>
                    <p className="table-subtext" style={{ marginBottom: '12px' }}>
                      ERA (eLearning Revolution for All) is the official OKCL / OS-CIT e-learning &amp; practice exam portal. Use these credentials to access your ERA learning sessions.
                    </p>
                    {statusResult.eraUserId ? (
                      <dl className="reg-dl">
                        <dt>Era User ID</dt><dd><strong>{statusResult.eraUserId}</strong></dd>
                        <dt>Era Password</dt><dd><strong>{statusResult.eraPassword || 'Contact Academy'}</strong></dd>
                      </dl>
                    ) : (
                      <p className="portal-empty">
                        Era User ID &amp; Password have not been assigned yet. Once the academy verifies your admission, your ERA login will appear here.
                      </p>
                    )}
                  </div>
                )}

                {activeStatusTab === 'admit' && (
                  <div className="reg-printable-box">
                    <div className="crud-form-head no-print">
                      <h3>Admit Card</h3>
                      {statusResult.admitCardReady && (
                        <button type="button" className="btn-primary-blue" onClick={() => window.print()}>
                          Print Admit Card
                        </button>
                      )}
                    </div>
                    {statusResult.admitCardReady ? (
                      <div className="reg-admit-card print-sheet-target">
                        <div className="official-sheet-head">
                          <div className="official-sheet-brand">
                            <img src={logoImg} alt="Smart Logo" className="official-sheet-logo" />
                            <div>
                              <strong>{SITE_BRAND.fullName}</strong>
                              <span>{SITE_BRAND.address}</span>
                            </div>
                          </div>
                          <span className="official-sheet-tag">ADMIT CARD</span>
                        </div>
                        <div className="reg-admit-body-grid">
                          <dl className="reg-dl">
                            <dt>Registration No</dt><dd>{statusResult.registrationNo}</dd>
                            <dt>Roll Number</dt><dd><strong>{statusResult.rollNumber || 'Pending'}</strong></dd>
                            <dt>Candidate Name</dt><dd>{statusResult.fullName}</dd>
                            <dt>Father&apos;s Name</dt><dd>{statusResult.fatherName}</dd>
                            <dt>Course</dt><dd>{statusResult.course}</dd>
                            <dt>Exam Date</dt><dd>{statusResult.examDate || 'To be announced'}</dd>
                            <dt>Exam Center</dt><dd>{statusResult.examCenter}</dd>
                          </dl>
                          <div className="reg-preview-docs reg-admit-docs">
                            {statusResult.photoUrl && <img src={statusResult.photoUrl} alt="Candidate" className="reg-admit-photo" />}
                            {statusResult.signatureUrl && <img src={statusResult.signatureUrl} alt="Signature" className="reg-admit-sig" />}
                          </div>
                        </div>
                        <div className="official-sheet-footer">
                          <span>Please bring this Admit Card and original Aadhaar ID to the exam center.</span>
                          <div className="official-sign-stamp-wrap">
                            <div className="official-sign-stamp-media">
                              {siteSettings?.stampUrl && (
                                <img src={siteSettings.stampUrl} alt="Academy Stamp" className="official-stamp-img" />
                              )}
                              {siteSettings?.digitalSignatureUrl && (
                                <img src={siteSettings.digitalSignatureUrl} alt="Digital Signature" className="official-sign-img" />
                              )}
                            </div>
                            <span>Center Seal &amp; Sign</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="portal-empty">
                        Admit Card is not yet issued. Once the academy assigns your Roll Number &amp; Exam Date, it will appear here for printing.
                      </p>
                    )}
                  </div>
                )}

                {activeStatusTab === 'certificate' && (
                  <div className="reg-printable-box">
                    <h3>Course Certificate</h3>
                    {statusResult.certificateReady || statusResult.certificateUrl ? (
                      <div className="reg-cert-ready">
                        <dl className="reg-dl">
                          <dt>Certificate No</dt><dd><strong>{statusResult.certificateNo || 'Issued'}</strong></dd>
                          <dt>Student Name</dt><dd>{statusResult.fullName}</dd>
                          <dt>Course</dt><dd>{statusResult.course}</dd>
                        </dl>
                        {statusResult.certificateUrl && (
                          <a
                            href={statusResult.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary-blue"
                            style={{ display: 'inline-block', marginTop: '12px' }}
                          >
                            View / Download Certificate
                          </a>
                        )}
                      </div>
                    ) : (
                      <p className="portal-empty">
                        Certificate will appear here once your course is completed and issued by the academy.
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default RegistrationPage
