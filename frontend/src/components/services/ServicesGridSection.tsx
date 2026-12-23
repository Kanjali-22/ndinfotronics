import { servicesPageItems } from '../../data/servicesPage'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { ServiceCard } from './ServiceCard'

export function ServicesGridSection() {
  return (
    <section className="bg-white pb-16 dark:bg-ndi-bg sm:pb-20" aria-labelledby="services-grid-heading">
      <Container>
        <h2 id="services-grid-heading" className="sr-only">
          Technology services
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesPageItems.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.04} className="h-full">
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
