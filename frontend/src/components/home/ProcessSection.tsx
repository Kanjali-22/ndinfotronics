import { processSteps } from '../../data/home'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from './SectionHeading'

export function ProcessSection() {
  return (
    <section className="bg-surface py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            title="From Concept to Creation"
            description="A structured development approach that turns business requirements into effective digital solutions."
          />
        </Reveal>

        <div
          role="list"
          className="relative mt-12 space-y-5 md:space-y-6 xl:grid xl:grid-cols-7 xl:gap-6 xl:space-y-0"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-5 left-[1.15rem] top-5 w-px bg-navy/15 dark:bg-white/15 md:bottom-6 md:top-6 xl:left-3 xl:right-3 xl:top-6 xl:bottom-auto xl:h-px xl:w-auto"
          />
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.04} className="h-full">
              <div
                role="listitem"
                className="relative flex h-full items-center rounded-2xl border border-navy/10 bg-white px-4 py-3 pl-14 dark:border-ndi-border dark:bg-ndi-card xl:flex-col xl:items-start xl:px-3 xl:pb-4 xl:pl-3 xl:pt-12"
              >
                <span className="absolute left-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-navy text-[11px] font-semibold text-white dark:bg-accent dark:text-navy-dark xl:left-3 xl:top-3 xl:translate-y-0">
                  {step.number}
                </span>
                <h3 className="text-sm font-semibold leading-5 text-navy dark:text-ndi-text">{step.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Button to="/process" variant="secondary">
            Explore Our Process
          </Button>
        </Reveal>
      </Container>
    </section>
  )
}
