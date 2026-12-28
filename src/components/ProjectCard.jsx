import Link from 'next/link'
import clsx from 'clsx'

import { MaterializeMedia } from '@/components/MaterializeMedia'
import { primaryMedia } from '@/lib/media'

export function ProjectCard({ project, priority = false, className }) {
  const media = primaryMedia(project)
  const title = (project.title || '').split(':')[0].trim()
  const summary = project.subtitle || project.summary || ''
  const tag = project.badge?.split(' · ')[0] || ''

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={clsx(
        'plate group flex flex-col rounded border border-rule bg-panel p-1.5 transition hover:border-accent',
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-rule/70 bg-deep">
        <div className="h-full w-full transition duration-700 group-hover:scale-[1.025]">
          {media?.type === 'video' ? (
            <MaterializeMedia
              key={media.sources.map((source) => source.src).join('|')}
              kind="video"
              sources={media.sources}
              poster={media.poster || undefined}
              wrapperClassName="h-full w-full align-top"
              className="block h-full w-full object-cover"
            />
          ) : media ? (
            <MaterializeMedia
              key={media.src}
              kind="image"
              src={media.src}
              alt={media.alt || title}
              loading={priority ? 'eager' : 'lazy'}
              wrapperClassName="h-full w-full align-top"
              className="block h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-deep" />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-3">
        <div className="flex items-baseline justify-between gap-3 font-mono text-[10px] text-mute">
          <span>{project.year}</span>
          <span className="truncate text-right">{project.category}</span>
        </div>
        <h3 className="mt-1.5 font-display text-xl font-semibold leading-tight text-ink transition group-hover:text-accent">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-[15px] leading-snug text-mute">
          {summary}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4 font-mono text-[10px] text-mute">
          <span className="line-clamp-1">{tag}</span>
          <span className="shrink-0 font-display text-sm font-semibold text-accent transition group-hover:translate-x-0.5">
            View project <span aria-hidden="true">-&gt;</span>
          </span>
        </div>
      </div>
    </Link>
  )
}
