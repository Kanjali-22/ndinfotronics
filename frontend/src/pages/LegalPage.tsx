import type { ReactNode } from 'react'
import { PageContainer } from '../components/ui/PageContainer'
import { usePageMeta } from '../hooks/usePageMeta'

type LegalPageProps = {
  eyebrow: string
  title: string
  description: string
  path: string
  children: ReactNode
}

export function LegalPage({ eyebrow, title, description, path, children }: LegalPageProps) {
  usePageMeta({
    title: `${title} | Neuro Dynamic Infotronics`,
    description,
    robots: 'noindex,follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: title, path },
    ],
  })

  return (
    <PageContainer className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-ink">{eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold text-navy dark:text-white">{title}</h1>
      <p className="mt-4 rounded-xl border border-amber-300/60 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-100">
        Placeholder legal content for review. Company-specific details must be confirmed before publication.
      </p>
      <div className="prose-legal mt-8 space-y-6 text-base leading-8 text-muted dark:text-slate-300">{children}</div>
    </PageContainer>
  )
}
