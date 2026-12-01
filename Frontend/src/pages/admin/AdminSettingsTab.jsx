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
}) {
  return (
    <div className="portal-auth-card" style={{ margin: 0 }}>
      <h3>Replace Admin Name, Email or Password</h3>
      <form className="enquiry-form" onSubmit={onSubmit}>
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
          <input type="text" placeholder={admin.name || 'Academy Admin'} value={newName} onChange={(e) => setNewName(e.target.value)} />
        </label>
        <label>
          <span>New Email (optional)</span>
          <input type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} />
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
        <button type="submit" className="btn-primary-blue">Update Admin Credentials</button>
      </form>
    </div>
  )
}

export default AdminSettingsTab
