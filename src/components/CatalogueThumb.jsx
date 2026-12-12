import Image from 'next/image'

/**
 * A catalogue plate for the project and log indexes. Real stills, 4:3, with
 * the video variants playing only when they are on screen.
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
  const isGif = typeof src === 'string' && src.endsWith('.gif')

  return (
    <div
      className={`plate relative aspect-[4/3] w-full overflow-hidden rounded border border-rule ${
        isVideo ? 'bg-deep/90' : 'bg-panel'
      }`}
    >
      {isVideo ? (
        <video
          className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.03]"
          poster={poster || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          {videoItem.sources.map((source) => (
            <source key={source.src} src={source.src} type={source.type} />
          ))}
        </video>
      ) : (
        <Image
          src={src}
          alt={item?.alt || title || 'Project preview'}
          fill
          sizes="(min-width: 640px) 20rem, 100vw"
          unoptimized={isGif}
          className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.03]"
        />
      )}
    </div>
  )
}
