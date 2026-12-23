import { PortfolioCapabilitiesSection } from '../components/portfolio/PortfolioCapabilitiesSection'
import { PortfolioCTASection } from '../components/portfolio/PortfolioCTASection'
import { PortfolioGridSection } from '../components/portfolio/PortfolioGridSection'
import { PortfolioHeroSection } from '../components/portfolio/PortfolioHeroSection'
import { PortfolioIntroSection } from '../components/portfolio/PortfolioIntroSection'
import { usePageMeta } from '../hooks/usePageMeta'

export function PortfolioPage() {
  usePageMeta({
    title: 'Portfolio | Neuro Dynamic Infotronics',
    description:
      'Explore concept and demo projects from Neuro Dynamic Infotronics covering websites, e-commerce, software, UI/UX design and automation.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Portfolio', path: '/portfolio' },
    ],
  })

  return (
    <>
      <PortfolioHeroSection />
      <PortfolioIntroSection />
      <PortfolioGridSection />
      <PortfolioCapabilitiesSection />
      <PortfolioCTASection />
    </>
  )
}
