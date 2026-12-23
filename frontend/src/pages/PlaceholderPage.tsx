import { Link } from 'react-router-dom'
import { PageContainer } from '../components/ui/PageContainer'
import { usePageMeta } from '../hooks/usePageMeta'

export function PlaceholderPage({ title, description }: { title: string; description: string }) {
  usePageMeta({
    title: `${title} | Neuro Dynamic Infotronics`,
    description,
    robots: 'noindex,follow',
  })

  return (
    <PageContainer>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-ink">Coming next</p>
      <h1 className="mt-3 text-4xl font-semibold text-navy dark:text-white">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted dark:text-slate-300">{description}</p>
      <Link to="/" className="mt-8 inline-flex text-sm font-semibold text-navy underline dark:text-accent">
        Back to home
      </Link>
    </PageContainer>
  )
}
