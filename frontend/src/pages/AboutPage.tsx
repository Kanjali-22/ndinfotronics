import { AboutCTASection } from '../components/about/AboutCTASection'
import { AboutHeroSection } from '../components/about/AboutHeroSection'
import { MissionVisionValuesSection } from '../components/about/MissionVisionValuesSection'
import { WhoWeAreSection } from '../components/about/WhoWeAreSection'
import { WhyChooseUsSection } from '../components/home/WhyChooseUsSection'
import { usePageMeta } from '../hooks/usePageMeta'

export function AboutPage() {
  usePageMeta({
    title: 'About Us | Neuro Dynamic Infotronics',
    description:
      'Discover Neuro Dynamic Infotronics, a software development and digital solutions agency focused on building practical, scalable and innovative technology solutions.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
  })

  return (
    <>
      <AboutHeroSection />
      <WhoWeAreSection />
      <MissionVisionValuesSection />
      <WhyChooseUsSection />
      <AboutCTASection />
    </>
  )
}
