import { Link } from 'react-router-dom'
import { projects } from '../../data/projects'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { ProjectVisual } from './ProjectVisual'
import { SectionHeading } from './SectionHeading'

const homepageProjectSlugs = [
  'sample-operations-dashboard',
  'sample-field-service-app',
  'sample-automation-console',
]

const homepageProjects = homepageProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is (typeof projects)[number] => Boolean(project))

export function FeaturedPortfolioSection() {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Our work"
            title="Turning Ideas Into Real-World Solutions"
            description="Explore digital solutions and software experiences that demonstrate our approach to technology and problem-solving."
          />
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted dark:text-ndi-muted">
            The items below are sample concepts for layout and presentation. They are not presented as completed client
            work.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {homepageProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05} className={index === 0 ? 'lg:col-span-2' : ''}>
              <article
                className={`grid h-full overflow-hidden rounded-[1.5rem] border border-navy/10 bg-white dark:border-ndi-border dark:bg-ndi-card ${
                  index === 0 ? 'lg:grid-cols-[1.15fr_0.85fr]' : ''
                }`}
              >
                <div className={index === 0 ? 'p-4 lg:p-5' : 'p-4'}>
                  <ProjectVisual project={project} />
                </div>
                <div className="flex flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-navy/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy dark:bg-accent/15 dark:text-accent">
                      {project.category}
                    </span>
                    {project.sample ? (
                      <span className="rounded-full border border-amber-300/70 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-100">
                        Sample
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-navy dark:text-ndi-text">{project.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted dark:text-ndi-muted">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-navy/10 px-3 py-1 text-xs text-muted dark:border-ndi-border dark:text-ndi-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.href ? (
                    <Link to={project.href} className="mt-5 text-sm font-semibold text-navy hover:text-accent dark:text-accent">
                      View Project
                    </Link>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Button to="/portfolio">Explore Our Portfolio</Button>
        </Reveal>
      </Container>
    </section>
  )
}
