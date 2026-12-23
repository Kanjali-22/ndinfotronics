import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../home/SectionHeading'

export function PortfolioIntroSection() {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Portfolio" title="Explore Our Work" align="center" />
        </Reveal>
      </Container>
    </section>
  )
}
