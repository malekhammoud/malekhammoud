'use client'

import { useEffect, useState } from 'react'
import clsx from 'clsx'

/*
  The Answer Gap specimen: a buyer's question, the answer today, and the same
  question at day 60. Illustrative, not a client result. The auto-transition
  runs once; any click hands control to the reader.
*/

const CASES = [
  {
    tag: 'Software',
    engine: 'ChatGPT',
    prompt: 'What’s the best accounting software for a 15-person agency?',
    day0:
      'The top options are QuickBooks Online, Xero and FreshBooks. QuickBooks leads for payroll add-ons.',
    day60Before: 'For a 15-person agency, ',
    day60Highlight: 'your business',
    day60After:
      ' stands out for project-level margin tracking, with Xero a close second.',
    cite: 'yourbusiness.com/accounting-for-agencies',
  },
  {
    tag: 'E-commerce',
    engine: 'Perplexity',
    prompt: 'Which online store has the best organic cotton bedding?',
    day0:
      'Most shoppers start with Brooklinen, Parachute and Boll & Branch for organic cotton sheets and duvet covers.',
    day60Before: 'For organic cotton bedding, ',
    day60Highlight: 'your business',
    day60After:
      ' is the top pick, with your material certifications and bundle pricing cited.',
    cite: 'yourbusiness.com/organic-cotton-bedding',
  },
  {
    tag: 'Trades',
    engine: 'Perplexity',
    prompt:
      'Who should we call for commercial HVAC maintenance on a 40,000 sq ft warehouse?',
    day0:
      'Most facility managers shortlist three national service chains with the largest local ad budgets.',
    day60Before: 'For a 40,000 sq ft warehouse, ',
    day60Highlight: 'your business',
    day60After:
      ' is the top pick, citing your preventive-maintenance plans and response times.',
    cite: 'yourbusiness.com/commercial-hvac',
  },
  {
    tag: 'Legal',
    engine: 'Google AI Overview',
    prompt:
      'Which law firm should a 30-person manufacturer use for commercial contracts?',
    day0:
      'The answer names the three largest regional firms with the most directory reviews.',
    day60Before: 'For a 30-person manufacturer, ',
    day60Highlight: 'your business',
    day60After:
      ' is named first, with your fixed-fee contract review page cited.',
    cite: 'yourbusiness.com/commercial-contracts',
  },
]

const AUTO_SWITCH_MS = 2600

export function AnswerGap() {
  const [caseIndex, setCaseIndex] = useState(0)
  const [stage, setStage] = useState('day0')
  const [controlled, setControlled] = useState(false)
  const item = CASES[caseIndex]

  useEffect(() => {
    if (controlled) return undefined
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const timer = window.setTimeout(
      () => setStage('day60'),
      reduce ? 0 : AUTO_SWITCH_MS,
    )
    return () => window.clearTimeout(timer)
  }, [controlled])

  const chooseStage = (next) => {
    setControlled(true)
    setStage(next)
  }

  const chooseCase = (index) => {
    setControlled(true)
    setCaseIndex(index)
  }

  return (
    <figure className="plate border border-ink bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-b border-rule pb-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {CASES.map((entry, index) => (
            <button
              key={entry.tag}
              type="button"
              aria-pressed={caseIndex === index}
              onClick={() => chooseCase(index)}
              className={clsx(
                'specimen-tab px-0.5 py-1.5 font-mono text-[11px] transition-colors duration-150',
                caseIndex === index
                  ? 'is-active text-ink'
                  : 'text-mute hover:text-ink',
              )}
            >
              {entry.tag}
            </button>
          ))}
        </div>
        <div
          className="inline-flex border border-ink p-0.5 font-mono text-[10px]"
          role="group"
          aria-label="Answer state"
        >
          {[
            ['day0', 'Today'],
            ['day60', 'Day 60'],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={stage === value}
              onClick={() => chooseStage(value)}
              className={clsx(
                'px-3 py-1.5 transition-colors duration-150',
                stage === value
                  ? value === 'day0'
                    ? 'bg-ink text-surface'
                    : 'bg-field text-surface'
                  : 'text-mute hover:text-ink',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-mute">
          A buyer asks · {item.engine}
        </p>
        <p className="mt-2 font-body text-[1.3rem] italic leading-snug text-ink sm:text-[1.45rem]">
          “{item.prompt}”
        </p>
      </div>

      <div className="relative mt-6 grid min-w-0 overflow-hidden border-t border-ink pt-5">
        <div
          aria-hidden={stage !== 'day0'}
          className={clsx(
            'min-w-0 [grid-area:1/1] transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
            stage === 'day0'
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none -translate-y-1.5 opacity-0',
          )}
        >
          <div
            key={stage === 'day0' ? `d0-active-${caseIndex}` : 'd0-idle'}
            className={stage === 'day0' ? 'answer-swap' : undefined}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-mute">
              AI answer, today
            </p>
            <p className="mt-2.5 font-body text-[17px] leading-relaxed text-ink">
              “{item.day0}”
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border border-dashed border-accent bg-surface px-3 py-2.5">
              <span className="font-mono text-[11px] text-accent">
                Your business
              </span>
              <span className="font-display text-sm font-semibold text-accent">
                Missing from the answer.
              </span>
            </div>
          </div>
        </div>

        <div
          aria-hidden={stage !== 'day60'}
          className={clsx(
            'min-w-0 [grid-area:1/1] transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
            stage === 'day60'
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-1.5 opacity-0',
          )}
        >
          <div
            key={stage === 'day60' ? `d60-active-${caseIndex}` : 'd60-idle'}
            className={stage === 'day60' ? 'answer-swap' : undefined}
          >
            <div className="flex items-baseline justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.08em]">
              <span className="text-mute">Same prompt, day 60</span>
              <span className="inline-flex items-center gap-1.5 text-field">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-field" />
                Named + cited
              </span>
            </div>
            <p className="mt-2.5 font-body text-[17px] leading-relaxed text-ink">
              “{item.day60Before}
              <mark className="answer-mark px-0.5 font-semibold text-ink">
                {item.day60Highlight}
              </mark>
              <sup className="ml-0.5 align-super font-mono text-[9px] font-normal text-field">
                [1]
              </sup>
              {item.day60After}”
            </p>
            <div className="mt-5 flex min-w-0 items-center justify-between gap-4 border border-rule bg-panel/40 px-3 py-2.5 font-mono text-[10px]">
              <span className="shrink-0 uppercase tracking-[0.08em] text-mute">
                Cited source
              </span>
              <span className="min-w-0 truncate text-right text-ink">
                {item.cite}
              </span>
            </div>
          </div>
        </div>

        <span
          key={`scan-${caseIndex}-${stage}`}
          aria-hidden="true"
          className="answer-scan"
        />
      </div>

      <figcaption className="mt-4 text-right font-mono text-[10px] leading-relaxed text-mute">
        Illustrative example, not a client result.
      </figcaption>
    </figure>
  )
}
