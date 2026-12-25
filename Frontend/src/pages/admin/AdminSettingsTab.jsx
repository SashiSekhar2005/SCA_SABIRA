import { useEffect, useMemo, useState } from 'react'
import PasswordInput from '../../components/PasswordInput'

function AdminSettingsTab({
  admin,
  currPass,
  setCurrPass,
  newName,
  setNewName,
  newEmail,
  setNewEmail,
  newPass,
  setNewPass,
  onSubmit,
  siteSettings,
  onSaveSiteSettings,
}) {
  const [upiId, setUpiId] = useState(siteSettings?.upiId || '')
  const [paymentNote, setPaymentNote] = useState(
    siteSettings?.paymentNote ||
      'Scan the QR code or pay to the UPI ID and enter your Transaction / UTR ID.'
  )
  const [scannerFile, setScannerFile] = useState(null)
  const [signatureFile, setSignatureFile] = useState(null)
  const [stampFile, setStampFile] = useState(null)
  const [removeScanner, setRemoveScanner] = useState(false)
  const [removeSignature, setRemoveSignature] = useState(false)
  const [removeStamp, setRemoveStamp] = useState(false)

  useEffect(() => {
    if (!siteSettings) return
    setUpiId(siteSettings.upiId || '')
    setPaymentNote(
      siteSettings.paymentNote ||
        'Scan the QR code or pay to the UPI ID and enter your Transaction / UTR ID.'
    )
    setRemoveScanner(false)
    setRemoveSignature(false)
    setRemoveStamp(false)
  }, [siteSettings])

  const scannerPreview = useMemo(() => {
    if (scannerFile) return URL.createObjectURL(scannerFile)
    if (removeScanner) return ''
    return siteSettings?.paymentScannerUrl || ''
  }, [scannerFile, removeScanner, siteSettings])

  const signaturePreview = useMemo(() => {
    if (signatureFile) return URL.createObjectURL(signatureFile)
    if (removeSignature) return ''
    return siteSettings?.digitalSignatureUrl || ''
  }, [signatureFile, removeSignature, siteSettings])

  const stampPreview = useMemo(() => {
    if (stampFile) return URL.createObjectURL(stampFile)
    if (removeStamp) return ''
    return siteSettings?.stampUrl || ''
  }, [stampFile, removeStamp, siteSettings])

  const handleSavePaymentSettings = async (e) => {
    e.preventDefault()
    const fd = new FormData()
    fd.append('upiId', upiId)
    fd.append('paymentNote', paymentNote)
    if (scannerFile) fd.append('paymentScanner', scannerFile)
    if (signatureFile) fd.append('digitalSignature', signatureFile)
    if (stampFile) fd.append('stamp', stampFile)
    if (removeScanner) fd.append('removeScanner', 'true')
    if (removeSignature) fd.append('removeSignature', 'true')
    if (removeStamp) fd.append('removeStamp', 'true')

    await onSaveSiteSettings(fd)
    setScannerFile(null)
    setSignatureFile(null)
    setStampFile(null)
  }

  return (
    <div className="space-y-6">
      {/* Payment & Official Settings Card */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_20px_rgba(15,33,77,0.05)] sm:p-7">
        <div className="border-b border-slate-100 pb-4">
          <h3 className="text-lg font-extrabold text-[#0f214d]">
            Payment QR / UPI &amp; Official Stamp / Signature
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Configure your UPI Payment Scanner (Registration page) and Digital Signature &amp; Stamp
            (printed on Payment Receipts &amp; Admit Cards).
          </p>
        </div>

        <form className="mt-5 space-y-5" onSubmit={handleSavePaymentSettings}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                UPI ID (for Student Registration Payment)
              </label>
              <input
                type="text"
                placeholder="e.g. smartacademy@okicici or 7978322472@ybl"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Payment Instructions Note
              </label>
              <input
                type="text"
                placeholder="Scan & pay via PhonePe / GPay and enter UTR ID."
                value={paymentNote}
                onChange={(e) => setPaymentNote(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* QR Scanner */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <label className="mb-2 block text-xs font-bold text-[#0f214d]">
                Payment QR / Scanner Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setScannerFile(e.target.files?.[0] || null)
                  if (e.target.files?.[0]) setRemoveScanner(false)
                }}
                className="w-full text-xs text-slate-600 file:mr-2 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#1d4ed8]"
              />
              {scannerPreview && (
                <div className="mt-3 flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-3">
                  <img
                    src={scannerPreview}
                    alt="Payment QR Scanner"
                    className="h-32 w-full rounded-lg object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setScannerFile(null)
                      setRemoveScanner(true)
                    }}
                    className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 hover:bg-rose-100"
                  >
                    Remove QR
                  </button>
                </div>
              )}
            </div>

            {/* Digital Signature */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <label className="mb-2 block text-xs font-bold text-[#0f214d]">
                Authorized Digital Signature
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setSignatureFile(e.target.files?.[0] || null)
                  if (e.target.files?.[0]) setRemoveSignature(false)
                }}
                className="w-full text-xs text-slate-600 file:mr-2 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#1d4ed8]"
              />
              {signaturePreview && (
                <div className="mt-3 flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-3">
                  <img
                    src={signaturePreview}
                    alt="Digital Signature"
                    className="h-32 w-full rounded-lg object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSignatureFile(null)
                      setRemoveSignature(true)
                    }}
                    className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 hover:bg-rose-100"
                  >
                    Remove Sign
                  </button>
                </div>
              )}
            </div>

            {/* Official Stamp */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <label className="mb-2 block text-xs font-bold text-[#0f214d]">
                Official Academy Stamp / Seal
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setStampFile(e.target.files?.[0] || null)
                  if (e.target.files?.[0]) setRemoveStamp(false)
                }}
                className="w-full text-xs text-slate-600 file:mr-2 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#1d4ed8]"
              />
              {stampPreview && (
                <div className="mt-3 flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-3">
                  <img
                    src={stampPreview}
                    alt="Official Stamp"
                    className="h-32 w-full rounded-lg object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setStampFile(null)
                      setRemoveStamp(true)
                    }}
                    className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 hover:bg-rose-100"
                  >
                    Remove Stamp
                  </button>
                </div>
              )}
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#1e40af] sm:w-auto"
            >
              Save Payment &amp; Official Settings
            </button>
          </div>
        </form>
      </div>

      {/* Admin Credentials Card */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_20px_rgba(15,33,77,0.05)] sm:p-7">
        <div className="border-b border-slate-100 pb-4">
          <h3 className="text-lg font-extrabold text-[#0f214d]">
            Replace Admin Name, Email or Password
          </h3>
        </div>

        <form className="mt-5 space-y-4" onSubmit={onSubmit}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                Current Password
              </label>
              <PasswordInput
                required
                placeholder="Enter current password"
                value={currPass}
                onChange={(e) => setCurrPass(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                New Name (optional)
              </label>
              <input
                type="text"
                placeholder={admin.name || 'Academy Admin'}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                New Email (optional)
              </label>
              <input
                type="email"
                placeholder={admin.email || 'admin@example.com'}
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none focus:border-[#1d4ed8] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">
                New Password (optional, min 8 chars)
              </label>
              <PasswordInput
                minLength={8}
                placeholder="Enter new password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#0f214d] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#1d4ed8] sm:w-auto"
          >
            Update Admin Credentials
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminSettingsTab
