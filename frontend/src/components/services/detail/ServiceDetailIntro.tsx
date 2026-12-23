import type { ServiceDetailVisual as ServiceDetailVisualName } from '../../../types/content'
import { Container } from '../../ui/Container'
import { Reveal } from '../../ui/Reveal'
import { SectionHeading } from '../../home/SectionHeading'
import { ServiceDetailVisual } from './ServiceDetailVisual'

type ServiceDetailIntroProps = {
  heading: string
  description: string
  visual: ServiceDetailVisualName
}

export function ServiceDetailIntro({ heading, description, visual }: ServiceDetailIntroProps) {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading title={heading} description={description} />
        </Reveal>
        <Reveal delay={0.1}>
          <ServiceDetailVisual visual={visual} />
        </Reveal>
      </Container>
    </section>
  )
}
