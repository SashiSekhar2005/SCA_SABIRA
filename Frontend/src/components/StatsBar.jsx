import { STATS } from '../data/siteData'

function StatsBar() {
  return (
    <section className="stats-section" aria-label="Key highlights">
      <div className="container stats-grid">
        {STATS.map((stat) => (
          <div key={stat.label} className="stat-item">
            <span className={`stat-value stat-${stat.tone}`}>{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default StatsBar
