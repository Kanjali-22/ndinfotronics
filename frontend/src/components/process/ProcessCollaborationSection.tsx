import { collaborationPoints } from '../../data/process'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../home/SectionHeading'

export function ProcessCollaborationSection() {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Working together"
            title="Built Through Collaboration"
            description="We believe successful projects are built through clear communication, shared understanding and continuous collaboration throughout the development journey."
          />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {collaborationPoints.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04}>
              <article className="h-full rounded-2xl border border-navy/10 bg-surface p-5 dark:border-ndi-border dark:bg-ndi-card">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-ink">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-navy dark:text-ndi-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted dark:text-ndi-muted">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
