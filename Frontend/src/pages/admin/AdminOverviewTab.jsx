import PieChartCard from '../../components/PieChartCard'

function AdminOverviewTab({
  admin,
  dashboardData,
  healthInfo,
  materials,
  students,
  galleryPhotos,
  videos,
  certificates,
  notifications = [],
  registrations = [],
  breakdownChart,
  setBreakdownChart,
  selectTab,
}) {
  const pendingRegistrations = registrations.filter((r) => r.status === 'Pending').length
  const liveNotifications = notifications.filter((n) => n.isActive).length

  const kpiCards = [
    {
      tab: 'materials',
      label: 'COURSE PDFS',
      value: dashboardData?.totals?.materials ?? materials.length,
      valueClass: 'text-[#6d28d9]',
      sub: 'Upload PDF notes →',
    },
    {
      tab: 'students',
      label: 'STUDENTS',
      value: dashboardData?.totals?.students ?? students.length,
      valueClass: 'text-[#059669]',
      sub: `Active: ${dashboardData?.totals?.activeStudents ?? students.filter((s) => s.isActive).length}`,
    },
    {
      tab: 'registrations',
      label: 'REGISTRATIONS',
      value: registrations.length,
      valueClass: 'text-[#1d4ed8]',
      sub: `Pending: ${pendingRegistrations} →`,
    },
    {
      tab: 'certificates',
      label: 'CERTIFICATES',
      value: dashboardData?.totals?.certificates ?? certificates.length,
      valueClass: 'text-[#059669]',
      sub: 'Issue & manage certificates →',
    },
    {
      tab: 'notifications',
      label: 'POPUP NOTIFICATIONS',
      value: notifications.length,
      valueClass: 'text-[#6d28d9]',
      sub: `Active (ON): ${liveNotifications} →`,
    },
    {
      tab: 'gallery',
      label: 'GALLERY PHOTOS',
      value: dashboardData?.totals?.gallery ?? galleryPhotos.length,
      valueClass: 'text-[#f97316]',
      sub: 'Upload lab & event photos →',
    },
    {
      tab: 'videos',
      label: 'STUDIO & ACADEMY VIDEOS',
      value: dashboardData?.totals?.videos ?? videos.length,
      valueClass: 'text-[#0f214d]',
      sub: 'Upload videos →',
    },
  ]

  return (
    <div className="space-y-6">
      {/* KPI Cards Grid (Total Courses removed, responsive Tailwind layout) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {kpiCards.map((card) => (
          <button
            key={card.tab}
            type="button"
            onClick={() => selectTab(card.tab)}
            className="flex flex-col items-start rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-[0_2px_10px_rgba(15,33,77,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-[0_10px_24px_rgba(15,33,77,0.08)]"
          >
            <span className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
              {card.label}
            </span>
            <strong className={`mt-2 text-3xl leading-none font-black ${card.valueClass}`}>
              {card.value}
            </strong>
            <span className="mt-2.5 text-xs font-medium text-slate-500">{card.sub}</span>
          </button>
        ))}
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <PieChartCard
          title="Content Distribution"
          subtitle="Regulated live from MongoDB (SCA)"
          data={
            dashboardData?.charts?.contentDistribution || [
              { label: 'Course PDFs', value: materials.length, color: '#6d28d9' },
              { label: 'Students', value: students.length, color: '#059669' },
              { label: 'Certificates', value: certificates.length, color: '#0284c7' },
              { label: 'Gallery', value: galleryPhotos.length, color: '#f97316' },
              { label: 'Videos', value: videos.length, color: '#0f214d' },
            ]
          }
          emptyLabel="Add students or media to view distribution."
        />

        <PieChartCard
          title="Category Breakdown"
          subtitle="Live backend analytics"
          data={dashboardData?.charts?.[breakdownChart] || []}
          emptyLabel="No records in this category yet."
          headerSlot={
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'studentsByCourse', label: 'Students / Course' },
                { id: 'materialsByCategory', label: 'PDFs / Type' },
                { id: 'videosBySection', label: 'Videos / Section' },
                { id: 'galleryByCategory', label: 'Gallery / Category' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBreakdownChart(opt.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                    breakdownChart === opt.id
                      ? 'bg-[#0f214d] text-white shadow-2xs'
                      : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          }
        />
      </div>

      {/* Bottom Panels: Quick Actions & Account Status */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_10px_rgba(15,33,77,0.04)] sm:p-6">
          <h3 className="text-base font-extrabold text-[#0f214d]">Quick Actions</h3>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => selectTab('materials', true)}
              className="rounded-xl bg-[#1d4ed8] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-colors hover:bg-[#1e40af] sm:text-sm"
            >
              + Upload Course PDF
            </button>
            <button
              type="button"
              onClick={() => selectTab('students', true)}
              className="rounded-xl border border-blue-200 bg-white px-4 py-2 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-50 sm:text-sm"
            >
              + Register Student
            </button>
            <button
              type="button"
              onClick={() => selectTab('notifications', true)}
              className="rounded-xl border border-blue-200 bg-white px-4 py-2 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-50 sm:text-sm"
            >
              + Add Notification
            </button>
            <button
              type="button"
              onClick={() => selectTab('registrations')}
              className="rounded-xl border border-blue-200 bg-white px-4 py-2 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-50 sm:text-sm"
            >
              Review Registrations
            </button>
            <button
              type="button"
              onClick={() => selectTab('certificates', true)}
              className="rounded-xl border border-blue-200 bg-white px-4 py-2 text-xs font-bold text-[#1d4ed8] transition-colors hover:bg-blue-50 sm:text-sm"
            >
              + Issue Certificate
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_10px_rgba(15,33,77,0.04)] sm:p-6">
          <h3 className="text-base font-extrabold text-[#0f214d]">Account &amp; System Status</h3>
          <ul className="mt-4 divide-y divide-slate-100 text-xs sm:text-sm">
            <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <span className="font-medium text-slate-500">Admin Email:</span>
              <strong className="break-all font-bold text-[#0f214d]">{admin.email}</strong>
            </li>
            <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <span className="font-medium text-slate-500">Credential Source:</span>
              <strong className="font-bold text-[#0f214d]">
                {admin.isSeeded ? '.env System Seeded' : 'Custom Replaced'}
              </strong>
            </li>
            <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <span className="font-medium text-slate-500">MongoDB Database:</span>
              <strong className="font-bold text-[#0f214d]">{healthInfo?.database || 'SCA'}</strong>
            </li>
            <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <span className="font-medium text-slate-500">Email Notifications:</span>
              <strong className="font-bold text-[#0f214d]">
                {healthInfo?.smtpConfigured ? 'SMTP Ready' : 'Set SMTP_PASS in .env'}
              </strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default AdminOverviewTab
