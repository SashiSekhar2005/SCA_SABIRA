import { useState } from 'react'
import { PaginationBar, usePaginatedView, ViewToggleButtons } from '../../components/AdminListControls'

function AdminRegistrationsTab({
  searchTerm,
  setSearchTerm,
  filteredRegistrations,
  onUpdateRegistration,
  onDeleteRegistration,
}) {
  const [selectedReg, setSelectedReg] = useState(null)
  const [status, setStatus] = useState('Pending')
  const [paymentStatus, setPaymentStatus] = useState('Pending')
  const [paymentAmount, setPaymentAmount] = useState('0')
  const [transactionId, setTransactionId] = useState('')
  const [eraUserId, setEraUserId] = useState('')
  const [eraPassword, setEraPassword] = useState('')
  const [admitCardReady, setAdmitCardReady] = useState(false)
  const [rollNumber, setRollNumber] = useState('')
  const [examDate, setExamDate] = useState('')
  const [examCenter, setExamCenter] = useState('')
  const [certificateReady, setCertificateReady] = useState(false)
  const [certificateNo, setCertificateNo] = useState('')
  const [remarks, setRemarks] = useState('')
  const [certFile, setCertFile] = useState(null)

  const {
    viewMode,
    setViewMode,
    pageSize,
    setPageSize,
    page,
    setPage,
    pagedItems: pagedRegistrations,
  } = usePaginatedView(filteredRegistrations, 'grid', 5)

  const openManage = (r) => {
    setSelectedReg(r)
    setStatus(r.status || 'Pending')
    setPaymentStatus(r.paymentStatus || 'Pending')
    setPaymentAmount(String(r.paymentAmount ?? 0))
    setTransactionId(r.transactionId || '')
    setEraUserId(r.eraUserId || '')
    setEraPassword(r.eraPassword || '')
    setAdmitCardReady(Boolean(r.admitCardReady))
    setRollNumber(r.rollNumber || '')
    setExamDate(r.examDate || '')
    setExamCenter(r.examCenter || 'Smart Computer Academy, Sabira')
    setCertificateReady(Boolean(r.certificateReady))
    setCertificateNo(r.certificateNo || '')
    setRemarks(r.remarks || '')
    setCertFile(null)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!selectedReg) return
    const fd = new FormData()
    fd.append('status', status)
    fd.append('paymentStatus', paymentStatus)
    fd.append('paymentAmount', paymentAmount || '0')
    fd.append('transactionId', transactionId)
    fd.append('eraUserId', eraUserId)
    fd.append('eraPassword', eraPassword)
    fd.append('admitCardReady', String(admitCardReady))
    fd.append('rollNumber', rollNumber)
    fd.append('examDate', examDate)
    fd.append('examCenter', examCenter)
    fd.append('certificateReady', String(certificateReady))
    fd.append('certificateNo', certificateNo)
    fd.append('remarks', remarks)
    if (certFile) fd.append('file', certFile)

    await onUpdateRegistration(selectedReg, fd)
    setSelectedReg(null)
  }

  return (
    <div className="dash-fullpage-section">
      <div className="dash-section-toolbar">
        <input
          type="search"
          className="crud-search-input"
          placeholder="Search registrations by Reg No, name, mobile, or course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {!selectedReg && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
      </div>

      {selectedReg ? (
        <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSave}>
          <div className="crud-form-head">
            <h3>Manage Registration: {selectedReg.registrationNo}</h3>
            <button type="button" className="crud-cancel-link" onClick={() => setSelectedReg(null)}>
              Back to List
            </button>
          </div>

          <div className="reg-admin-summary">
            <div>
              <strong>{selectedReg.fullName}</strong> ({selectedReg.gender}, DOB: {selectedReg.dob})
              <br />
              <span>Course: <strong>{selectedReg.course}</strong> • Mobile: {selectedReg.mobile} • Email: {selectedReg.email}</span>
              <br />
              <span>Parents: {selectedReg.fatherName} / {selectedReg.motherName}</span>
              <br />
              <span>Address: At {selectedReg.at}, Po {selectedReg.po}, Ps {selectedReg.ps}, Dist {selectedReg.dist}, Pin {selectedReg.pin}</span>
            </div>
            <div className="reg-admin-docs-links">
              {selectedReg.photoUrl && <a href={selectedReg.photoUrl} target="_blank" rel="noopener noreferrer" className="btn-action-view">Photo</a>}
              {selectedReg.signatureUrl && <a href={selectedReg.signatureUrl} target="_blank" rel="noopener noreferrer" className="btn-action-view">Signature</a>}
              {selectedReg.aadhaarUrl && <a href={selectedReg.aadhaarUrl} target="_blank" rel="noopener noreferrer" className="btn-action-view">Aadhaar</a>}
            </div>
          </div>

          <div className="crud-form-row-2">
            <label>
              <span>Application Status</span>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="Pending">Pending</option>
                <option value="Verified">Verified</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </label>
            <label>
              <span>Payment Status</span>
              <select value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)}>
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
                <option value="Partial">Partial</option>
              </select>
            </label>
          </div>

          <div className="crud-form-row-2">
            <label>
              <span>Amount Paid (₹)</span>
              <input type="number" min="0" value={paymentAmount} onChange={(e) => setPaymentAmount(e.target.value)} />
            </label>
            <label>
              <span>Transaction / Receipt Reference</span>
              <input type="text" value={transactionId} onChange={(e) => setTransactionId(e.target.value)} />
            </label>
          </div>

          <div className="crud-form-row-2">
            <label>
              <span>Era User ID</span>
              <input type="text" placeholder="Assign Era User ID" value={eraUserId} onChange={(e) => setEraUserId(e.target.value)} />
            </label>
            <label>
              <span>Era Password</span>
              <input type="text" placeholder="Assign Era Password" value={eraPassword} onChange={(e) => setEraPassword(e.target.value)} />
            </label>
          </div>

          <div className="crud-form-row-2">
            <label>
              <span>Roll Number (Admit Card)</span>
              <input type="text" placeholder="e.g. SCA-2026-01" value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} />
            </label>
            <label>
              <span>Exam Date</span>
              <input type="text" placeholder="e.g. 25 Dec 2026" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
            </label>
          </div>

          <div className="crud-form-row-2">
            <label>
              <span>Exam Center</span>
              <input type="text" value={examCenter} onChange={(e) => setExamCenter(e.target.value)} />
            </label>
            <label>
              <span>Certificate Number (Optional)</span>
              <input type="text" placeholder="e.g. CERT-2026-001" value={certificateNo} onChange={(e) => setCertificateNo(e.target.value)} />
            </label>
          </div>

          <label>
            <span>Upload Certificate File (Optional PDF/Image)</span>
            <input type="file" accept="application/pdf,image/*" onChange={(e) => setCertFile(e.target.files?.[0] || null)} />
          </label>

          <label>
            <span>Admin Remarks</span>
            <textarea rows="2" placeholder="Notes for student..." value={remarks} onChange={(e) => setRemarks(e.target.value)} />
          </label>

          <div className="crud-form-row-2">
            <label className="crud-checkbox-row">
              <input type="checkbox" checked={admitCardReady} onChange={(e) => setAdmitCardReady(e.target.checked)} />
              <span>Issue Admit Card (Visible in Check Status)</span>
            </label>
            <label className="crud-checkbox-row">
              <input type="checkbox" checked={certificateReady} onChange={(e) => setCertificateReady(e.target.checked)} />
              <span>Mark Certificate Ready</span>
            </label>
          </div>

          <button type="submit" className="btn-primary-blue">
            Save Registration Updates
          </button>
        </form>
      ) : (
        <div className="portal-list-panel">
          {filteredRegistrations.length === 0 ? (
            <p className="portal-empty">No student registrations submitted yet.</p>
          ) : viewMode === 'grid' ? (
            <div className="dash-fullpage-grid">
              {pagedRegistrations.map((r) => (
                <article key={r.id} className="dash-item-card">
                  {r.photoUrl && <img src={r.photoUrl} alt={r.fullName} className="dash-item-cover" />}
                  <div className="dash-item-body">
                    <div className="notif-card-badges">
                      <span className="modal-badge">{r.registrationNo}</span>
                      <span className={`notif-status-pill ${r.status === 'Approved' ? 'is-live' : r.status === 'Rejected' ? 'is-off' : 'is-scheduled'}`}>
                        {r.status}
                      </span>
                    </div>
                    <h4>{r.fullName}</h4>
                    <p className="notif-card-sub">{r.course}</p>
                    <p>Mobile: {r.mobile} • Payment: {r.paymentStatus} (₹{r.paymentAmount})</p>
                    <div className="notif-card-meta">
                      <span>Era ID: {r.eraUserId || 'Not assigned'}</span>
                      <span>Admit Card: {r.admitCardReady ? 'Issued' : 'Pending'} • Cert: {r.certificateReady ? 'Ready' : 'Pending'}</span>
                    </div>
                    <div className="admin-actions-row">
                      <button type="button" className="btn-action-edit" onClick={() => openManage(r)}>
                        Manage / Approve
                      </button>
                      <button type="button" className="btn-action-delete" onClick={() => onDeleteRegistration(r)}>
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
                    <th>Reg No</th>
                    <th>Student</th>
                    <th>Course</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedRegistrations.map((r, idx) => (
                    <tr key={r.id}>
                      <td className="nowrap-cell"><strong>{(page - 1) * pageSize + idx + 1}</strong></td>
                      <td className="nowrap-cell"><strong>{r.registrationNo}</strong></td>
                      <td>
                        <strong>{r.fullName}</strong>
                        <div className="table-subtext">{r.mobile}</div>
                      </td>
                      <td>{r.course}</td>
                      <td>{r.paymentStatus} (₹{r.paymentAmount})</td>
                      <td>
                        <span className={`notif-status-pill ${r.status === 'Approved' ? 'is-live' : r.status === 'Rejected' ? 'is-off' : 'is-scheduled'}`}>
                          {r.status}
                        </span>
                      </td>
                      <td>
                        <div className="admin-actions-row">
                          <button type="button" className="btn-action-edit" onClick={() => openManage(r)}>Manage / Approve</button>
                          <button type="button" className="btn-action-delete" onClick={() => onDeleteRegistration(r)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <PaginationBar
            totalItems={filteredRegistrations.length}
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

export default AdminRegistrationsTab
