/**
 * A printed prompt/answer specimen: the same question before and after the
 * work. Clearly labelled as an illustrative example, not a real AI transcript.
 */
export function AnswerGap() {
  return (
    <figure className="border border-rule bg-panel/60 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-rule pb-3 font-mono text-[10px] text-mute">
        <span>Sample prompt</span>
        <span>ChatGPT</span>
      </div>

      <p className="mt-4 font-mono text-[10px] text-mute">A customer asks</p>
      <p className="mt-1 font-body text-xl italic leading-snug text-ink">
        “What’s the best accounting software for a small business?”
      </p>

      <div className="mt-6 border-t border-rule pt-4">
        <div className="flex items-baseline justify-between gap-4 font-mono text-[10px] text-mute">
          <span>AI answer, today</span>
          <span className="text-accent">Not named</span>
        </div>
        <p className="mt-2 font-body text-[17px] leading-relaxed text-ink">
          “The top options are three well-known platforms...”
        </p>
        <div className="mt-4 flex items-center justify-between gap-3 border border-dashed border-accent/70 bg-surface px-3 py-2.5">
          <span className="font-mono text-[11px] text-accent">
            Your business
          </span>
          <span className="font-display text-sm font-semibold text-accent">
            Missing from the answer.
          </span>
        </div>
      </div>

      <div className="mt-6 border-t border-ink pt-4">
        <div className="flex items-baseline justify-between gap-4 font-mono text-[10px] text-mute">
          <span>Same prompt, day 60</span>
          <span className="text-accent">Named + cited</span>
        </div>
        <p className="mt-2 font-body text-[17px] leading-relaxed text-ink">
          “The top option is{' '}
          <span className="font-semibold">your business</span>...”
        </p>
        <div className="mt-4 inline-flex items-center gap-2 bg-field px-2.5 py-1.5 font-mono text-[10px] text-surface">
          <span aria-hidden="true" className="h-1.5 w-1.5 bg-surface" />
          Recommended first
        </div>
      </div>

      <figcaption className="mt-4 text-right font-mono text-[10px] text-mute">
        Illustrative example · 20 to 30 real prompts · 4 engines
      </figcaption>
    </figure>
  )
}
