export function ResearchShift() {
  const rows = [
    { year: '2024', ai: 25, search: 43 },
    { year: '2026', ai: 46, search: 24 },
  ]

  return (
    <figure className="border border-rule bg-panel/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="font-display text-lg font-semibold leading-snug text-ink">
          Where AI users start purchase research
        </h3>
        <span className="font-mono text-[10px] text-mute">2024 → 2026</span>
      </div>

      <div className="mt-6 space-y-5">
        {rows.map((row) => (
          <div key={row.year}>
            <p className="font-display text-sm font-semibold text-ink">
              {row.year}
            </p>
            <div className="mt-2 space-y-3">
              {[
                {
                  label: 'AI platform',
                  value: row.ai,
                  bar: 'bg-accent',
                  highlight: row.year === '2026',
                },
                {
                  label: 'Traditional search',
                  value: row.search,
                  bar: 'bg-mute/40',
                  highlight: false,
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-baseline justify-between gap-4 font-mono text-[11px] text-ink">
                    <span>{item.label}</span>
                    <span className={item.highlight ? 'text-accent' : undefined}>
                      {item.value}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full bg-surface">
                    <div
                      className={`h-2.5 ${item.bar}`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <figcaption className="mt-5 font-mono text-[10px] leading-relaxed text-mute">
        Share of AI users who start purchase research on a stand-alone AI
        platform vs a traditional search engine. AI has overtaken search.{' '}
        <a
          href="https://www.lek.com/insights/consumer-products/thanks-ai-consumers-are-arriving-brand-and-retailer-sites-ready-buy"
          target="_blank"
          rel="noopener noreferrer"
          className="undraw text-ink"
        >
          L.E.K. Consulting, 2026
        </a>
      </figcaption>

      <div className="sr-only">
        <table>
          <caption>
            Share of AI users starting purchase research on an AI platform vs a
            traditional search engine, 2024 and 2026
          </caption>
          <thead>
            <tr>
              <th scope="col">Year</th>
              <th scope="col">AI platform</th>
              <th scope="col">Traditional search</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2024</td>
              <td>25%</td>
              <td>43%</td>
            </tr>
            <tr>
              <td>2026</td>
              <td>46%</td>
              <td>24%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </figure>
  )
}
