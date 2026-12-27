import { ContactForm } from '@/components/ContactForm'
import { Container } from '@/components/Container'
import { TtyText } from '@/components/TtyText'
import { siteConfig } from '@/lib/site'

export const metadata = {
  title: 'Contact',
  description:
    'Get in touch with Malek Hammoud — a project, a role, or a question about something he built.',
  alternates: { canonical: '/contact' },
}

export default function Contact() {
  return (
    <Container>
      <div className="max-w-[64rem] py-14 sm:py-20">
        <header>
          <p className="mb-4 text-xs text-mute">
            <span className="text-accent">$</span> cat contact.txt
          </p>
          <h1 className="mt-3">
            <TtyText
              text={'SEND A\nNOTE.'}
              className="w-full max-w-[11rem] text-ink sm:max-w-[13rem]"
            />
          </h1>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink">
            A project, a role, a question about something I built — tell me a
            bit and I’ll get back to you within a working day.
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,36rem)_16rem] lg:gap-16">
          <ContactForm />

          <aside className="border-t border-rule pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="font-display text-sm font-semibold text-field">
              Prefer email?
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="undraw mt-3 inline-block font-body text-xl italic leading-snug text-ink"
            >
              {siteConfig.email}
            </a>
            <p className="mt-4 max-w-[28ch] text-base leading-relaxed text-mute">
              Based in {siteConfig.location}, Eastern Time. I read every note
              and reply within one working day.
            </p>
            <p className="mt-5 max-w-[28ch] text-base leading-relaxed text-mute">
              Client projects, Summer 2027 roles, or a question about the work
              — it all lands in the same inbox.
            </p>
          </aside>
        </div>
      </div>
    </Container>
  )
}
