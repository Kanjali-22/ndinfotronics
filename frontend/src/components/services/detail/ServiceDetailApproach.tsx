import type { ProcessStep } from '../../../types/content'
import { Button } from '../../ui/Button'
import { Container } from '../../ui/Container'
import { Reveal } from '../../ui/Reveal'
import { SectionHeading } from '../../home/SectionHeading'

type ServiceDetailApproachProps = {
  heading: string
  steps: ProcessStep[]
}

export function ServiceDetailApproach({ heading, steps }: ServiceDetailApproachProps) {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Our approach" title={heading} align="center" />
        </Reveal>
        <div role="list" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <Reveal key={step.number} delay={index * 0.04} className="h-full">
                <div role="listitem" className="flex h-full flex-col rounded-2xl border border-navy/10 bg-surface p-5 dark:border-ndi-border dark:bg-ndi-card">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy/10 text-navy dark:bg-accent/15 dark:text-accent">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.16em] text-accent-ink">{step.number}</span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-navy dark:text-ndi-text">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted dark:text-ndi-muted">{step.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
        <Reveal className="mt-10 flex justify-center">
          <Button to="/process" variant="secondary">
            Explore Our Process
          </Button>
        </Reveal>
      </Container>
    </section>
  )
}
