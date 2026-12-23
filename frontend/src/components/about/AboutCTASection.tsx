import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'

export function AboutCTASection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <motion.div
        className="pointer-events-none absolute -left-10 top-0 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, 24, 0], y: [0, 12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute -right-8 bottom-0 h-64 w-64 rounded-full bg-navy/20 blur-3xl dark:bg-navy/50"
        animate={reduceMotion ? undefined : { x: [0, -18, 0], y: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Container className="relative">
        <Reveal className="overflow-hidden rounded-[1.75rem] border border-navy/10 bg-surface px-6 py-12 text-center dark:border-ndi-border dark:bg-ndi-elevated sm:px-10">
          <h2 className="text-3xl font-semibold tracking-tight text-navy dark:text-ndi-text sm:text-4xl">
            Let&apos;s Build Something Meaningful Together
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-muted dark:text-ndi-muted sm:text-lg">
            Have an idea or business challenge? Let&apos;s discuss how technology can help turn your vision into a
            practical digital solution.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/get-a-quote">Get a Quote</Button>
            <Button to="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
