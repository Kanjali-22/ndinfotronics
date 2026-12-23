import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { HeroParticles } from './HeroParticles'
import { HeroVisual } from './HeroVisual'

export function HeroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-white dark:bg-ndi-bg">
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.12),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(53,73,109,0.08),transparent_30%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.12),transparent_32%),radial-gradient(circle_at_85%_10%,rgba(56,189,248,0.07),transparent_28%)]" />
      <HeroParticles />
      <motion.div
        className="pointer-events-none absolute -right-16 top-10 z-0 h-56 w-56 rounded-full border border-accent/20"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      />
      <Container className="relative z-10 grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-ink sm:text-sm"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            Innovation • Technology • Digital Transformation
          </motion.p>
          <motion.h1
            className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-navy dark:text-ndi-text sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Transforming Ideas Into <span className="text-accent-ink">Intelligent Digital Solutions</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-2xl text-base leading-8 text-muted dark:text-ndi-muted sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            We empower businesses with innovative software, modern web technologies and intelligent digital solutions
            designed to simplify operations, improve efficiency and accelerate business growth.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
          >
            <Button to="/get-a-quote">Let&apos;s Discuss Your Project</Button>
            <Button to="/services" variant="secondary">
              Explore Our Services
            </Button>
          </motion.div>
          <motion.p
            className="mt-6 text-sm font-medium text-navy/80 dark:text-ndi-muted"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.34 }}
          >
            Technology-driven solutions. Business-focused results.
          </motion.p>
        </div>
        <HeroVisual />
      </Container>
    </section>
  )
}
