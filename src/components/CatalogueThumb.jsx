import { MaterializeMedia } from '@/components/MaterializeMedia'

/**
 * A catalogue plate for the project and log indexes. Real stills, 4:3, with
 * the video variants materialising only when they are on screen.
 */
export function CatalogueThumb({ thumb, media, title, fallback }) {
  const item = thumb || (Array.isArray(media) ? media[0] : media)
  if (!item) return <div className="aspect-[4/3]" aria-hidden="true" />

  const videoItem =
    (item?.type === 'video' ? item : null) ||
    (Array.isArray(media) && media.find((m) => m?.type === 'video')) ||
    null

  const isVideo = Boolean(videoItem?.sources?.length)
  const poster =
    videoItem?.poster ||
    item?.poster ||
    (Array.isArray(media) ? media[0]?.poster : null)
  const src =
    item?.src ||
    poster ||
    (Array.isArray(media) ? media[0]?.src : null) ||
    fallback

  return (
    <div
      className={`plate relative aspect-[4/3] w-full overflow-hidden rounded border border-rule ${
        isVideo ? 'bg-deep/90' : 'bg-panel'
      }`}
    >
      {isVideo ? (
        <MaterializeMedia
          key={videoItem.sources.map((source) => source.src).join('|')}
          kind="video"
          wrapperClassName="h-full w-full"
          className="block h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.03]"
          poster={poster || undefined}
          sources={videoItem.sources}
        />
      ) : (
        <MaterializeMedia
          key={src}
          kind="image"
          src={src}
          alt={item?.alt || title || 'Project preview'}
          wrapperClassName="h-full w-full"
          className="block h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.03]"
        />
      )}
    </div>
  )
}
