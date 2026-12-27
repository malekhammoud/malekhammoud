export function primaryMedia(entry) {
  const media = Array.isArray(entry?.media)
    ? entry.media
    : entry?.media
      ? [entry.media]
      : []
  const video = media.find(
    (item) =>
      item?.type === 'video' &&
      item.sources?.some((source) => source?.src),
  )
  if (video) {
    return {
      type: 'video',
      sources: video.sources
        .filter((source) => source?.src)
        .map((source) => ({ src: source.src, type: source.type })),
      poster: video.poster || entry.thumb?.src || '',
    }
  }
  const image = media.find((item) => item?.src)
  if (image) {
    return {
      type: 'image',
      src: image.src,
      alt: image.alt || entry.title || '',
    }
  }
  if (entry?.thumb?.src) {
    return {
      type: 'image',
      src: entry.thumb.src,
      alt: entry.thumb.alt || entry.title || '',
    }
  }
  return null
}
