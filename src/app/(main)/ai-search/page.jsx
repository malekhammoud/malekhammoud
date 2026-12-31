import Link from 'next/link'

import { AgentLoop } from '@/components/ai-search/AgentLoop'
import { AnswerGap } from '@/components/ai-search/AnswerGap'
import { FaqLedger } from '@/components/ai-search/FaqLedger'
import { ResearchShift } from '@/components/ai-search/ResearchShift'
import { TimelineSteps } from '@/components/ai-search/TimelineSteps'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { MaterializeMedia } from '@/components/MaterializeMedia'
import { pageMetadata } from '@/lib/og'
import { siteConfig } from '@/lib/site'

/*
  /ai-search: the client page for Malek's AI search practice.

  Laid out as a short field report: the gap (hero specimen), the shift,
  the case file (IsMyTripSafe), the operator's note, the pilot, questions.
  Every number must be checkable; edit the data below, not the JSX.
*/

const PILOT_SPOTS_LEFT = 3
const PILOT_SPOTS_TOTAL = 5
const PILOT_SPOTS_TAKEN = PILOT_SPOTS_TOTAL - PILOT_SPOTS_LEFT

const MCKINSEY_URL =
  'https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/new-front-door-to-the-internet-winning-in-the-age-of-ai-search'

const proofStats = [
  { value: '8,000+', label: 'People from search' },
  { value: '1,000+', label: 'City guides' },
  { value: '$0', label: 'Spent on ads' },
  { value: '0', label: 'Domain authority at launch' },
]

const steps = [
  {
    when: 'Week 1',
    title: 'Find the questions.',
    body: 'We lock the questions your buyers ask before they call anyone. I run them through ChatGPT, Perplexity, Gemini and Google AI Overviews and record who gets named. That list is your baseline.',
  },
  {
    when: 'Weeks 2 to 8',
    title: 'Fix what AI reads.',
    body: 'Every day, my agents re-run your questions across all four engines and flag any answer you lose. I decide the fix and ship it: a direct answer, a named source, current facts, markup an engine can parse.',
  },
  {
    when: 'Day 30 + Day 60',
    title: 'Show what changed.',
    body: 'I run the same questions again across the same engines and send a five-minute report: where you are named, what moved, what did not, and what I would do next.',
  },
]

const timeline = [
  {
    date: 'May 2024',
    text: 'AI Overviews begin rolling out at the top of Google Search.',
    source: 'Google',
    href: 'https://blog.google/products-and-platforms/products/search/generative-ai-google-search-may-2024',
  },
  {
    date: 'Mar 2025',
    text: 'Google opens AI Mode as an early experiment in Labs.',
    source: 'Google',
    href: 'https://blog.google/products/search/ai-mode-search',
  },
  {
    date: 'Jul 2025',
    text: "76% of AI Overview citations come from pages in Google's top 10.",
    source: 'Ahrefs',
    href: 'https://ahrefs.com/blog/ai-overview-citations-top-10',
  },
  {
    date: 'Mar 2026',
    text: 'That share falls to 38%.',
    source: 'Ahrefs',
    href: 'https://ahrefs.com/blog/ai-overview-citations-top-10',
  },
]

const faqs = [
  {
    q: 'How is AI search different from SEO?',
    a: 'SEO competes for a link on a page of links. AI search, sometimes called GEO, competes to be the sentence an AI assistant gives. Some agencies bolt AI onto an SEO retainer; I start with the answer. The same clear pages and named sources usually help Google too, but that is a side effect, not the pitch.',
  },
  {
    q: 'How does this turn into revenue?',
    a: 'AI answers appear at the moment someone is deciding who to contact, so when you are named and linked, buyers arrive already warm. The pilot measures the questions you win before and after, and we can look at your site analytics together. I do not guarantee a revenue number. What I guarantee is the measurement: same questions, same engines, before and after, in writing.',
  },
  {
    q: 'What does the pilot cost?',
    a: 'Nothing for 60 days. I take five businesses at a time because I do the work myself, and I would rather earn five measured before-and-afters than another case study I do not have yet. If it worked and you want to continue at day 60, I quote a monthly fee; pricing is set on the call and nothing auto-renews. Starting takes site access and one hour to agree on the questions.',
  },
  {
    q: 'Who is this not for?',
    a: 'Not for you if you want a ranking guarantee or have no site and no customers to build on. It fits a business that already has real customers and an offer worth recommending.',
  },
]

