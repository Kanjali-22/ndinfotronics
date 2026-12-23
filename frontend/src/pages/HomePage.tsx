import { AboutSection } from '../components/home/AboutSection'
import { FAQSection } from '../components/home/FAQSection'
import { FeaturedPortfolioSection } from '../components/home/FeaturedPortfolioSection'
import { FinalCTASection } from '../components/home/FinalCTASection'
import { HeroSection } from '../components/home/HeroSection'
import { IndustriesSection } from '../components/home/IndustriesSection'
import { ProcessSection } from '../components/home/ProcessSection'
import { ServicesSection } from '../components/home/ServicesSection'
import { TechnologiesSection } from '../components/home/TechnologiesSection'
import { TestimonialsSection } from '../components/home/TestimonialsSection'
import { usePageMeta } from '../hooks/usePageMeta'

export function HomePage() {
  usePageMeta({
    title: 'Neuro Dynamic Infotronics | Software Development & Digital Solutions',
    description:
      'Neuro Dynamic Infotronics delivers website development, custom software, e-commerce, mobile applications, AI automation and digital solutions for businesses.',
  })

  return (
    <>
      <HeroSection />
      <AboutSection />
      <TechnologiesSection />
      <ServicesSection />
      <FeaturedPortfolioSection />
      <IndustriesSection />
      <ProcessSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTASection />
    </>
  )
}
