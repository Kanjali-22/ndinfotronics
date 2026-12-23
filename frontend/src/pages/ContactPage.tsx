import { ContactCtaSection } from '../components/contact/ContactCtaSection'
import { ContactForm } from '../components/contact/ContactForm'
import { ContactHeroSection } from '../components/contact/ContactHeroSection'
import { ContactInformationSection } from '../components/contact/ContactInformationSection'
import { usePageMeta } from '../hooks/usePageMeta'

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us | Neuro Dynamic Infotronics',
    description:
      'Contact Neuro Dynamic Infotronics to discuss a question, business idea or technology requirement with our team.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
  })

  return (
    <>
      <ContactHeroSection />
      <ContactInformationSection />
      <ContactForm />
      <ContactCtaSection />
    </>
  )
}
