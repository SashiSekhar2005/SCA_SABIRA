const TICKER_ITEMS = [
  'Practical Lab Hours Daily',
  'Govt-Recognized OS-CIT Certification',
  '500+ Students Trained',
  '18 Dedicated Lab Computers',
  'Odia & English Medium',
  'In-House Creative Video Studio',
  'Small Batches & Personal Attention',
]

function HeroTickerBar() {
  const repeatedItems = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div
      className="group relative w-full overflow-hidden bg-[#114b8b] py-3 text-white shadow-xs font-['Inter',system-ui,sans-serif]"
      aria-label="Academy highlights ticker"
    >
      <div className="flex w-max items-center gap-10 animate-[tickerScroll_28s_linear_infinite] group-hover:[animation-play-state:paused]">
        {repeatedItems.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-wide text-white"
          >
            <span
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white"
              aria-hidden="true"
            >
              ✓
            </span>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HeroTickerBar
