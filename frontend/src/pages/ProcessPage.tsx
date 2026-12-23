import { ProcessCollaborationSection } from '../components/process/ProcessCollaborationSection'
import { ProcessCTASection } from '../components/process/ProcessCTASection'
import { ProcessHeroSection } from '../components/process/ProcessHeroSection'
import { ProcessIntroSection } from '../components/process/ProcessIntroSection'
import { ProcessPrinciplesSection } from '../components/process/ProcessPrinciplesSection'
import { ProcessTimelineSection } from '../components/process/ProcessTimelineSection'
import { usePageMeta } from '../hooks/usePageMeta'

export function ProcessPage() {
  usePageMeta({
    title: 'Our Process | Neuro Dynamic Infotronics',
    description:
      'Learn how Neuro Dynamic Infotronics approaches discovery, planning, design, development, testing, deployment and ongoing support.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Process', path: '/process' },
    ],
  })

  return (
    <>
      <ProcessHeroSection />
      <ProcessIntroSection />
      <ProcessTimelineSection />
      <ProcessPrinciplesSection />
      <ProcessCollaborationSection />
      <ProcessCTASection />
    </>
  )
}
