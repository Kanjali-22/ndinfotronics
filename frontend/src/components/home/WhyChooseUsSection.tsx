import { whyChooseUs } from '../../data/home'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'

export function WhyChooseUsSection() {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent-ink">Why Choose Us</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy dark:text-ndi-text sm:text-4xl">
            Why Businesses Choose Neuro Dynamic Infotronics
          </h2>
          <p className="mt-4 text-base leading-8 text-muted dark:text-ndi-muted sm:text-lg">
            We combine technical expertise, thoughtful design and business-focused development to deliver digital
            solutions that create meaningful value.
          </p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[0.86fr_1.14fr]">
          <Reveal className="relative overflow-hidden rounded-[1.75rem] border border-navy/10 bg-navy-dark p-6 text-white dark:border-ndi-border dark:bg-ndi-elevated sm:p-8">
            <div className="hero-grid absolute inset-0 opacity-25" />
            <div className="pointer-events-none absolute -right-10 top-8 h-40 w-40 rounded-full border border-accent/20" />
            <div className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-accent/10" />
            <div className="relative flex h-full flex-col">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Delivery standard</p>
              <h3 className="mt-3 max-w-sm text-2xl font-semibold leading-tight">
                Practical technology, clear collaboration, and solutions built to last.
              </h3>
              <div className="mt-8 space-y-3">
                {['Understand the business context', 'Design for real users', 'Build for reliability and growth'].map(
                  (item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm text-slate-200">{item}</span>
                    </div>
                  ),
                )}
              </div>
              <div className="mt-auto grid grid-cols-3 gap-2 pt-8">
                <div className="h-16 rounded-xl bg-white/5" />
                <div className="h-16 rounded-xl bg-accent/15" />
                <div className="h-16 rounded-xl bg-white/5" />
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={index * 0.04}>
                  <article className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-surface p-5 transition duration-200 hover:border-accent/40 dark:border-ndi-border dark:bg-ndi-card dark:hover:border-accent/40">
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy/10 text-navy transition group-hover:bg-accent/15 group-hover:text-navy dark:bg-accent/15 dark:text-accent-ink">
                        <Icon size={18} />
                      </span>
                      <span className="text-xs font-semibold tracking-[0.16em] text-accent-ink">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-navy dark:text-ndi-text">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted dark:text-ndi-muted">{item.description}</p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
