import type { FeatureItem } from '../../../types/content'
import { Container } from '../../ui/Container'
import { Reveal } from '../../ui/Reveal'
import { SectionHeading } from '../../home/SectionHeading'

type ServiceDetailWhyChooseProps = {
  heading: string
  items: FeatureItem[]
}

export function ServiceDetailWhyChoose({ heading, items }: ServiceDetailWhyChooseProps) {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading title={heading} align="center" />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={index * 0.04} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 dark:border-ndi-border dark:bg-ndi-card">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy/10 text-navy transition group-hover:bg-accent/15 group-hover:text-accent dark:bg-accent/15 dark:text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-navy dark:text-ndi-text">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted dark:text-ndi-muted">{item.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
