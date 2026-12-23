import { ServicesApproachSection } from '../components/services/ServicesApproachSection'
import { ServicesCTASection } from '../components/services/ServicesCTASection'
import { ServicesGridSection } from '../components/services/ServicesGridSection'
import { ServicesHeroSection } from '../components/services/ServicesHeroSection'
import { ServicesIntroSection } from '../components/services/ServicesIntroSection'
import { ServicesWhyChooseSection } from '../components/services/ServicesWhyChooseSection'
import { usePageMeta } from '../hooks/usePageMeta'

export function ServicesPage() {
  usePageMeta({
    title: 'Services | Neuro Dynamic Infotronics',
    description:
      'Explore technology services from Neuro Dynamic Infotronics, including web development, custom software, e-commerce, mobile apps, WordPress, AI and automation, digital marketing and UI/UX design.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
  })

  return (
    <>
      <ServicesHeroSection />
      <ServicesIntroSection />
      <ServicesGridSection />
      <ServicesWhyChooseSection />
      <ServicesApproachSection />
      <ServicesCTASection />
    </>
  )
}
