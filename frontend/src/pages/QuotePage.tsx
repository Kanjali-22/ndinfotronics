import { QuoteForm } from '../components/quote/QuoteForm'
import { QuoteHeroSection } from '../components/quote/QuoteHeroSection'
import { usePageMeta } from '../hooks/usePageMeta'

export function QuotePage() {
  usePageMeta({
    title: 'Get a Quote | Neuro Dynamic Infotronics',
    description:
      'Share your project goals and requirements with Neuro Dynamic Infotronics so we can understand your needs and explore a suitable solution.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Get a Quote', path: '/get-a-quote' },
    ],
  })

  return (
    <>
      <QuoteHeroSection />
      <QuoteForm />
    </>
  )
}
