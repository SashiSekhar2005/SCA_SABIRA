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
    <div className="admin-settings-stack">
      <div className="contact-form-card admin-settings-wide-card">
        <div className="crud-form-head">
          <div>
            <h3>Payment QR / UPI &amp; Official Stamp / Signature</h3>
            <p className="table-subtext">
              Configure your UPI Payment Scanner (Registration page) and Digital Signature &amp; Stamp (printed on Payment Receipts &amp; Admit Cards).
            </p>
          </div>
        </div>

        <form className="enquiry-form" onSubmit={handleSavePaymentSettings}>
          <div className="crud-form-row-2">
            <label>
              <span>UPI ID (for Student Registration Payment)</span>
              <input
                type="text"
                placeholder="e.g. smartacademy@okicici or 7978322472@ybl"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
              />
            </label>

            <label>
              <span>Payment Instructions Note</span>
              <input
                type="text"
                placeholder="Scan & pay via PhonePe / GPay and enter UTR ID."
                value={paymentNote}
                onChange={(e) => setPaymentNote(e.target.value)}
              />
            </label>
          </div>

          <div className="reg-grid-3">
            <div className="settings-upload-block">
              <label>
                <span>Payment QR / Scanner Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    setScannerFile(e.target.files?.[0] || null)
                    if (e.target.files?.[0]) setRemoveScanner(false)
                  }}
                />
              </label>
              {scannerPreview && (
                <div className="notif-form-image-preview">
                  <img src={scannerPreview} alt="Payment QR Scanner" />
                  <button
                    type="button"
                    className="btn-action-delete"
                    onClick={() => {
                      setScannerFile(null)
                      setRemoveScanner(true)
                    }}
                  >
                    Remove QR
                  </button>
                </div>
              )}
            </div>

            <div className="settings-upload-block">
              <label>
                <span>Authorized Digital Signature</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    setSignatureFile(e.target.files?.[0] || null)
                    if (e.target.files?.[0]) setRemoveSignature(false)
                  }}
                />
              </label>
              {signaturePreview && (
                <div className="notif-form-image-preview">
                  <img src={signaturePreview} alt="Digital Signature" style={{ objectFit: 'contain' }} />
                  <button
                    type="button"
                    className="btn-action-delete"
                    onClick={() => {
                      setSignatureFile(null)
                      setRemoveSignature(true)
                    }}
                  >
                    Remove Sign
                  </button>
                </div>
              )}
            </div>

            <div className="settings-upload-block">
              <label>
                <span>Official Academy Stamp / Seal</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    setStampFile(e.target.files?.[0] || null)
                    if (e.target.files?.[0]) setRemoveStamp(false)
                  }}
                />
              </label>
              {stampPreview && (
                <div className="notif-form-image-preview">
                  <img src={stampPreview} alt="Official Stamp" style={{ objectFit: 'contain' }} />
                  <button
                    type="button"
                    className="btn-action-delete"
                    onClick={() => {
                      setStampFile(null)
                      setRemoveStamp(true)
                    }}
                  >
                    Remove Stamp
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="admin-settings-submit-row">
            <button type="submit" className="btn-primary-blue">
              Save Payment &amp; Official Settings
            </button>
          </div>
        </form>
      </div>

      <div className="contact-form-card admin-settings-wide-card">
        <div className="crud-form-head">
          <h3>Replace Admin Name, Email or Password</h3>
        </div>
        <form className="enquiry-form" onSubmit={onSubmit}>
          <div className="crud-form-row-2">
            <label>
              <span>Current Password</span>
              <PasswordInput
                required
                placeholder="Enter current password"
                value={currPass}
                onChange={(e) => setCurrPass(e.target.value)}
              />
            </label>
            <label>
              <span>New Name (optional)</span>
              <input
                type="text"
                placeholder={admin.name || 'Academy Admin'}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
            </label>
          </div>
          <div className="crud-form-row-2">
            <label>
              <span>New Email (optional)</span>
              <input
                type="email"
                placeholder={admin.email || 'admin@example.com'}
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
              />
            </label>
            <label>
              <span>New Password (optional, min 8 chars)</span>
              <PasswordInput
                minLength={8}
                placeholder="Enter new password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
              />
            </label>
          </div>
          <div className="admin-settings-submit-row">
            <button type="submit" className="btn-primary-blue">
              Update Admin Credentials
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AdminSettingsTab
