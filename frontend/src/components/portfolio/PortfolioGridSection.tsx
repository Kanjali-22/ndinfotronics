import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { projects } from '../../data/projects'
import type { PortfolioCategory } from '../../types/content'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { PortfolioFilters } from './PortfolioFilters'
import { ProjectCard } from './ProjectCard'

export function PortfolioGridSection() {
  const reduceMotion = useReducedMotion()
  const [activeFilter, setActiveFilter] = useState<'All' | PortfolioCategory>('All')

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projects
    }
    return projects.filter((project) => project.filterCategory === activeFilter)
  }, [activeFilter])

  return (
    <section className="bg-white pb-16 dark:bg-ndi-bg sm:pb-20">
      <Container>
        <Reveal>
          <PortfolioFilters activeFilter={activeFilter} onChange={setActiveFilter} />
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted dark:text-ndi-muted">
            The items below are concept and demo projects created for presentation. They are not presented as completed
            client work.
          </p>
        </Reveal>

        <motion.div layout={!reduceMotion} className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.div
                key={project.slug}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  )
}
