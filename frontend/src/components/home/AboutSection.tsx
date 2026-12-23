import { aboutHighlights, aboutPoints } from '../../data/home'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from './SectionHeading'

export function AboutSection() {
  return (
    <section className="border-t border-navy/10 bg-white py-16 dark:border-ndi-border dark:bg-ndi-bg sm:py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="About us"
            title="Driving Digital Innovation Through Technology"
            description="At Neuro Dynamic Infotronics, we focus on building practical, scalable and innovative digital solutions that help businesses adapt, evolve and grow in a technology-driven world."
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {aboutPoints.map((point) => (
              <li
                key={point}
                className="rounded-xl border border-navy/10 bg-surface px-4 py-3 text-sm font-medium text-navy dark:border-ndi-border dark:bg-ndi-card dark:text-ndi-text"
              >
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button to="/about">Discover Our Company</Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-navy/10 bg-navy-dark p-6 text-white shadow-xl dark:border-ndi-border dark:bg-ndi-elevated">
            <div className="hero-grid absolute inset-0 opacity-30" />
            <div className="relative space-y-4">
              {aboutHighlights.map((item) => {
                const Icon = item.icon
                return (
                  <article key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold">{item.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-300">{item.description}</p>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
