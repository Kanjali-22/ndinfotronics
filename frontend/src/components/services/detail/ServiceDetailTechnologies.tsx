import type { TechnologyGroup } from '../../../types/content'
import { Container } from '../../ui/Container'
import { Reveal } from '../../ui/Reveal'
import { SectionHeading } from '../../home/SectionHeading'

type ServiceDetailTechnologiesProps = {
  heading: string
  groups: TechnologyGroup[]
}

export function ServiceDetailTechnologies({ heading, groups }: ServiceDetailTechnologiesProps) {
  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading title={heading} align="center" />
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-7 text-muted dark:text-ndi-muted">
            These names identify tools and platforms used in delivery. They do not indicate certifications or official
            partnerships.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {groups.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.04} className="h-full">
              <article className="h-full rounded-2xl border border-navy/10 bg-surface p-5 dark:border-ndi-border dark:bg-ndi-card">
                <h3 className="text-base font-semibold text-navy dark:text-ndi-text">{group.category}</h3>
                <ul className="mt-4 grid gap-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-3 rounded-xl border border-navy/10 bg-white px-3 py-2.5 dark:border-ndi-border dark:bg-ndi-elevated"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface dark:bg-white">
                        <img
                          src={item.logo}
                          alt=""
                          className="h-6 w-6 object-contain"
                          width={24}
                          height={24}
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="text-sm font-medium text-navy dark:text-ndi-text">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
