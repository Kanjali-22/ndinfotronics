import { industries } from '../../data/home'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from './SectionHeading'

export function IndustriesSection() {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading title="Technology Solutions Across Industries" />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {industries.map((industry, index) => {
            const Icon = industry.icon
            return (
              <Reveal key={industry.title} delay={index * 0.04}>
                <article className="h-full rounded-2xl border border-navy/10 bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 dark:border-ndi-border dark:bg-ndi-card">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy/10 text-navy dark:bg-accent/15 dark:text-accent">
                    <Icon size={18} />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-navy dark:text-ndi-text">{industry.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted dark:text-ndi-muted">{industry.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
