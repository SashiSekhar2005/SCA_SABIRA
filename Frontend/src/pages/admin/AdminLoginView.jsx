import logoImg from '../../assets/Logo.png'
import PasswordInput from '../../components/PasswordInput'

function AdminLoginView({
  authChecking,
  token,
  error,
  email,
  setEmail,
  password,
  setPassword,
  onSubmit,
  busyOverlayElement,
}) {
  if (authChecking && token) {
    return (
      <section className="login-screen-section">
        <div className="container">
          <div className="login-panel-card" style={{ textAlign: 'center', padding: '44px 28px' }}>
            <div className="admin-busy-spinner" style={{ margin: '0 auto 14px' }} aria-hidden="true" />
            <h2 style={{ margin: '0 0 6px', fontSize: '18px' }}>Restoring Admin Session...</h2>
            <p className="login-panel-sub" style={{ margin: 0 }}>
              Please wait while we load your dashboard.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="login-screen-section">
      <div className="container">
        <div className="login-panel-card">
          <div className="login-panel-brand">
            <img src={logoImg} alt="Smart Computer Academy & Studio" className="login-panel-logo" />
            <div>
              <span className="login-panel-kicker">Smart Computer Academy &amp; Studio</span>
              <h1>Admin Login</h1>
            </div>
          </div>
          <p className="login-panel-sub">
            Sign in with your administrator email and password to continue.
          </p>
          {error && <div className="portal-alert-error">{error}</div>}
          <form className="enquiry-form" onSubmit={onSubmit}>
            <label>
              <span>Email Address</span>
              <input
                type="email"
                required
                placeholder="Enter admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              <span>Password</span>
              <PasswordInput
                required
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <button type="submit" className="btn-primary-blue login-submit-btn">
              Sign In
            </button>
          </form>
        </div>
      </div>
      {busyOverlayElement}
    </section>
  )
}

export default AdminLoginView
