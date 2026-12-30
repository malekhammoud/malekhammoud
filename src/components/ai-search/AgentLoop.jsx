const NODES = [
  {
    title: 'Listen',
    body: 'Prompt panel, watched daily',
    position: 'left-0 top-0',
  },
  {
    title: 'Diagnose',
    body: 'Who gets cited, and why',
    position: 'right-0 top-0',
  },
  {
    title: 'Build',
    body: 'Pages, schema, named sources',
    position: 'right-0 bottom-0',
  },
  {
    title: 'Approve & ship',
    body: 'You approve. I measure.',
    position: 'left-0 bottom-0',
  },
]

/**
 * The always-on loop: four steps orbiting a 24/7 hub. Native HTML text on top
 * of an SVG orbit, so the labels stay readable at every width.
 */
export function AgentLoop() {
  return (
    <div
      className="relative mx-auto aspect-[5/4] w-full max-w-[500px]"
      role="img"
      aria-label="Always-on agent loop: Listen, Diagnose, Build, and Approve and ship, orbiting a 24/7 hub."
    >
      <svg
        viewBox="0 0 500 400"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <marker
            id="agent-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-lift)" />
          </marker>
        </defs>

        <g className="agent-orbit">
          <circle
            cx="250"
            cy="200"
            r="150"
            fill="none"
            stroke="var(--deep-rule)"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
          <circle
            cx="250"
            cy="200"
            r="104"
            fill="none"
            stroke="var(--accent-lift)"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
        </g>

        <path
          d="M 222 42 L 274 42"
          fill="none"
          stroke="var(--accent-lift)"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          markerEnd="url(#agent-arrow)"
        />
        <path
          d="M 462 102 C 494 152 494 248 462 298"
          fill="none"
          stroke="var(--accent-lift)"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          markerEnd="url(#agent-arrow)"
        />
        <path
          d="M 278 358 L 226 358"
          fill="none"
          stroke="var(--accent-lift)"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          markerEnd="url(#agent-arrow)"
        />
        <path
          d="M 38 298 C 6 248 6 152 38 102"
          fill="none"
          stroke="var(--accent-lift)"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          markerEnd="url(#agent-arrow)"
        />
      </svg>

      {NODES.map((node) => (
        <div
          key={node.title}
          className={`absolute z-10 w-[43%] rounded-sm border border-deep-rule bg-[#101315] p-3 sm:p-4 ${node.position}`}
        >
          <p className="font-display text-[15px] font-semibold leading-tight text-surface sm:text-lg">
            {node.title}
          </p>
          <p className="mt-1.5 font-mono text-[9px] leading-relaxed text-fog sm:text-[10px]">
            {node.body}
          </p>
        </div>
      ))}

      <div className="absolute left-1/2 top-1/2 z-10 flex aspect-square w-[28%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-accent-lift/40 bg-deep text-center">
        <span className="font-display text-2xl font-bold leading-none text-surface sm:text-3xl">
          24/7
        </span>
        <span className="mt-1 font-mono text-[8px] text-fog sm:text-[10px]">
          always on
        </span>
      </div>
    </div>
  )
}
