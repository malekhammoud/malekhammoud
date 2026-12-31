const RESEARCH_ROWS = [
  'accounting software',
  'commercial HVAC',
  'organic bedding',
  'legal contracts',
]

const STAGES = [
  { label: 'Research', caption: 'Hunts the questions buyers ask.' },
  { label: 'Think', caption: 'Maps what changed in the answers.' },
  { label: 'Test', caption: 'Runs the answers again and again.' },
  { label: 'Verify', caption: 'Confirms what moved.' },
]

function ResearchVisual() {
  return (
    <div className="absolute inset-0 p-3" aria-hidden="true">
      <div className="flex h-full flex-col justify-between py-1">
        {RESEARCH_ROWS.map((row, index) => (
          <div
            key={row}
            className="agent-scan-row flex items-center gap-2"
            style={{ animationDelay: `${0.35 + index * 0.72}s` }}
          >
            <span className="h-1 w-1 shrink-0 bg-fog" />
            <span className="truncate font-mono text-[9px] text-silver/85">
              {row}
            </span>
          </div>
        ))}
      </div>
      <span className="agent-scan-line" />
    </div>
  )
}

function ThinkVisual() {
  const nodes = [
    [24, 82, 0],
    [56, 38, 0.35],
    [94, 66, 0.7],
    [136, 30, 1.05],
    [112, 94, 1.4],
  ]
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <svg viewBox="0 0 160 116" className="h-full w-full">
        <circle
          cx="80"
          cy="58"
          r="42"
          fill="none"
          stroke="#2B2F34"
          strokeWidth="1"
          strokeDasharray="2 7"
          className="agent-orbit"
        />
        <g stroke="#2B2F34" strokeWidth="1" fill="none">
          <path d="M24 82 L56 38 L94 66 L136 30" />
          <path d="M24 82 L94 66" />
          <path d="M56 38 L136 30" />
          <path d="M94 66 L112 94" />
        </g>
        {nodes.map(([cx, cy, delay]) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="3.5"
            fill="#15191f"
            stroke="#9AA2A8"
            strokeWidth="1.5"
            className="agent-node"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      </svg>
    </div>
  )
}

function TestVisual() {
  return (
    <div
      className="flex h-full flex-col justify-center gap-3.5 px-3"
      aria-hidden="true"
    >
      <div>
        <div className="flex items-baseline justify-between font-mono text-[9px] uppercase tracking-[0.08em] text-fog">
          <span>You</span>
          <span className="agent-win text-accent-lift">#1</span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden bg-deep-rule/70">
          <span className="agent-bar-a block h-full origin-left bg-accent-lift" />
        </div>
      </div>
      <div>
        <div className="flex items-baseline justify-between font-mono text-[9px] uppercase tracking-[0.08em] text-fog">
          <span>Competitor</span>
          <span>#2</span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden bg-deep-rule/70">
          <span className="agent-bar-b block h-full origin-left bg-fog/50" />
        </div>
      </div>
      <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-fog/70">
        Test run / cited
      </p>
    </div>
  )
}

function VerifyVisual() {
  return (
    <div
      className="relative flex h-full flex-col items-center justify-center"
      aria-hidden="true"
    >
      <span className="agent-ping" />
      <span className="agent-ping agent-ping-delay" />
      <div className="relative z-10 flex flex-col items-center">
        <svg viewBox="0 0 24 24" className="h-7 w-7">
          <path
            d="M5 12.5 L10 17.5 L19 7"
            fill="none"
            stroke="#C4D8BB"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="1"
            className="agent-check"
          />
        </svg>
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.08em] text-silver">
          Named + cited
        </p>
      </div>
    </div>
  )
}

const VISUALS = [ResearchVisual, ThinkVisual, TestVisual, VerifyVisual]

export function AgentLoop() {
  return (
    <figure className="agent-loop relative overflow-hidden border border-deep-rule bg-[#101318] text-silver">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-deep-rule px-4 py-3 font-mono text-[10px] uppercase tracking-[0.1em] sm:px-5">
        <span className="text-fog">
          Agent loop <span className="text-accent-lift">/</span> always on
        </span>
        <span className="inline-flex items-center gap-2.5 text-silver">
          <span className="agent-live-dot" aria-hidden="true" />
          Running 24/7
          <span className="agent-eq inline-flex items-end gap-[2px]" aria-hidden="true">
            {[0, 1, 2, 3].map((bar) => (
              <span
                key={bar}
                className="agent-eq-bar"
                style={{ animationDelay: `${bar * 0.18}s` }}
              />
            ))}
          </span>
        </span>
      </div>

      <ol className="grid grid-cols-2 gap-x-4 gap-y-6 px-4 py-5 sm:gap-x-5 sm:px-5 lg:grid-cols-4">
        {STAGES.map((stage, index) => {
          const Visual = VISUALS[index]
          return (
            <li key={stage.label} className="min-w-0">
              <p
                className="agent-stage-label font-mono text-[10px] uppercase tracking-[0.1em]"
                style={{ animationDelay: `${index * 2}s` }}
              >
                <span className="text-accent-lift">0{index + 1}</span>
                <span className="mx-1.5 text-fog/60">/</span>
                {stage.label}
              </p>
              <div
                className="agent-stage relative mt-2.5 h-[116px] overflow-hidden border border-deep-rule bg-[#15191f] sm:h-[124px]"
                style={{ animationDelay: `${index * 2}s` }}
              >
                <Visual />
              </div>
              <p className="mt-2.5 text-[13px] leading-snug text-fog">
                {stage.caption}
              </p>
            </li>
          )
        })}
      </ol>

      <figcaption className="border-t border-deep-rule px-4 py-3 font-mono text-[10px] leading-relaxed text-fog sm:px-5">
        They research the questions buyers ask, think through what changed, and
        test what gets your business named. I make the call on what to fix.
      </figcaption>
    </figure>
  )
}
