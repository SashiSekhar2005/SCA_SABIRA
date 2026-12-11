function buildSegments(data, total, circumference) {
  if (total <= 0) return []

  const { segments } = data
    .filter((item) => item.value > 0)
    .reduce(
      (acc, item) => {
        const fraction = item.value / total
        const dashLength = fraction * circumference
        const dashOffset = -acc.offset * circumference
        acc.segments.push({
          ...item,
          percent: Math.round(fraction * 100),
          dashArray: `${dashLength} ${circumference - dashLength}`,
          dashOffset,
        })
        acc.offset += fraction
        return acc
      },
      { offset: 0, segments: [] }
    )

  return segments
}

function PieChartCard({
  title,
  subtitle,
  data = [],
  emptyLabel = 'No records yet',
  headerSlot = null,
}) {
  const total = data.reduce((sum, item) => sum + (item.value || 0), 0)
  const radius = 56
  const circumference = 2 * Math.PI * radius
  const segments = buildSegments(data, total, circumference)

  return (
    <div className="dash-panel pie-card">
      <div className="pie-card-header">
        <div>
          <h3>{title}</h3>
          {subtitle && <p className="pie-card-sub">{subtitle}</p>}
        </div>
        <span className="pie-total-badge">Total: {total}</span>
      </div>

      {headerSlot && <div className="pie-card-slot">{headerSlot}</div>}

      <div className="pie-card-body">
        <div className="pie-svg-wrap" aria-label={title}>
          <svg width="150" height="150" viewBox="0 0 150 150">
            <circle
              cx="75"
              cy="75"
              r={radius}
              fill="transparent"
              stroke="#e2e8f0"
              strokeWidth="22"
            />
            {segments.map((seg) => (
              <circle
                key={seg.label}
                cx="75"
                cy="75"
                r={radius}
                fill="transparent"
                stroke={seg.color}
                strokeWidth="22"
                strokeDasharray={seg.dashArray}
                strokeDashoffset={seg.dashOffset}
                transform="rotate(-90 75 75)"
              />
            ))}
          </svg>
          <div className="pie-center-label">
            <strong>{total}</strong>
            <span>Items</span>
          </div>
        </div>

        <div className="pie-legend">
          {total === 0 ? (
            <p className="pie-empty-note">{emptyLabel}</p>
          ) : (
            data.map((item) => {
              const pct = total > 0 ? Math.round((item.value / total) * 100) : 0
              return (
                <div key={item.label} className="pie-legend-row">
                  <span className="pie-legend-left">
                    <span
                      className="pie-swatch"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span className="pie-legend-name">{item.label}</span>
                  </span>
                  <strong className="pie-legend-val">
                    {item.value} <small>({pct}%)</small>
                  </strong>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

export default PieChartCard
