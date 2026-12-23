import { Link } from 'react-router-dom'
import type { ProjectItem } from '../../types/content'
import { ProjectVisual } from '../home/ProjectVisual'

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-navy/10 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 dark:border-ndi-border dark:bg-ndi-card">
      <div className="p-4">
        <ProjectVisual project={project} />
      </div>
      <div className="flex flex-1 flex-col p-5 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-navy/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy dark:bg-accent/15 dark:text-accent">
            {project.filterCategory}
          </span>
          <span className="rounded-full border border-amber-300/70 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-100">
            {project.kind}
          </span>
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
          <Link
            to={project.href}
            className="mt-5 text-sm font-semibold text-navy hover:text-accent dark:text-accent"
          >
            View Details
          </Link>
        ) : null}
      </div>
    </article>
  )
}
