import { motion, useReducedMotion } from 'framer-motion'
import { Container } from '../ui/Container'
import { HeroParticles } from '../home/HeroParticles'

export function ProcessHeroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-white dark:bg-ndi-bg">
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_38%),radial-gradient(circle_at_80%_20%,rgba(53,73,109,0.08),transparent_32%)] dark:bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.14),transparent_36%),radial-gradient(circle_at_85%_10%,rgba(56,189,248,0.07),transparent_28%)]" />
      <HeroParticles />
      <Container className="relative z-10 flex flex-col items-center justify-center py-14 text-center sm:py-16 lg:py-20">
        <motion.h1
          className="max-w-4xl text-4xl font-semibold tracking-tight text-navy dark:text-ndi-text sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Our Process
        </motion.h1>
        <motion.p
          className="mt-5 max-w-2xl text-base leading-8 text-muted dark:text-ndi-muted sm:text-lg"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          A structured approach to transforming ideas into reliable digital solutions.
        </motion.p>
      </Container>
    </section>
  )
}
