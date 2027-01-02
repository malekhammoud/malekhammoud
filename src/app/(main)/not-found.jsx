import { Button } from '@/components/Button'
import { Container } from '@/components/Container'

export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
  // Don't inherit the layout's canonical, which points at the homepage.
  alternates: { canonical: null },
}

export default function NotFound() {
  return (
    <Container>
      <div className="max-w-measure py-24 sm:py-32">
        <p className="font-mono text-sm font-medium text-accent">404</p>
        <h1 className="display-wide mt-3 font-display text-4xl font-bold sm:text-6xl">
          That page isn’t here.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-mute">
          It may have moved. Try the projects or the write-ups.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Button href="/">Home</Button>
          <Button href="/projects" variant="secondary">
            Projects
          </Button>
          <Button href="/write-ups" variant="secondary">
            Write-ups
          </Button>
        </div>
      </div>
    </Container>
  )
}