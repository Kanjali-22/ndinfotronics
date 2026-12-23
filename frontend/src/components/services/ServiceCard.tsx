import { Link } from 'react-router-dom'
import type { ServiceItem } from '../../types/content'

type ServiceCardProps = {
  service: ServiceItem
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-surface p-5 transition duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-md dark:border-ndi-border dark:bg-ndi-card">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy/10 text-navy transition group-hover:bg-accent/15 group-hover:text-accent dark:bg-accent/15 dark:text-accent">
        <Icon size={20} aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-lg font-semibold text-navy dark:text-ndi-text">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-7 text-muted dark:text-ndi-muted">{service.shortDescription}</p>
      <Link
        to={service.path}
        aria-label={`Explore ${service.title}`}
        className="mt-5 inline-flex text-sm font-semibold text-navy transition hover:text-accent dark:text-accent"
      >
        Explore Service
      </Link>
    </article>
  )
}
