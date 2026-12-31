'use client'

import { useState } from 'react'
import clsx from 'clsx'

export function FaqLedger({ faqs }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="border-t border-ink">
      {faqs.map((item, index) => {
        const isOpen = open === index
        return (
          <div key={item.q} className="border-b border-rule">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className="flex w-full items-baseline justify-between gap-6 py-5 text-left"
              >
                <span className="font-display text-[1.1rem] font-semibold leading-snug text-ink">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={clsx(
                    'shrink-0 font-mono text-base leading-none text-accent transition-transform duration-200',
                    isOpen && 'rotate-45',
                  )}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${index}`}
              className={clsx(
                'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-[58ch] pb-5 pr-8 text-[15.5px] leading-relaxed text-mute">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
