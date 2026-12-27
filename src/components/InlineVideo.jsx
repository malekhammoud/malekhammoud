'use client'

import clsx from 'clsx'

import { MaterializeMedia } from '@/components/MaterializeMedia'

/**
 * A muted, looping demo on the dark stage used for code blocks. Motion only
 * where motion is the point — everything else gets a MediaFrame still.
 */
export function InlineVideo({ sources, caption, ratio = 'aspect-[16/9]', className, ...props }) {
  return (
    <figure className={clsx('my-10 first:mt-0', className)}>
      <div
        className={clsx(
          'overflow-hidden rounded border border-deep-rule bg-deep',
          ratio,
        )}
      >
        <MaterializeMedia
          key={(sources || []).map((source) => source.src).join('|')}
          kind="video"
          wrapperClassName="h-full w-full"
          className="h-full w-full object-contain"
          sources={sources}
          {...props}
        />
      </div>
      {caption ? (
        <figcaption className="mt-2 font-mono text-xs text-mute">{caption}</figcaption>
      ) : null}
    </figure>
  )
}