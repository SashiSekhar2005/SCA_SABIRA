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
      <section className="flex min-h-[75vh] items-center justify-center bg-[#f4f8ff] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white px-7 py-11 text-center shadow-lg">
          <div
            className="mx-auto mb-3.5 h-9 w-9 animate-spin rounded-full border-3 border-slate-200 border-t-[#1d4ed8]"
            aria-hidden="true"
          />
          <h2 className="text-lg font-extrabold text-[#0f214d]">Restoring Admin Session...</h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Please wait while we load your dashboard.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-[#f4f8ff] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-center gap-3.5">
          <img
            src={logoImg}
            alt="Smart Computer Academy & Studio"
            className="h-12 w-12 rounded-2xl border border-slate-200 bg-white p-1 object-contain"
          />
          <div>
            <span className="block text-xs font-bold text-[#1d4ed8]">
              Smart Computer Academy &amp; Studio
            </span>
            <h1 className="text-2xl font-extrabold text-[#0f214d]">Admin Login</h1>
          </div>
        </div>

        <p className="mt-3 text-sm text-slate-500">
          Sign in with your administrator email and password to continue.
        </p>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
            {error}
          </div>
        )}

        <form className="mt-5 space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Email Address</label>
            <input
              type="email"
              required
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0f214d] outline-none transition-colors focus:border-[#1d4ed8] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0f214d]">Password</label>
            <PasswordInput
              required
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#1d4ed8] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#1e40af]"
          >
            Sign In
          </button>
        </form>
      </div>
      {busyOverlayElement}
    </section>
  )
}

export default AdminLoginView
