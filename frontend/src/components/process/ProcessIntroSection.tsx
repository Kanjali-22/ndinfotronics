import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../home/SectionHeading'

export function ProcessIntroSection() {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How we deliver"
            title="From Concept to Creation"
            description="Every successful digital solution begins with understanding the problem, planning the right approach and delivering with attention to quality."
            align="center"
          />
        </Reveal>
      </Container>
    </section>
  )
}
