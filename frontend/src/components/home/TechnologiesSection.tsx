import { technologyGroups } from '../../data/home'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from './SectionHeading'

const technologies = technologyGroups.flatMap((group) => group.items)

const marqueeRows = [
  { items: technologies.slice(0, 7), reverse: false, duration: '78s' },
  { items: technologies.slice(7, 13), reverse: true, duration: '88s' },
  { items: technologies.slice(13), reverse: false, duration: '82s' },
]

function TechPill({ name, logo }: { name: string; logo: string }) {
  return (
    <div className="flex h-14 min-w-[11.5rem] items-center gap-3 rounded-2xl border border-navy/10 bg-white px-4 shadow-sm dark:border-ndi-border dark:bg-ndi-card">
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface dark:bg-white">
        <img src={logo} alt="" className="h-6 w-6 object-contain" width={24} height={24} loading="lazy" decoding="async" />
      </span>
      <span className="whitespace-nowrap text-sm font-medium text-navy dark:text-ndi-text">{name}</span>
    </div>
  )
}

function MarqueeRow({
  items,
  reverse,
  duration,
}: {
  items: { name: string; logo: string }[]
  reverse: boolean
  duration: string
}) {
  const loopItems = [...items, ...items, ...items]

  return (
    <div className="tech-marquee">
      <div
        className={`tech-marquee-track ${reverse ? 'tech-marquee-track-reverse' : ''}`}
        style={{ animationDuration: duration }}
      >
        <div className="tech-marquee-group">
          {loopItems.map((item, index) => (
            <TechPill key={`${item.name}-${index}`} name={item.name} logo={item.logo} />
          ))}
        </div>
        <div className="tech-marquee-group" aria-hidden="true">
          {loopItems.map((item, index) => (
            <TechPill key={`${item.name}-dup-${index}`} name={item.name} logo={item.logo} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function TechnologiesSection() {
  return (
    <section className="overflow-hidden bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            title="Technology Stack Behind Our Solutions"
            description="Leveraging modern technologies and development frameworks to create reliable, scalable and future-ready digital solutions."
          />
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted dark:text-ndi-muted">
            These names identify tools and platforms used in delivery. They do not indicate certifications or official
            partnerships.
          </p>
        </Reveal>
      </Container>

      <Reveal className="mt-10 space-y-4">
        {marqueeRows.map((row) => (
          <MarqueeRow key={row.items.map((item) => item.name).join('-')} {...row} />
        ))}
      </Reveal>
    </section>
  )
}
