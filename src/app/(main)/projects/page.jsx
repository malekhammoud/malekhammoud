import { Container } from '@/components/Container'
import { ProjectCard } from '@/components/ProjectCard'
import { TtyText } from '@/components/TtyText'
import { getAllProjects } from '@/lib/projects'

export const metadata = {
  title: 'Projects',
  description:
    'Everything Malek Hammoud has shipped: a Linux distribution, robots, drones, a travel-safety platform, and the games and mods that started it.',
  alternates: { canonical: '/projects' },
}

export const dynamic = 'force-static'

export default function ProjectsCatalog() {
  // Newest year first; within a year, featured work first, then by title, so
  // the order never depends on the order files come off the disk.
  const projects = [...getAllProjects()].sort((a, b) => {
    const yearDiff = parseInt(b.year, 10) - parseInt(a.year, 10)
    if (yearDiff !== 0) return yearDiff
    if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1
    return String(a.title).localeCompare(String(b.title))
  })
  const newest = projects[0]?.year
  const oldest = projects[projects.length - 1]?.year

  return (
    <Container>
      <header className="max-w-[62ch] pb-12 pt-14 sm:pb-16 sm:pt-20">
        <p className="mb-4 text-xs text-mute">
          <span className="text-accent">$</span> ls work/
        </p>
        <h1 className="mt-3">
          <TtyText
            text={"EVERYTHING\nI'VE SHIPPED."}
            className="w-full max-w-[17rem] text-ink sm:max-w-[21rem]"
          />
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-mute">
          The full list, from the maze-solving robot and Java games I started
          with in high school to a weed-spraying robot, a Linux distribution,
          and a travel-safety platform. Each one has a short case study: the
          problem, the constraint, what I built, and how it turned out.
        </p>
        {projects.length > 0 && (
          <p className="mt-5 font-mono text-xs text-mute">
            {projects.length} projects / {oldest}–{newest}
          </p>
        )}
      </header>

      <div className="grid gap-4 pb-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={index < 3}
          />
        ))}
      </div>
    </Container>
  )
}
