import { Eye, Target } from 'lucide-react'
import { companyValues } from '../../data/about'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../home/SectionHeading'

export function MissionVisionValuesSection() {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What drives us"
            title="Purpose, Vision & Principles"
            description="Our work is guided by a practical mission, a clear vision and the principles that shape how we collaborate and deliver."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <article className="relative h-full overflow-hidden rounded-[1.75rem] border border-navy/10 bg-navy-dark p-6 text-white dark:border-ndi-border dark:bg-ndi-elevated sm:p-8">
              <div className="hero-grid absolute inset-0 opacity-25" />
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <Target size={22} />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Our Mission</p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight">Practical solutions for real business goals</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                  To create practical and effective digital solutions that help businesses improve operations and
                  achieve their goals.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="relative h-full overflow-hidden rounded-[1.75rem] border border-navy/10 bg-surface p-6 dark:border-ndi-border dark:bg-ndi-card sm:p-8">
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-accent/20" />
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy/10 text-navy dark:bg-accent/15 dark:text-accent-ink">
                  <Eye size={22} />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">Our Vision</p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight text-navy dark:text-ndi-text">
                  Reliable technology for a connected future
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted dark:text-ndi-muted sm:text-base">
                  To contribute to a digitally connected future through innovative, reliable and scalable technology
                  solutions.
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-ink">Our Values</p>
        </Reveal>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {companyValues.map((value, index) => {
            const Icon = value.icon
            return (
              <Reveal key={value.title} delay={index * 0.04}>
                <article className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 dark:border-ndi-border dark:bg-ndi-card">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy/10 text-navy transition group-hover:bg-accent/15 group-hover:text-navy dark:bg-accent/15 dark:text-accent-ink">
                    <Icon size={18} />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-navy dark:text-ndi-text">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted dark:text-ndi-muted">{value.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
