export function LocalShift() {
  return (
    <figure className="border border-rule bg-panel/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="font-display text-lg font-semibold leading-snug text-ink">
          Consumers asking AI for local recommendations
        </h3>
        <span className="font-mono text-[10px] text-mute">2025 → 2026</span>
      </div>

      <div className="mt-6 space-y-5">
        {[
          { year: '2025', value: 6, className: 'bg-mute/40' },
          { year: '2026', value: 45, className: 'bg-accent' },
        ].map((row) => (
          <div key={row.year}>
            <div className="flex items-baseline justify-between gap-4 font-display text-sm font-semibold text-ink">
              <span>{row.year}</span>
              <span className={row.value === 45 ? 'text-accent' : undefined}>
                {row.value}%
              </span>
            </div>
            <div className="mt-2 h-3 w-full bg-surface">
              <div
                className={`h-3 ${row.className}`}
                style={{ width: `${row.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <figcaption className="mt-5 font-mono text-[10px] leading-relaxed text-mute">
        45% of consumers used AI tools for local business recommendations in the
        last year, up from 6% a year earlier.{' '}
        <a
          href="https://brightlocal.com/research/lcrs-ai-trust"
          target="_blank"
          rel="noopener noreferrer"
          className="undraw text-ink"
        >
          BrightLocal, 2026
        </a>
      </figcaption>

      <div className="sr-only">
        <table>
          <caption>
            Share of consumers asking AI for local business recommendations,
            2025 to 2026
          </caption>
          <thead>
            <tr>
              <th scope="col">Year</th>
              <th scope="col">Share</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2025</td>
              <td>6%</td>
            </tr>
            <tr>
              <td>2026</td>
              <td>45%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </figure>
  )
}
