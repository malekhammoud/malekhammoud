import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'

import { Container } from '@/components/Container'
import { InlineVideo } from '@/components/InlineVideo'
import { MaterializeMedia } from '@/components/MaterializeMedia'
import { MediaFrame } from '@/components/MediaFrame'
import { Prose } from '@/components/Prose'
import { YouTubeEmbed } from '@/components/YouTubeEmbed'
import { getAllLogs, getLogBySlug } from '@/lib/logs'
import { heroImage, socialMetadata } from '@/lib/og'
import { getProjectBySlug } from '@/lib/projects'
import { logSources } from '@/lib/site'
import { extractYouTubeId, isYouTubeUrl } from '@/lib/youtube'

/** GitHub-style heading slug so in-article links like `#1-batteries` resolve. */
function slugify(children) {
  const text = React.Children.toArray(children)
    .map((c) => (typeof c === 'string' ? c : c?.props?.children ?? ''))
    .flat()
    .join('')
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-')
}

function heading(Tag) {
  return function Heading({ children, node, ...props }) {
    return (
      <Tag id={slugify(children)} {...props}>
        {children}
      </Tag>
    )
  }
}

export async function generateStaticParams() {
  const logs = getAllLogs()
  return logs.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata(props) {
  const params = await props.params
  const log = getLogBySlug(params.slug)
  if (!log) return {}

  return {
    // The (main) layout's title template already appends the site name.
    title: log.title,
    description: log.description,
    alternates: { canonical: `/write-ups/${log.slug}` },
    ...socialMetadata({
      title: log.title,
      description: log.description,
      path: `/write-ups/${log.slug}`,
      image: heroImage(log),
    }),
  }
}

export default async function LogDetailPage(props) {
  const params = await props.params
  const log = getLogBySlug(params.slug)

  if (!log) {
    notFound()
  }

  const media = Array.isArray(log.media)
    ? log.media
    : log.media
      ? [log.media]
      : []

  const related = log.relatedProject ? getProjectBySlug(log.relatedProject) : null
  const source = logSources[log.slug]

  return (
    <Container>
      <div className="mx-auto max-w-measure py-12 sm:py-16">
        <nav aria-label="Breadcrumb">
          <Link
            href="/write-ups"
            className="font-display text-sm font-semibold text-mute transition hover:text-accent"
          >
            &lt;- all write-ups
          </Link>
        </nav>

        <article className="mt-8">
          <header className="border-b border-rule pb-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-mute">
              <time dateTime={log.date} className="text-accent font-medium">
                {log.date}
              </time>
              <span className="text-rule">/</span>
              <span>{log.readTime}</span>
              <span className="text-rule">/</span>
              <span>{log.category}</span>
              {source && (
                <>
                  <span className="text-rule">/</span>
                  <a
                    href={source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent underline decoration-rule underline-offset-4 transition hover:decoration-accent"
                  >
                    Source [^]
                  </a>
                </>
              )}
            </div>

            <h1 className="display-wide mt-4 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
              {log.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-mute sm:text-lg">
              {log.description}
            </p>

            {log.tags?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {log.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-panel px-2 py-0.5 font-mono text-2xs text-mute border border-rule/50"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Visual Media Gallery */}
          {media.length > 0 && (
            <div className="my-10 space-y-8">
              {media.map((item, idx) => {
                if (item.type === 'youtube') {
                  return (
                    <YouTubeEmbed
                      key={item.youtubeId || idx}
                      youtubeId={item.youtubeId}
                      caption={item.caption}
                    />
                  )
                }
                if (item.type === 'video') {
                  return (
                    <InlineVideo
                      key={item.sources?.[0]?.src || idx}
                      sources={item.sources}
                      ratio={item.ratio}
                      poster={item.poster}
                      caption={item.caption}
                    />
                  )
                }
                return (
                  <MediaFrame
                    key={item.src || idx}
                    src={item.src}
                    alt={item.alt || log.title}
                    width={item.width || 800}
                    height={item.height || 500}
                    caption={item.caption}
                  />
                )
              })}
            </div>
          )}

          {/* Article Markdown Content */}
          <Prose className="mt-8 pt-2" data-mdx-content>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
              components={{
                h2: heading('h2'),
                h3: heading('h3'),
                img: ({ src, alt }) => (
                  <MaterializeMedia
                    key={String(src)}
                    kind="image"
                    src={src}
                    alt={alt || ''}
                    loading="lazy"
                    wrapperClassName="my-6 inline-block max-w-full border border-rule bg-panel"
                    className="block h-auto max-h-[520px] w-auto max-w-full object-contain"
                  />
                ),
                p: ({ children, ...props }) => {
                  const flat = React.Children.toArray(children)
                  const nonEmpty = flat.filter((c) => !(typeof c === 'string' && c.trim() === ''))
                  if (nonEmpty.length === 1) {
                    const only = nonEmpty[0]
                    if (React.isValidElement(only) && only.props.href && isYouTubeUrl(only.props.href)) {
                      const id = extractYouTubeId(only.props.href)
                      if (id) return <YouTubeEmbed youtubeId={id} />
                    }
                    if (typeof only === 'string' && isYouTubeUrl(only.trim())) {
                      const id = extractYouTubeId(only.trim())
                      if (id) return <YouTubeEmbed youtubeId={id} />
                    }
                    const text = nonEmpty
                      .map((c) => {
                        if (typeof c === 'string') return c
                        if (React.isValidElement(c) && typeof c.props.children === 'string')
                          return c.props.children
                        if (React.isValidElement(c) && Array.isArray(c.props.children))
                          return c.props.children.join('')
                        return ''
                      })
                      .join('')
                      .trim()
                    if (isYouTubeUrl(text)) {
                      const id = extractYouTubeId(text)
                      if (id) return <YouTubeEmbed youtubeId={id} />
                    }
                  }
                  return <p {...props}>{children}</p>
                },
              }}
            >
              {log.content}
            </ReactMarkdown>
          </Prose>

          {/* Related Case Study Bridge */}
          {related && (
            <div className="mt-14 rounded-sm border border-field/25 bg-field/[0.06] p-6">
              <p className="font-mono text-xs font-medium text-field">
                Related project case study
              </p>
              <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {related.title}
                  </h3>
                  <p className="mt-1 text-sm text-mute">
                    {related.summary}
                  </p>
                </div>
                <Link
                  href={`/projects/${related.slug}`}
                  className="inline-flex shrink-0 items-center gap-1 rounded bg-field px-4 py-2 font-display text-sm font-semibold text-surface transition hover:bg-accent"
                >
                  {'View case study ->'}
                </Link>
              </div>
            </div>
          )}
        </article>
      </div>
    </Container>
  )
}