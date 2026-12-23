import { whoWeArePoints } from '../../data/about'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../home/SectionHeading'
import { WhoWeAreVisual } from './WhoWeAreVisual'

export function WhoWeAreSection() {
  return (
    <section className="border-t border-navy/10 bg-surface py-16 dark:border-ndi-border dark:bg-ndi-bg sm:py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="Who we are"
            title="Technology Meets Business Innovation"
            description="At Neuro Dynamic Infotronics, we focus on building practical, scalable and innovative digital solutions that help businesses adapt, evolve and grow in a technology-driven world."
          />
          <ul className="mt-6 grid gap-3">
            {whoWeArePoints.map((point) => (
              <li
                key={point}
                className="rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-medium text-navy dark:border-ndi-border dark:bg-ndi-card dark:text-ndi-text"
              >
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <WhoWeAreVisual />
        </Reveal>
      </Container>
    </section>
  )
}
