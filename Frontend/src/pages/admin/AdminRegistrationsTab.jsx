import { useState } from 'react'
import { PaginationBar, usePaginatedView, ViewToggleButtons } from '../../components/AdminListControls'
import PasswordInput from '../../components/PasswordInput'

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
  const [studentPassword, setStudentPassword] = useState('')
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
    setStudentPassword('')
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
    if (studentPassword.trim()) fd.append('studentPassword', studentPassword.trim())
    if (certFile) fd.append('file', certFile)

    await onUpdateRegistration(selectedReg, fd)
    setSelectedReg(null)
  }

  const statusPillClass = (val) =>
    val === 'Approved'
      ? 'bg-emerald-50 text-emerald-700'
      : val === 'Rejected'
        ? 'bg-rose-50 text-rose-600'
        : 'bg-amber-50 text-amber-700'

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0f214d] shadow-2xs outline-none placeholder:text-slate-400 focus:border-[#1d4ed8] sm:max-w-sm"
          placeholder="Search registrations by Reg No, name, mobile, or course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {!selectedReg && <ViewToggleButtons viewMode={viewMode} setViewMode={setViewMode} />}
      </div>

      {selectedReg ? (
        <form
          className="w-full space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          onSubmit={handleSave}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-lg font-extrabold text-[#0f214d]">
              Manage Registration: {selectedReg.registrationNo}
            </h3>
            <button
              type="button"
              onClick={() => setSelectedReg(null)}
              className="text-xs font-bold text-[#1d4ed8] hover:underline"
            >
              Back to List
            </button>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-100 bg-[#f4f8ff] p-4 text-xs leading-relaxed text-slate-700 sm:flex-row sm:items-center">
            <div>
              <strong className="text-sm text-[#0f214d]">{selectedReg.fullName}</strong> (
              {selectedReg.gender}, DOB: {selectedReg.dob})
              <br />
              <span>
                Course: <strong className="text-[#0f214d]">{selectedReg.course}</strong> • Mobile:{' '}
                {selectedReg.mobile} • Email: {selectedReg.email}
              </span>
              <br />
              <span>
                Parents: {selectedReg.fatherName} / {selectedReg.motherName}
              </span>
              <br />
              <span>
                Address: At {selectedReg.at}, Po {selectedReg.po}, Ps {selectedReg.ps}, Dist{' '}
                {selectedReg.dist}, Pin {selectedReg.pin}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedReg.photoUrl && (
                <a
                  href={selectedReg.photoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0f214d] hover:bg-slate-50"
                >
                  Photo
                </a>
              )}
              {selectedReg.signatureUrl && (
                <a
                  href={selectedReg.signatureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0f214d] hover:bg-slate-50"
                >
                  Signature
                </a>
              )}
              {selectedReg.aadhaarUrl && (
                <a
                  href={selectedReg.aadhaarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0f214d] hover:bg-slate-50"
                >
                  Aadhaar
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Application Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              >
                <option value="Pending">Pending</option>
                <option value="Verified">Verified</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Payment Status
              </label>
              <select
                value={paymentStatus}
                onChange={(e) => setPaymentStatus(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              >
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
                <option value="Partial">Partial</option>
              </select>
            </div>
          </div>

          {status === 'Approved' && (
            <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4">
              <label className="mb-1.5 block text-xs font-extrabold text-[#0f214d]">
                Student Portal Login Password (Sent to Student Email)
              </label>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <PasswordInput
                    value={studentPassword}
                    onChange={(e) => setStudentPassword(e.target.value)}
                    placeholder={
                      selectedReg.status === 'Approved'
                        ? 'Enter new password to reset & email (leave blank to keep current)'
                        : 'Set login password (leave blank to use mobile number)'
                    }
                    className="w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8]"
                  />
                </div>
                {selectedReg.mobile && (
                  <button
                    type="button"
                    onClick={() => setStudentPassword(selectedReg.mobile)}
                    className="shrink-0 rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                  >
                    Use Mobile ({selectedReg.mobile})
                  </button>
                )}
              </div>
              <p className="mt-1.5 text-[11px] font-medium text-slate-600">
                When saved as Approved, a Student ID is created/updated in the Students section and the Student ID + Password are emailed to{' '}
                <strong>{selectedReg.email || 'the student'}</strong>.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Amount Paid (₹)
              </label>
              <input
                type="number"
                min="0"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Transaction / Receipt Reference
              </label>
              <input
                type="text"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Era User ID</label>
              <input
                type="text"
                placeholder="Assign Era User ID"
                value={eraUserId}
                onChange={(e) => setEraUserId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Era Password</label>
              <input
                type="text"
                placeholder="Assign Era Password"
                value={eraPassword}
                onChange={(e) => setEraPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Roll Number (Admit Card)
              </label>
              <input
                type="text"
                placeholder="e.g. SCA-2026-01"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Exam Date</label>
              <input
                type="text"
                placeholder="e.g. 25 Dec 2026"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Exam Center</label>
              <input
                type="text"
                value={examCenter}
                onChange={(e) => setExamCenter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Certificate Number (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. CERT-2026-001"
                value={certificateNo}
                onChange={(e) => setCertificateNo(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
              Upload Certificate File (Optional PDF/Image)
            </label>
            <input
              type="file"
              accept="application/pdf,image/*"
              onChange={(e) => setCertFile(e.target.files?.[0] || null)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#1d4ed8]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Admin Remarks</label>
            <textarea
              rows="2"
              placeholder="Notes for student..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-[#0f214d]">
              <input
                type="checkbox"
                checked={admitCardReady}
                onChange={(e) => setAdmitCardReady(e.target.checked)}
                className="h-4 w-4 accent-[#1d4ed8]"
              />
              <span>Issue Admit Card (Visible in Check Status)</span>
            </label>
            <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-[#0f214d]">
              <input
                type="checkbox"
                checked={certificateReady}
                onChange={(e) => setCertificateReady(e.target.checked)}
                className="h-4 w-4 accent-[#1d4ed8]"
              />
              <span>Mark Certificate Ready</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#1e40af] sm:w-auto"
          >
            Save Registration Updates
          </button>
        </form>
      ) : (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_20px_rgba(15,33,77,0.05)] sm:p-6">
          {filteredRegistrations.length === 0 ? (
            <p className="py-8 text-center text-sm font-medium text-slate-500">
              No student registrations submitted yet.
            </p>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pagedRegistrations.map((r) => (
                <article
                  key={r.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 transition-shadow hover:shadow-md"
                >
                  {r.photoUrl && (
                    <img src={r.photoUrl} alt={r.fullName} className="h-44 w-full object-cover" />
                  )}
                  <div className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-[11px] font-bold text-[#1d4ed8]">
                        {r.registrationNo}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${statusPillClass(r.status)}`}
                      >
                        {r.status}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-base font-extrabold text-[#0f214d]">{r.fullName}</h4>
                    <p className="mt-0.5 text-xs font-bold text-[#1d4ed8]">{r.course}</p>
                    <p className="mt-1 text-xs text-slate-600">
                      Mobile: {r.mobile} • Payment: {r.paymentStatus} (₹{r.paymentAmount})
                    </p>
                    <div className="mt-2 flex flex-col gap-0.5 text-[11px] text-slate-500">
                      <span>Era ID: {r.eraUserId || 'Not assigned'}</span>
                      <span>
                        Admit Card: {r.admitCardReady ? 'Issued' : 'Pending'} • Cert:{' '}
                        {r.certificateReady ? 'Ready' : 'Pending'}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3">
                      <button
                        type="button"
                        onClick={() => openManage(r)}
                        className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                      >
                        Manage / Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRegistration(r)}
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
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
                    <th className="px-4 py-3">Sl. No</th>
                    <th className="px-4 py-3">Reg No</th>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Course</th>
                    <th className="px-4 py-3">Payment</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {pagedRegistrations.map((r, idx) => (
                    <tr key={r.id} className="transition-colors hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 font-bold whitespace-nowrap text-[#0f214d]">
                        {(page - 1) * pageSize + idx + 1}
                      </td>
                      <td className="px-4 py-3.5 font-extrabold whitespace-nowrap text-[#0f214d]">
                        {r.registrationNo}
                      </td>
                      <td className="px-4 py-3.5">
                        <strong className="block font-extrabold text-[#0f214d]">{r.fullName}</strong>
                        <span className="block text-xs text-slate-500">{r.mobile}</span>
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">{r.course}</td>
                      <td className="px-4 py-3.5 text-slate-700">
                        {r.paymentStatus} (₹{r.paymentAmount})
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold ${statusPillClass(r.status)}`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openManage(r)}
                            className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-100"
                          >
                            Manage / Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRegistration(r)}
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
