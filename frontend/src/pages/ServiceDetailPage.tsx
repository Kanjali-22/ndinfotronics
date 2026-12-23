import { ServiceDetailApproach } from '../components/services/detail/ServiceDetailApproach'
import { ServiceDetailCta } from '../components/services/detail/ServiceDetailCta'
import { ServiceDetailFaq } from '../components/services/detail/ServiceDetailFaq'
import { ServiceDetailFeatures } from '../components/services/detail/ServiceDetailFeatures'
import { ServiceDetailHero } from '../components/services/detail/ServiceDetailHero'
import { ServiceDetailIntro } from '../components/services/detail/ServiceDetailIntro'
import { ServiceDetailTechnologies } from '../components/services/detail/ServiceDetailTechnologies'
import { ServiceDetailWhyChoose } from '../components/services/detail/ServiceDetailWhyChoose'
import type { ServiceDetailContent } from '../types/content'
import { usePageMeta } from '../hooks/usePageMeta'

type ServiceDetailPageProps = {
  content: ServiceDetailContent
}

export function ServiceDetailPage({ content }: ServiceDetailPageProps) {
  usePageMeta({
    ...content.meta,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: content.hero.eyebrow, path: `/services/${content.slug}` },
    ],
  })

  return (
    <>
      <ServiceDetailHero
        eyebrow={content.hero.eyebrow}
        heading={content.hero.heading}
        subtitle={content.hero.subtitle}
      />
      <ServiceDetailIntro
        heading={content.intro.heading}
        description={content.intro.description}
        visual={content.intro.visual}
      />
      <ServiceDetailFeatures heading={content.features.heading} items={content.features.items} />
      <ServiceDetailTechnologies heading={content.technologies.heading} groups={content.technologies.groups} />
      <ServiceDetailApproach heading={content.approach.heading} steps={content.approach.steps} />
      {content.whyChoose ? (
        <ServiceDetailWhyChoose heading={content.whyChoose.heading} items={content.whyChoose.items} />
      ) : null}
      {content.faqs ? <ServiceDetailFaq heading={content.faqs.heading} items={content.faqs.items} /> : null}
      <ServiceDetailCta heading={content.cta.heading} description={content.cta.description} />
    </>
  )
}
