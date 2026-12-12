import Link from 'next/link'

import { CatalogueThumb } from '@/components/CatalogueThumb'
import { Container } from '@/components/Container'
import { getAllProjects } from '@/lib/projects'

export const metadata = {
  title: 'Projects',
  description:
    'Everything Malek Hammoud has shipped, in order: Linux distributions, robots, local AI infrastructure, and the mods that started it.',
  alternates: { canonical: '/projects' },
}

export const dynamic = 'force-static'

export default function ProjectsCatalog() {
  const projects = [...getAllProjects()].sort((a, b) => {
    const yearDiff = parseInt(b.year) - parseInt(a.year)
    if (yearDiff !== 0) return yearDiff
    return 0
  })

  return (
    <Container>
      <header className="max-w-[62ch] pb-12 pt-14 sm:pb-16 sm:pt-20">
        <h1 className="display-wide font-display text-4xl font-bold sm:text-5xl">
          Everything I’ve shipped.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-mute">
          The full list — from the maze-solving robot and Java games I started
          with in high school to autonomous weed-spraying robots, production
          Linux distributions, and a travel-safety platform. Each one has a
          case study with the real trade-offs and the code.
        </p>
        <p className="mt-5 font-mono text-xs text-mute">
          {projects.length} projects · {projects[projects.length - 1].year}–{projects[0].year}
        </p>
      </header>

      <ul className="border-t border-rule pb-20">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="group grid gap-6 border-b border-rule py-10 sm:grid-cols-[4rem_20rem_minmax(0,1fr)] sm:gap-8 sm:py-12"
          >
            <span className="font-mono text-xs text-accent sm:pt-2">
              {project.year}
            </span>

            <Link
              href={`/projects/${project.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className="block shrink-0"
            >
              <CatalogueThumb
                thumb={project.thumb}
                media={project.media}
                title={project.title}
                fallback="/images/projects/webdev.webp"
              />
            </Link>

            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                <h2 className="font-display text-2xl font-semibold leading-tight">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition hover:text-accent"
                  >
                    {project.title}
                  </Link>
                </h2>
                {project.badge && (
                  <span className="rounded-sm border border-accent/25 bg-accent/[0.06] px-2 py-0.5 font-mono text-2xs text-accent">
                    {project.badge}
                  </span>
                )}
              </div>

              <p className="mt-2.5 max-w-[64ch] text-[15px] leading-relaxed text-mute">
                {project.summary}
              </p>

              <p className="mt-4 font-mono text-xs leading-relaxed text-mute">
                {project.stack.join(' · ')}
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-display text-sm font-semibold">
                <Link
                  href={`/projects/${project.slug}`}
                  className="undraw text-accent"
                >
                  Case study
                </Link>
                {project.links
                  ?.filter(
                    (link) =>
                      link.href.startsWith('http') || link.href.endsWith('.pdf'),
                  )
                  .map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="undraw text-mute transition hover:text-ink"
                    >
                      {link.label} ↗
                    </a>
                  ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  )
}