const description =
  'AI search optimization for businesses. Malek Hammoud gets your business named and recommended in ChatGPT, Perplexity, Gemini and Google AI Overviews. Free 60-day pilot.'

export const metadata = pageMetadata({
  title: 'AI search optimization: turn AI answers into customers',
  description,
  path: '/ai-search',
})

function JsonLd() {
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'AI search optimization',
      alternateName: 'GEO',
      serviceType: 'AI search optimization',
      description,
      url: `${siteConfig.url}/ai-search`,
      areaServed: [
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'United States' },
      ],
      provider: {
        '@type': 'Person',
        name: siteConfig.name,
        url: siteConfig.url,
        email: siteConfig.email,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}

export default function AiSearch() {
  return (
    <>
      <JsonLd />

      <Container>
        <section className="pb-12 pt-8 sm:pb-16 sm:pt-10">
          <h1 className="intro display-wide font-display text-[clamp(2.1rem,10vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.045em] text-ink">
            <span className="block">Get chosen when</span>
            <span className="block">your customers</span>
            <span className="block">
              ask <span className="text-accent">ChatGPT.</span>
            </span>
          </h1>

          <div className="mt-8 grid gap-10 border-t border-ink pt-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
            <div className="min-w-0">
              <p
                className="intro max-w-[40ch] font-body text-[1.25rem] leading-[1.55] text-ink"
                style={{ animationDelay: '80ms' }}
              >
                I&apos;m Malek. I do AI search optimization for businesses. When
                a buyer asks ChatGPT, Perplexity, Gemini or Google for the best
                option, I get your business into the answer.
              </p>
              <div
                className="intro mt-7"
                style={{ animationDelay: '160ms' }}
              >
                <Button href="/meet" track="ai-search-hero">
                  Book a 15-minute call
                </Button>
              </div>
              <p
                className="intro mt-4 font-mono text-[11px] leading-relaxed text-mute"
                style={{ animationDelay: '200ms' }}
              >
                Free 60-day pilot · {PILOT_SPOTS_LEFT} of {PILOT_SPOTS_TOTAL}{' '}
                spots open
              </p>
              <p
                className="intro mt-1.5 font-mono text-[10px] leading-relaxed text-mute"
                style={{ animationDelay: '230ms' }}
              >
                24/7 agents research, think and test.
              </p>
            </div>

            <div
              className="intro min-w-0"
              style={{ animationDelay: '140ms' }}
            >
              <AnswerGap />
            </div>
          </div>
        </section>
      </Container>

      <section
        id="shift"
        className="paper-sheet border-t border-rule py-12 sm:py-16"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-end lg:gap-16">
            <h2 className="display-wide max-w-[14ch] font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
              People used to search for you. Now they ask for you.
            </h2>
            <div className="max-w-[46ch]">
              <p className="text-[16.5px] leading-relaxed text-ink">
                People used to type a query and scroll through ten links. Now
                buyers ask AI for one recommendation: which tool, which vendor,
                which option is best.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-mute">
                If AI does not name you, a competitor gets the call.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-10 border-t border-ink pt-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
            <ResearchShift />

            <div className="min-w-0 border-t-2 border-ink pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
                Forecast
              </p>
              <p className="display-wide mt-3 font-display text-[clamp(3rem,5vw,4.5rem)] font-bold leading-[0.85] tracking-[-0.04em] text-ink">
                $750B
              </p>
              <p className="mt-4 max-w-[28ch] text-[15px] leading-relaxed text-ink">
                in US revenue will flow through AI search by 2028.
              </p>
              <a
                href={MCKINSEY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="undraw mt-3 inline-block font-mono text-[10px] text-mute"
              >
                McKinsey, October 2025
              </a>
            </div>
          </div>

          <div className="mt-10 border-t border-rule pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <p className="display-wide max-w-[22ch] font-display text-[clamp(1.35rem,2.4vw,1.85rem)] font-semibold leading-snug text-ink">
                Only 16% of brands track AI search performance.
              </p>
              <a
                href={MCKINSEY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="undraw font-mono text-[10px] text-mute"
              >
                McKinsey, October 2025
              </a>
            </div>

            <ol
              aria-label="How Google search has changed"
              className="mt-6 grid gap-x-8 gap-y-6 border-t border-rule pt-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {timeline.map((item) => (
                <li key={item.date}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                    {item.date}
                  </p>
                  <p className="mt-2 text-[15px] leading-snug text-ink">
                    {item.text}
                  </p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="undraw mt-2 inline-block font-mono text-[10px] text-mute"
                  >
                    {item.source}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section id="proof" className="border-t border-rule py-12 sm:py-16">
        <Container>
          <h2 className="display-wide font-display text-[clamp(2.4rem,5.2vw,4.25rem)] font-bold leading-[0.93] tracking-[-0.04em] text-ink">
            <span className="block">Zero authority. Zero ads.</span>
            <span className="block">8,000+ people.</span>
          </h2>
          <div className="mt-8 grid gap-10 border-t border-ink pt-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-16">
            <div className="min-w-0">
              <p className="max-w-[46ch] text-[16.5px] leading-relaxed text-ink">
                IsMyTripSafe is not a client project. I built it with River
                Tompkins; I was the developer. It answers one question for
                1,000+ cities: is it safe to go there? Hand-optimising every
                page was slow, so I got lazy and automated the SEO. It worked.
                Since July 2026, more than 8,000 people have found it through
                search. Most of its Google impressions come from full-question
                searches like &ldquo;is Cape Town safe to visit&rdquo;, the
                same questions people now ask AI.
              </p>
              <p className="mt-4 max-w-[44ch] border-l-2 border-accent pl-4 font-display text-[15px] font-semibold leading-snug text-ink">
                What it proves for your pilot: I know how to take one question
                from nothing to pages search engines surface for the full
                question.
              </p>
              <div className="mt-6">
                <Link
                  href="/projects/ismytripsafe"
                  className="undraw font-display text-sm font-semibold text-accent"
                >
                  Read the full case study <span aria-hidden="true">-&gt;</span>
                </Link>
              </div>
            </div>

            <div className="min-w-0">
              <dl className="border-t border-ink">
                {proofStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between gap-6 border-b border-rule py-4"
                  >
                    <dt className="max-w-[22ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-mute">
                      {stat.label}
                    </dt>
                    <dd className="display-wide shrink-0 font-display text-[clamp(2.25rem,3.6vw,3.25rem)] font-bold leading-none tracking-tight text-ink tabular-nums">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section className="dark-sheet py-12 text-surface sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,1.56fr)] lg:gap-16">
            <figure className="plate w-full max-w-[190px] self-start border border-deep-rule bg-[#1b1f23] p-1.5 sm:max-w-[220px]">
              <div className="relative aspect-[4/5] overflow-hidden border border-deep-rule/70 bg-deep">
                <MaterializeMedia
                  kind="image"
                  src="/images/portrait.webp"
                  alt="Malek Hammoud"
                  loading="lazy"
                  duration={1100}
                  wrapperClassName="h-full w-full align-top"
                  className="block h-full w-full object-cover grayscale"
                />
              </div>
              <figcaption className="px-1 pb-1 pt-2 font-mono text-[10px] text-fog">
                Malek Hammoud / {siteConfig.location}
              </figcaption>
            </figure>

            <div className="min-w-0 max-w-[62ch]">
              <h2 className="display-wide max-w-[16ch] font-display text-[clamp(2.1rem,3.8vw,3.5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-surface">
                You run the business. I make sure AI sends it customers.
              </h2>
              <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-silver">
                I&apos;m one person, not an agency with an account team. I
                automated the repetitive SEO work on IsMyTripSafe, and the
                system runs it while I provide the judgment; that gave me time
                to keep learning and experimenting. I bring the same approach
                to your business: find the questions buyers ask, then build the
                pages, sources and facts AI engines read.
              </p>
              <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-fog">
                I didn&apos;t come from an SEO agency. I built for AI search
                from the start, and the same work still makes Google rank you
                better.
              </p>
            </div>
          </div>

          <div className="mt-12 sm:mt-16">
            <AgentLoop />
          </div>
        </Container>
      </section>

      <section id="pilot" className="paper-sheet py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-16">
            <h2 className="display-wide max-w-[11ch] font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
              What I do. You get the report.
            </h2>
            <p className="max-w-[44ch] text-[16.5px] leading-relaxed text-ink">
              I fix the pages AI reads, then show you which answers changed and
              what traffic came from them. One hour of your time up front, five
              minutes per report after that.
            </p>
          </div>

          <div className="mt-8">
            <TimelineSteps steps={steps} />
          </div>
        </Container>
      </section>

      <section className="bg-accent text-surface">
        <Container className="grid gap-8 py-10 sm:py-14 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-surface/90">
              The 60-day pilot
            </p>
            <p className="display-wide mt-3 font-display text-[clamp(6rem,15vw,12rem)] font-bold leading-[0.78] tracking-[-0.06em] text-surface">
              Free.
            </p>
            <p className="mt-5 font-mono text-[11px] text-surface/90">
              60 days / 4 engines / 2 reports
            </p>
          </div>

          <div className="max-w-[52ch]">
            <p className="text-[1.15rem] leading-[1.55] text-surface">
              One business, one market, 20 to 30 real customer questions across
              ChatGPT, Perplexity, Gemini and Google AI Overviews. I do the work
              from week one through day 60, and you get two short reports. No
              dashboard, no card, no auto-renewal.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-surface/90">
              At day 60, you decide whether to continue. If it worked, I quote a
              monthly fee then; pricing is set on the call. If nothing moved,
              the report says so.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="/meet" variant="light" track="ai-search-pilot">
                Book a 15-minute call
              </Button>
              <div className="flex items-center gap-3">
                <span className="flex gap-1" aria-hidden="true">
                  {Array.from({ length: PILOT_SPOTS_TOTAL }).map((_, index) => (
                    <span
                      key={index}
                      className={
                        index < PILOT_SPOTS_TAKEN
                          ? 'h-2.5 w-2.5 bg-ink'
                          : 'h-2.5 w-2.5 border border-surface'
                      }
                    />
                  ))}
                </span>
                <span className="font-mono text-[11px] text-surface">
                  {PILOT_SPOTS_TAKEN} taken · {PILOT_SPOTS_LEFT} open
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="faq"
        className="paper-sheet border-t border-rule py-12 sm:py-16"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[9ch] font-display text-[clamp(2.4rem,4.6vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
                Questions, answered.
              </h2>
            </div>
            <div className="min-w-0">
              <FaqLedger faqs={faqs} />
            </div>
          </div>
        </Container>
      </section>

      <section className="field-panel text-surface">
        <Container className="grid gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="display-wide max-w-[11ch] font-display text-[clamp(3rem,6.5vw,6.25rem)] font-bold leading-[0.94] tracking-[-0.045em] text-surface">
              Who gets <span className="text-field-lift">the call?</span>
            </h2>
            <p className="mt-5 max-w-[52ch] text-[1.15rem] leading-relaxed text-surface/85">
              Tell me about your business and one question a customer asks when
              they are ready to buy. We&apos;ll spend 15 minutes on the phone
              talking through what the pilot covers and whether it fits.
            </p>
          </div>
          <div>
            <Link
              href="/meet"
              className="inline-flex items-center gap-2 rounded bg-surface px-5 py-3 font-display text-sm font-semibold text-ink transition hover:bg-field-lift"
            >
              Book a 15-minute call
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
