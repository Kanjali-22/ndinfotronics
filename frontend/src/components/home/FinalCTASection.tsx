import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'

export function FinalCTASection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-navy-dark py-16 text-white dark:bg-ndi-bg sm:py-20">
      <motion.div
        className="pointer-events-none absolute -left-10 top-0 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, 24, 0], y: [0, 12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute -right-8 bottom-0 h-64 w-64 rounded-full bg-navy/50 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, -18, 0], y: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Ready to Build Something Innovative?</h2>
          <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
            Let&apos;s turn your ideas into meaningful digital experiences with the right technology and a clear
            development strategy.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/get-a-quote" className="!bg-accent !text-navy-dark hover:!bg-sky-300">
              Start Your Project
            </Button>
            <Button
              to="/contact"
              variant="secondary"
              className="!border-white/20 !bg-transparent !text-white hover:!border-accent hover:!text-accent"
            >
              Contact Our Team
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
