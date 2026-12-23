import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { HeroParticles } from '../home/HeroParticles'

export function QuoteHeroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-white dark:bg-ndi-bg">
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_38%),radial-gradient(circle_at_80%_20%,rgba(53,73,109,0.08),transparent_32%)] dark:bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.14),transparent_36%),radial-gradient(circle_at_85%_10%,rgba(56,189,248,0.07),transparent_28%)]" />
      <HeroParticles />
      <Container className="relative z-10 grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div>
          <motion.p
            className="text-sm font-semibold uppercase tracking-[0.22em] text-accent-ink"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            Start Your Project
          </motion.p>
          <motion.h1
            className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-navy dark:text-ndi-text sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
          >
            Let&apos;s Bring Your Project to Life
          </motion.h1>
          <motion.p
            className="mt-5 max-w-2xl text-base leading-8 text-muted dark:text-ndi-muted sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            Tell us about your project, business goals and requirements. We&apos;ll use this information to understand
            your needs and explore a suitable solution.
          </motion.p>
          <motion.div
            className="mt-8"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
          >
            <Button
              type="button"
              onClick={() => document.getElementById('project-inquiry')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Share Project Details
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-md"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          aria-hidden="true"
        >
          <div className="rounded-[1.75rem] border border-navy/10 bg-surface p-5 shadow-sm dark:border-ndi-border dark:bg-ndi-card">
            <div className="flex items-center justify-between">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              <span className="h-2 w-16 rounded-full bg-navy/15 dark:bg-white/15" />
            </div>
            <div className="mt-5 space-y-3">
              <div className="h-3 w-3/4 rounded-full bg-navy/15 dark:bg-white/15" />
              <div className="h-3 w-full rounded-full bg-navy/10 dark:bg-white/10" />
              <div className="h-3 w-5/6 rounded-full bg-navy/10 dark:bg-white/10" />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-navy/10 bg-white p-4 dark:border-ndi-border dark:bg-ndi-elevated">
                <div className="h-8 w-8 rounded-lg bg-accent/20" />
                <div className="mt-3 h-2.5 w-16 rounded-full bg-navy/15 dark:bg-white/15" />
              </div>
              <div className="rounded-2xl border border-navy/10 bg-white p-4 dark:border-ndi-border dark:bg-ndi-elevated">
                <div className="h-8 w-8 rounded-lg bg-navy/15 dark:bg-white/15" />
                <div className="mt-3 h-2.5 w-20 rounded-full bg-navy/15 dark:bg-white/15" />
              </div>
            </div>
            <div className="mt-5 h-24 rounded-2xl bg-[linear-gradient(135deg,rgba(56,189,248,0.18),rgba(53,73,109,0.12))] dark:bg-[linear-gradient(135deg,rgba(54,189,245,0.2),rgba(26,41,64,0.9))]" />
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
