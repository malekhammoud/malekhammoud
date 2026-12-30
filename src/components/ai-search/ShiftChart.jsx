export function ShiftChart() {
  return (
    <figure className="w-full">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3
          id="shift-chart-title"
          className="font-display text-xl font-semibold leading-tight text-ink sm:text-2xl"
        >
          Share of Google searches with an AI summary
        </h3>
        <span className="font-mono text-[10px] text-mute">2025 → 2028</span>
      </div>

      <svg
        viewBox="0 0 460 300"
        role="img"
        aria-labelledby="shift-chart-title shift-chart-desc"
        className="block h-auto w-full overflow-visible"
      >
        <desc id="shift-chart-desc">
          In 2025, 50 percent of Google searches already included an AI summary.
          McKinsey projects that to rise above 75 percent by 2028.
        </desc>

        {[0, 25, 50, 75, 100].map((value) => {
          const y = 232 - value * 1.98
          return (
            <g key={value}>
              <line
                x1="44"
                x2="444"
                y1={y}
                y2={y}
                stroke="var(--rule)"
                strokeWidth="1"
                strokeDasharray={value === 0 ? undefined : '1 5'}
              />
              <text
                x="34"
                y={y + 4}
                textAnchor="end"
                fontSize="12"
                className="font-mono fill-mute"
              >
                {value}%
              </text>
            </g>
          )
        })}

        {/* Projected area */}
        <path
          d="M 64 133 C 150 128 300 108 444 82 L 444 232 L 64 232 Z"
          fill="var(--safety)"
          fillOpacity="0.07"
        />

        {/* Measured point: 2025, 50% */}
        <path
          d="M 64 133 C 150 128 300 108 444 82"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="6 7"
        />
        <circle cx="64" cy="133" r="6" fill="var(--accent)" />
        <text
          x="64"
          y="118"
          fontSize="27"
          fontWeight="700"
          className="font-display fill-ink"
        >
          50%
        </text>
        <text x="64" y="151" fontSize="11" className="font-mono fill-mute">
          in 2025
        </text>

        {/* Projected point: 2028, >75% */}
        <circle
          cx="444"
          cy="82"
          r="7"
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth="2.5"
        />
        <text
          x="444"
          y="64"
          textAnchor="end"
          fontSize="26"
          fontWeight="700"
          className="font-display fill-ink"
        >
          75%+
        </text>
        <text
          x="444"
          y="99"
          textAnchor="end"
          fontSize="11"
          className="font-mono fill-mute"
        >
          projected by 2028
        </text>

        {/* X axis */}
        {[
          ['2025', 64],
          ['2026', 191],
          ['2027', 317],
          ['2028', 444],
        ].map(([label, x]) => (
          <text
            key={label}
            x={x}
            y="262"
            textAnchor="middle"
            fontSize="12"
            className="font-mono fill-mute"
          >
            {label}
          </text>
        ))}
      </svg>

      <figcaption className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] leading-relaxed text-mute">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-accent"
          />
          Measured, 2025
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block w-5 border-t-2 border-dashed border-accent"
          />
          Projected, 2028
        </span>
        <span>
          Source:{' '}
          <a
            href="https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/new-front-door-to-the-internet-winning-in-the-age-of-ai-search"
            target="_blank"
            rel="noopener noreferrer"
            className="undraw text-ink"
          >
            McKinsey, Oct 2025
          </a>
        </span>
      </figcaption>

      <div className="sr-only">
        <table>
          <caption>
            Share of Google searches with an AI summary, 2025 to 2028 projection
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
              <td>50% measured</td>
            </tr>
            <tr>
              <td>2028</td>
              <td>More than 75% projected</td>
            </tr>
          </tbody>
        </table>
      </div>
    </figure>
  )
}
