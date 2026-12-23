import { Link } from 'react-router-dom'
import { PageContainer } from '../components/ui/PageContainer'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta({
    title: 'Page not found | Neuro Dynamic Infotronics',
    description: 'The requested Neuro Dynamic Infotronics page is not available.',
    robots: 'noindex,follow',
  })

  return (
    <PageContainer>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-ink">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-navy dark:text-white">Page not found</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted dark:text-slate-300">
        The page you requested is not available. Return home to continue exploring Neuro Dynamic Infotronics.
      </p>
      <Link to="/" className="mt-8 inline-flex text-sm font-semibold text-navy underline dark:text-accent">
        Back to home
      </Link>
    </PageContainer>
  )
}
