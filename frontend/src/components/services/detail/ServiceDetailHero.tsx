import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '../../ui/Button'
import { Container } from '../../ui/Container'
import { HeroParticles } from '../../home/HeroParticles'

type ServiceDetailHeroProps = {
  eyebrow: string
  heading: string
  subtitle: string
}

export function ServiceDetailHero({ eyebrow, heading, subtitle }: ServiceDetailHeroProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-white dark:bg-ndi-bg">
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_38%),radial-gradient(circle_at_80%_20%,rgba(53,73,109,0.08),transparent_32%)] dark:bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.14),transparent_36%),radial-gradient(circle_at_85%_10%,rgba(56,189,248,0.07),transparent_28%)]" />
      <HeroParticles />
      <Container className="relative z-10 flex flex-col items-center justify-center py-14 text-center sm:py-16 lg:py-20">
        <motion.p
          className="text-sm font-semibold uppercase tracking-[0.22em] text-accent-ink"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-navy dark:text-ndi-text sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
        >
          {heading}
        </motion.h1>
        <motion.p
          className="mt-5 max-w-3xl text-base leading-8 text-muted dark:text-ndi-muted sm:text-lg"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
        >
          {subtitle}
        </motion.p>
        <motion.div
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
        >
          <Button to="/get-a-quote">Get a Quote</Button>
          <Button to="/services" variant="secondary">
            Explore Our Services
          </Button>
        </motion.div>
      </Container>
    </section>
  )
}
