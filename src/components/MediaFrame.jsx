import clsx from 'clsx'

import { MaterializeMedia } from '@/components/MaterializeMedia'

/**
 * One framed still: 1px rule border, panel backing, a mono caption in the
 * same voice as the footnotes. Width/height come from the data so the frame
 * holds its place while the image loads.
 */
export function MediaFrame({ src, alt, width, height, caption, className, preload = false }) {
  return (
    <figure className={clsx('my-10 first:mt-0', className)}>
      <div className="overflow-hidden rounded border border-rule bg-panel">
        <MaterializeMedia
          key={src}
          kind="image"
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={preload ? 'eager' : 'lazy'}
          wrapperClassName="w-full"
          className="block h-auto w-full"
        />
      </div>
      {caption ? (
        <figcaption className="mt-2 font-mono text-xs text-mute">{caption}</figcaption>
      ) : null}
    </figure>
  )
}
