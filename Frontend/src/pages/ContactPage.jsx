import { useState } from 'react'
import { buildWhatsAppUrl, SITE_BRAND } from '../data/siteData'
import { api } from '../services/api'

function ContactPage() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [topic, setTopic] = useState('Academy Admission')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await api.submitEnquiry({ name, phone, interest: topic, message })
      setSent(true)
    } catch (err) {
      setError(err.message || 'Unable to send enquiry. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-[#f4f8ff] text-[#0B1F3A] font-['Inter','Noto_Sans_Odia',system-ui,sans-serif]">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#0B1F3A] via-[#114b8b] to-[#0B2247] py-12 text-white sm:py-16">
        <div className="mx-auto w-full max-w-[1220px] px-4 text-center sm:px-6 lg:px-8" lang="or">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-bold text-amber-300">
            📞 ଯୋଗାଯୋଗ · CONTACT US
          </span>
          <h1 className="mt-3 text-2xl leading-tight font-extrabold sm:text-4xl lg:text-[42px]">
            Get in Touch with{' '}
            <span className="text-amber-400">{SITE_BRAND.fullName}</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-[1.75] text-blue-100 sm:text-base">
            କମ୍ପ୍ୟୁଟର କୋର୍ସ ନାମଲେଖା, ବ୍ୟାଚ୍ ସମୟ କିମ୍ବା ଷ୍ଟୁଡିଓ ଭିଡିଓ ଏଡିଟିଂ ବୁକିଂ ପାଇଁ ଆମ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।
          </p>
        </div>
      </section>

      {/* 4 Quick Contact Cards */}
      <section className="mx-auto -mt-7 w-full max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-md">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg">
              📞
            </span>
            <p className="mt-3 text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">
              Call Us
            </p>
            <div className="mt-1 flex flex-col gap-0.5 text-sm font-extrabold text-[#0B1F3A]">
              <a href={`tel:${SITE_BRAND.phones[0]}`} className="hover:text-[#114b8b]">
                {SITE_BRAND.phones[0]}
              </a>
              <a href={`tel:${SITE_BRAND.phones[1]}`} className="hover:text-[#114b8b]">
                {SITE_BRAND.phones[1]}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-md">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-lg">
              💬
            </span>
            <p className="mt-3 text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">
              WhatsApp Chat
            </p>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Fast reply for fees &amp; studio quotes
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#1F7A4D] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
            >
              Chat on WhatsApp →
            </a>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-md">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg">
              ✉️
            </span>
            <p className="mt-3 text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">
              Email Address
            </p>
            <a
              href={`mailto:${SITE_BRAND.email}`}
              className="mt-1.5 block break-all text-sm font-bold text-[#114b8b] hover:underline"
            >
              {SITE_BRAND.email}
            </a>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-md">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-lg">
              ⏰
            </span>
            <p className="mt-3 text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">
              Class &amp; Office Hours
            </p>
            <p className="mt-1 text-xs leading-relaxed font-bold text-[#0B1F3A]">
              {SITE_BRAND.hours}
            </p>
            <span className="mt-1 block text-[11px] font-medium text-slate-500">
              Monday – Saturday
            </span>
          </div>
        </div>
      </section>

      {/* Main Split: Visit Info + Map (Left) & Enquiry Form (Right) */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto grid w-full max-w-[1220px] gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:px-8">
          {/* Left: Center Details & Map */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:p-7">
              <span className="text-xs font-extrabold tracking-wider text-[#114b8b] uppercase">
                Visit Our Center
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#0B1F3A]">
                {SITE_BRAND.fullName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600" lang="or">
                ଛାତ୍ରଛାତ୍ରୀ ଏବଂ ଅଭିଭାବକମାନେ କୋର୍ସ କାଉନସେଲିଂ, ଆଡମିଶନ୍ ଏବଂ ଷ୍ଟୁଡିଓ ବୁକିଂ ପାଇଁ ସୋମବାର ରୁ ଶନିବାର ଆମ କେନ୍ଦ୍ରକୁ ଆସିପାରିବେ।
              </p>

              <div className="mt-5 space-y-3.5 border-t border-slate-100 pt-5 text-sm">
                <div>
                  <p className="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">
                    Center Address
                  </p>
                  <p className="mt-0.5 font-bold text-[#0B1F3A]">{SITE_BRAND.address}</p>
                </div>
                <div>
                  <p className="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">
                    Areas Served
                  </p>
                  <p className="mt-0.5 font-medium text-slate-600">{SITE_BRAND.areasServed}</p>
                </div>
                <div>
                  <p className="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">
                    Teaching Medium
                  </p>
                  <p className="mt-0.5 font-bold text-[#0B1F3A]">{SITE_BRAND.languages}</p>
                </div>
              </div>
            </div>

            {/* Map Card */}
            <a
              href={SITE_BRAND.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="relative h-48 bg-[#e8eef7] p-4">
                <div
                  className="absolute inset-0 opacity-45"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                  }}
                />
                <span className="relative z-10 inline-block rounded-md bg-[#114b8b] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
                  Station Bazar · Sabira
                </span>
                <span className="relative z-10 float-right rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0B1F3A] shadow-xs group-hover:bg-blue-50">
                  Open Google Maps ↗
                </span>
                <div className="relative z-10 mt-9 flex flex-col items-center">
                  <span className="text-2xl" aria-hidden="true">📍</span>
                  <span className="mt-1 rounded-full bg-[#0B1F3A] px-4 py-1.5 text-xs font-bold text-white shadow-md">
                    {SITE_BRAND.fullName}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between bg-[#0B1F3A] px-5 py-3 text-xs font-bold text-amber-300 group-hover:text-amber-200">
                <span>Get Directions on Google Maps</span>
                <span>→</span>
              </div>
            </a>
          </div>

          {/* Right: Enquiry Form */}
          <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-md sm:p-8">
            <span className="text-xs font-extrabold tracking-wider text-[#114b8b] uppercase">
              Quick Enquiry
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#0B1F3A]">Send Us a Message</h2>
            <p className="mt-1.5 text-sm text-slate-600" lang="or">
              କୋର୍ସ ଫିସ୍, ବ୍ୟାଚ୍ ସମୟ କିମ୍ବା ଭିଡିଓ ଏଡିଟିଂ ପ୍ରୋଜେକ୍ଟ ବିଷୟରେ ପଚାରନ୍ତୁ।
            </p>

            {sent ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-xl font-bold text-white">
                  ✓
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-[#0B1F3A]">
                  Thank you, {name || 'friend'}!
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Your enquiry regarding <strong>{topic}</strong> has been received. Our team will contact you soon.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setName('')
                    setPhone('')
                    setMessage('')
                  }}
                  className="mt-5 rounded-xl bg-[#114b8b] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0B1F3A]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                {error && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
                    {error}
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0B1F3A]">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-[#0B1F3A] outline-none transition-colors focus:border-[#114b8b] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0B1F3A]">
                    Phone / WhatsApp Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Enter 10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-[#0B1F3A] outline-none transition-colors focus:border-[#114b8b] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0B1F3A]">
                    Enquiry For
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-[#0B1F3A] outline-none transition-colors focus:border-[#114b8b] focus:bg-white"
                  >
                    <option value="Academy Admission">Academy Admission (OS-CIT / PGDCA)</option>
                    <option value="Course Fee & Batch Timings">Course Fee &amp; Batch Timings</option>
                    <option value="YouTube / Video Editing Quote">
                      YouTube / Video Editing Quote
                    </option>
                    <option value="General Question">General Question</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0B1F3A]">
                    Message
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Tell us your preferred course, batch timing, or video editing project..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-[#0B1F3A] outline-none transition-colors focus:border-[#114b8b] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-extrabold text-white shadow-md transition-colors hover:bg-[#114b8b] disabled:opacity-60"
                >
                  {submitting ? 'Sending Enquiry...' : 'Submit Enquiry →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
