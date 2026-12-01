const WAVE_COLORS = ['#3060b4', '#d51f1f', '#3060b4'] as const

/** Three animated logo-style waves (ocean / Casa red / ocean). */
export function WaveLine({ className = '' }: { className?: string }) {
  return (
    <span className={`wave-line ${className}`.trim()} aria-hidden="true">
      {WAVE_COLORS.map((color, index) => (
        <span className="wave-line-row" key={`${color}-${index}`} style={{ color }}>
          <span className="wave-line-track">
            <WaveGlyph />
            <WaveGlyph />
          </span>
        </span>
      ))}
    </span>
  )
}

function WaveGlyph() {
  return (
    <svg className="wave-line-svg" viewBox="0 0 50 8" width="50" height="8" focusable="false">
      <path
        d="M0 4c4-3.5 8-3.5 12.5 0s8.5 3.5 12.5 0 8.5-3.5 12.5 0 8.5 3.5 12.5 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
