import PieChartCard from '../../components/PieChartCard'

function AdminOverviewTab({
  admin,
  dashboardData,
  healthInfo,
  courses,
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

  return (
    <div className="dash-overview">
      <div className="dash-kpi-grid">
        <button type="button" className="dash-kpi-card" onClick={() => selectTab('courses')}>
          <span className="dash-kpi-label">Total Courses</span>
          <strong className="dash-kpi-value text-blue">
            {dashboardData?.totals?.courses ?? courses.length}
          </strong>
          <span className="dash-kpi-sub">Manage courses &amp; photos →</span>
        </button>

        <button type="button" className="dash-kpi-card" onClick={() => selectTab('materials')}>
          <span className="dash-kpi-label">Course PDFs</span>
          <strong className="dash-kpi-value text-purple">
            {dashboardData?.totals?.materials ?? materials.length}
          </strong>
          <span className="dash-kpi-sub">Upload PDF notes →</span>
        </button>

        <button type="button" className="dash-kpi-card" onClick={() => selectTab('students')}>
          <span className="dash-kpi-label">Students</span>
          <strong className="dash-kpi-value text-emerald">
            {dashboardData?.totals?.students ?? students.length}
          </strong>
          <span className="dash-kpi-sub">
            Active: {dashboardData?.totals?.activeStudents ?? students.filter((s) => s.isActive).length}
          </span>
        </button>

        <button type="button" className="dash-kpi-card" onClick={() => selectTab('registrations')}>
          <span className="dash-kpi-label">Registrations</span>
          <strong className="dash-kpi-value text-blue">
            {registrations.length}
          </strong>
          <span className="dash-kpi-sub">
            Pending: {pendingRegistrations} →
          </span>
        </button>

        <button type="button" className="dash-kpi-card" onClick={() => selectTab('certificates')}>
          <span className="dash-kpi-label">Certificates</span>
          <strong className="dash-kpi-value text-emerald">
            {dashboardData?.totals?.certificates ?? certificates.length}
          </strong>
          <span className="dash-kpi-sub">Issue &amp; manage certificates →</span>
        </button>

        <button type="button" className="dash-kpi-card" onClick={() => selectTab('notifications')}>
          <span className="dash-kpi-label">Popup Notifications</span>
          <strong className="dash-kpi-value text-purple">
            {notifications.length}
          </strong>
          <span className="dash-kpi-sub">
            Active (ON): {liveNotifications} →
          </span>
        </button>

        <button type="button" className="dash-kpi-card" onClick={() => selectTab('gallery')}>
          <span className="dash-kpi-label">Gallery Photos</span>
          <strong className="dash-kpi-value text-orange">
            {dashboardData?.totals?.gallery ?? galleryPhotos.length}
          </strong>
          <span className="dash-kpi-sub">Upload lab &amp; event photos →</span>
        </button>

        <button type="button" className="dash-kpi-card" onClick={() => selectTab('videos')}>
          <span className="dash-kpi-label">Studio &amp; Academy Videos</span>
          <strong className="dash-kpi-value text-navy">
            {dashboardData?.totals?.videos ?? videos.length}
          </strong>
          <span className="dash-kpi-sub">Upload videos →</span>
        </button>
      </div>

      <div className="dash-charts-grid">
        <PieChartCard
          title="Content Distribution"
          subtitle="Regulated live from MongoDB (SCA)"
          data={
            dashboardData?.charts?.contentDistribution || [
              { label: 'Courses', value: courses.length, color: '#1d4ed8' },
              { label: 'Course PDFs', value: materials.length, color: '#6d28d9' },
              { label: 'Students', value: students.length, color: '#059669' },
              { label: 'Gallery', value: galleryPhotos.length, color: '#f97316' },
              { label: 'Videos', value: videos.length, color: '#0f214d' },
            ]
          }
          emptyLabel="Add courses, students, or media to view distribution."
        />

        <PieChartCard
          title="Category Breakdown"
          subtitle="Live backend analytics"
          data={dashboardData?.charts?.[breakdownChart] || []}
          emptyLabel="No records in this category yet."
          headerSlot={
            <div className="dash-chart-tabs">
              {[
                { id: 'studentsByCourse', label: 'Students / Course' },
                { id: 'materialsByCategory', label: 'PDFs / Type' },
                { id: 'videosBySection', label: 'Videos / Section' },
                { id: 'galleryByCategory', label: 'Gallery / Category' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`dash-chart-tab ${breakdownChart === opt.id ? 'is-active' : ''}`}
                  onClick={() => setBreakdownChart(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          }
        />
      </div>

      <div className="dash-overview-panels">
        <div className="dash-panel">
          <h3>Quick Actions</h3>
          <div className="dash-quick-actions">
            <button type="button" className="btn-primary-blue" onClick={() => selectTab('courses', true)}>
              + Add Course
            </button>
            <button type="button" className="btn-outline-blue" onClick={() => selectTab('materials', true)}>
              + Upload Course PDF
            </button>
            <button type="button" className="btn-outline-blue" onClick={() => selectTab('students', true)}>
              + Register Student
            </button>
            <button type="button" className="btn-outline-blue" onClick={() => selectTab('notifications', true)}>
              + Add Notification
            </button>
            <button type="button" className="btn-outline-blue" onClick={() => selectTab('registrations')}>
              Review Registrations
            </button>
            <button type="button" className="btn-outline-blue" onClick={() => selectTab('certificates', true)}>
              + Issue Certificate
            </button>
          </div>
        </div>

        <div className="dash-panel">
          <h3>Account &amp; System Status</h3>
          <ul className="dash-info-list">
            <li>
              <span>Admin Email:</span>
              <strong>{admin.email}</strong>
            </li>
            <li>
              <span>Credential Source:</span>
              <strong>{admin.isSeeded ? '.env System Seeded' : 'Custom Replaced'}</strong>
            </li>
            <li>
              <span>MongoDB Database:</span>
              <strong>{healthInfo?.database || 'SCA'}</strong>
            </li>
            <li>
              <span>Email Notifications:</span>
              <strong>{healthInfo?.smtpConfigured ? 'SMTP Ready' : 'Set SMTP_PASS in .env'}</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default AdminOverviewTab
