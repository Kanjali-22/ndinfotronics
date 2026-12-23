import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../home/SectionHeading'

export function ServicesIntroSection() {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What we offer"
            title="Explore Our Technology Services"
            description="Discover a range of digital and technology services designed to support business growth, improve user experiences and simplify operations."
            align="center"
          />
        </Reveal>
      </Container>
    </section>
  )
}
