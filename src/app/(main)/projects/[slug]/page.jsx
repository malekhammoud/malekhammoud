import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { InlineVideo } from '@/components/InlineVideo'
import { MediaFrame } from '@/components/MediaFrame'
import { PipelineDiagram } from '@/components/PipelineDiagram'
import { YouTubeEmbed } from '@/components/YouTubeEmbed'
import { heroImage, socialMetadata } from '@/lib/og'
import { getAllProjects, getProjectBySlug } from '@/lib/projects'
import { projectSources } from '@/lib/site'

export async function generateStaticParams() {
  const projects = getAllProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata(props) {
  const params = await props.params
  const project = getProjectBySlug(params.slug)
  if (!project) return {}

  const title = `${project.title} | Case Study`

  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    ...socialMetadata({
      title,
      description: project.summary,
      path: `/projects/${project.slug}`,
      image: heroImage(project),
    }),
  }
}

/* Case-study diagrams, keyed by project slug. */
const PIPELINES = {
  ismytripsafe: {
    title: 'IsMyTripSafe research pipeline, one request end to end',
    steps: [
      { label: 'Geocode', detail: 'City to coordinates and country' },
      { label: 'Structured indicators', detail: 'Crime, governance, health, disasters' },
      { label: 'US / UK / Canada advisories', detail: 'Three government feeds' },
      { label: 'Keyless web research', detail: 'News RSS, DuckDuckGo, article extracts' },
      { label: 'One model call', detail: 'Verdict grounded in the dossier' },
      { label: '0–100 score + verdict', detail: 'Non-compensatory scoring' },
    ],
  },
}

const STATUS = {
  PRODUCTION: 'Shipped',
  'HACKATHON WINNER': 'Hackathon winner',
  'HACKATHON PROJECT': 'Hackathon project',
  'NATIONAL AWARD': 'National award',
  'REGIONAL AWARD': 'Regional award',
  RESEARCH: 'Research / Prototype',
  'OPEN SOURCE': 'Open source',
  ARCHIVED: 'Archived',
}

export default async function ProjectDetailPage(props) {
  const params = await props.params
  const project = getProjectBySlug(params.slug)

  if (!project) {
    notFound()
  }

  const media = Array.isArray(project.media)
    ? project.media
    : project.media
      ? [project.media]
      : []

  const source = projectSources[project.slug]
  const pipeline = PIPELINES[project.slug]

  return (
    <Container>
      <nav aria-label="Breadcrumb" className="pt-10">
        <Link
          href="/projects"
          className="font-display text-sm font-semibold text-mute transition hover:text-accent"
        >
          &lt;- all work
        </Link>
      </nav>

      <article className="py-10 sm:py-14">
        <header className="max-w-2xl">
          <p className="font-mono text-xs text-mute">
            {project.year} / {project.category}
          </p>
          <h1 className="display-wide mt-4 max-w-4xl font-display text-4xl font-bold sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 font-body text-xl italic leading-relaxed text-mute">
            {project.subtitle}
          </p>
          {project.badge && (
            <p className="mt-4 font-mono text-xs text-accent">{project.badge}</p>
          )}
          {source && (
            <p className="mt-4">
              <a
                href={source}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-medium text-accent underline decoration-rule underline-offset-4 transition hover:decoration-accent"
              >
                Source [^]
              </a>
            </p>
          )}
        </header>

        {media.length > 0 && (
          <div className="mt-10 space-y-8">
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
                  alt={item.alt || project.title}
                  width={item.width || 800}
                  height={item.height || 500}
                  caption={item.caption}
                />
              )
            })}
          </div>
        )}

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_15.5rem] lg:gap-12">
          <div className="min-w-0 space-y-12">
            {/* The problem */}
            {project.caseStudyText?.problem && (
              <section>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  The problem
                </h2>
                <div className="mt-3 space-y-4 max-w-[62ch] text-base leading-relaxed text-ink">
                  {project.caseStudyText.problem.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            {/* The constraint */}
            {project.caseStudyText?.constraint && (
              <section>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  The constraint
                </h2>
                <div className="mt-3 space-y-4 max-w-[62ch] text-base leading-relaxed text-mute">
                  {project.caseStudyText.constraint.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            {/* What I built */}
            {project.caseStudyText?.whatIBuilt && (
              <section>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  What I built
                </h2>
                <div className="mt-3 space-y-4 max-w-[62ch] text-base leading-relaxed text-ink">
                  {project.caseStudyText.whatIBuilt.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
                {pipeline && (
                  <PipelineDiagram title={pipeline.title} steps={pipeline.steps} />
                )}
              </section>
            )}

            {/* The outcome */}
            {project.caseStudyText?.outcome && (
              <section>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  The outcome
                </h2>
                <div className="mt-3 space-y-4 max-w-[62ch] text-base leading-relaxed text-mute">
                  {project.caseStudyText.outcome.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            {/* Links */}
            {project.links?.length > 0 && (
              <section>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Links
                </h2>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target={link.href.startsWith('http') || link.href.endsWith('.pdf') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className="text-accent underline decoration-rule underline-offset-4 transition hover:decoration-accent font-medium"
                    >
                      {link.label} {link.href.startsWith('http') || link.href.endsWith('.pdf') ? '[^]' : '->'}
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside>
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="rounded-sm border border-rule border-t-2 border-t-accent bg-panel/60 p-5">
                <dl className="space-y-3 font-mono text-xs">
                  {[
                    ['Year', project.year],
                    ['Category', project.category],
                    ['Status', STATUS[project.status] || project.status],
                  ].map(([label, value]) => (
                    <div key={label} className="border-b border-rule/40 pb-2 last:border-0 last:pb-0">
                      <dt className="text-mute">{label}</dt>
                      <dd className="mt-0.5 text-ink font-medium">{value}</dd>
                    </div>
                  ))}
                  {project.stack?.length > 0 && (
                    <div>
                      <dt className="text-mute">Stack</dt>
                      <dd className="mt-1 leading-relaxed text-ink">
                        {project.stack.join(', ')}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {project.metrics?.length > 0 && (
                <div className="rounded-sm border border-rule border-t-2 border-t-accent bg-panel/60 p-5">
                  <h3 className="mb-3 font-display text-sm font-semibold text-ink">
                    At a glance
                  </h3>
                  <dl className="space-y-2.5 font-mono text-xs">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex items-baseline justify-between gap-3 border-b border-rule/30 pb-1.5 last:border-0 last:pb-0"
                      >
                        <dt className="text-mute">{metric.label}</dt>
                        <dd className="text-right text-ink font-medium">{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </Container>
  )
}