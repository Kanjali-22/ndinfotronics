import { Quote } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from './SectionHeading'

export function TestimonialsSection() {
  return (
    <section className="bg-surface py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            title="What Our Clients Say"
            description="Genuine client feedback will be published here after review. The cards below are placeholders and can be replaced from the testimonials data file."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <article className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 dark:border-ndi-border dark:bg-ndi-card">
                <div className="flex items-center justify-between">
                  <Quote className="text-accent" size={22} />
                  {item.placeholder ? (
                    <span className="rounded-full border border-amber-300/70 bg-amber-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-100">
                      Placeholder
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 flex-1 text-sm leading-7 text-muted dark:text-ndi-muted">{item.quote}</p>
                <div className="mt-6 border-t border-navy/10 pt-4 dark:border-ndi-border">
                  <p className="font-semibold text-navy dark:text-ndi-text">{item.name}</p>
                  <p className="mt-1 text-sm text-muted dark:text-ndi-muted">
                    {item.designation}, {item.company}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
