import { aboutApproachSteps } from '../../data/about'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../home/SectionHeading'

export function ApproachSection() {
  return (
    <section className="bg-surface py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            title="Turning Ideas Into Practical Solutions"
            description="Every successful digital solution begins with understanding the business behind it. Our approach focuses on clear requirements, thoughtful planning and structured development."
          />
        </Reveal>

        <ol className="relative mt-12 space-y-7 md:space-y-8 xl:grid xl:grid-cols-6 xl:gap-6 xl:space-y-0">
          <div className="absolute bottom-5 left-[1.15rem] top-5 w-px bg-navy/15 dark:bg-white/15 md:bottom-6 md:top-6 xl:left-4 xl:right-4 xl:top-8 xl:bottom-auto xl:h-px xl:w-auto" />
          {aboutApproachSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <Reveal key={step.title} delay={index * 0.04} className="h-full">
                <li className="relative flex h-full gap-4 rounded-2xl border border-navy/10 bg-white p-4 pl-16 dark:border-ndi-border dark:bg-ndi-card xl:flex-col xl:gap-0 xl:p-4 xl:pt-5">
                  <span className="absolute left-3 top-4 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy/10 text-navy dark:bg-accent/15 dark:text-accent xl:static xl:mb-5">
                    <Icon size={16} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold leading-5 text-navy dark:text-ndi-text">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted dark:text-ndi-muted">{step.description}</p>
                  </div>
                </li>
              </Reveal>
            )
          })}
        </ol>

        <Reveal className="mt-10">
          <Button to="/process" variant="secondary">
            Explore Our Development Process
          </Button>
        </Reveal>
      </Container>
    </section>
  )
}
