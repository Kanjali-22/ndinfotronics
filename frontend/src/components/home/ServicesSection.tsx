import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from './SectionHeading'

export function ServicesSection() {
  return (
    <section className="bg-surface py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title="Comprehensive Technology Solutions"
            description="From digital experiences to intelligent software systems, we provide technology solutions designed around your business goals."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.slug} delay={index * 0.04}>
                <article className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-md dark:border-ndi-border dark:bg-ndi-card">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy/10 text-navy transition group-hover:bg-accent/15 group-hover:text-accent dark:bg-accent/15 dark:text-accent">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-navy dark:text-ndi-text">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted dark:text-ndi-muted">{service.shortDescription}</p>
                  <Link
                    to={service.path}
                    aria-label={`Learn more about ${service.title}`}
                    className="mt-5 inline-flex text-sm font-semibold text-navy transition hover:text-accent dark:text-accent"
                  >
                    Learn more about {service.title}
                  </Link>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-10">
          <Button to="/services" variant="secondary">
            Explore All Services
          </Button>
        </Reveal>
      </Container>
    </section>
  )
}
