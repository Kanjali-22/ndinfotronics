import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { company } from '../../data/company'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../home/SectionHeading'

type ContactCard = {
  label: string
  value: string
  href: string | null
  icon: typeof Mail
}

function digitsOnly(value: string) {
  return value.replace(/\D/g, '')
}

export function ContactInformationSection() {
  const cards: ContactCard[] = []

  if (company.email) {
    cards.push({
      label: 'Email',
      value: company.email,
      href: `mailto:${company.email}`,
      icon: Mail,
    })
  }

  if (company.phone) {
    cards.push({
      label: 'Phone',
      value: company.phone,
      href: `tel:${company.phone}`,
      icon: Phone,
    })
  }

  if (company.whatsapp) {
    const whatsappDigits = digitsOnly(company.whatsapp)
    cards.push({
      label: 'WhatsApp',
      value: company.whatsapp,
      href: whatsappDigits ? `https://wa.me/${whatsappDigits}` : null,
      icon: MessageCircle,
    })
  }

  if (company.address) {
    cards.push({
      label: 'Office Address',
      value: company.address,
      href: null,
      icon: MapPin,
    })
  }

  return (
    <section className="bg-surface py-16 dark:bg-ndi-bg sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading align="center" title="How Can We Help You?" />
        </Reveal>

        {cards.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card, index) => {
              const Icon = card.icon
              const content = (
                <>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-muted dark:text-ndi-muted">
                    {card.label}
                  </h3>
                  <p className="mt-2 text-base font-medium leading-7 text-navy dark:text-ndi-text">{card.value}</p>
                </>
              )

              return (
                <Reveal key={card.label} delay={index * 0.05}>
                  <Card className="h-full dark:border-ndi-border dark:bg-ndi-card">
                    {card.href ? (
                      <a
                        href={card.href}
                        className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        {...(card.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </Card>
                </Reveal>
              )
            })}
          </div>
        ) : (
          <Reveal className="mx-auto mt-10 max-w-2xl">
            <Card className="text-center dark:border-ndi-border dark:bg-ndi-card">
              <p className="text-base leading-8 text-muted dark:text-ndi-muted">
                Official email, phone, WhatsApp and office details will appear here once they are configured. Until then,
                please use the form below to send a message.
              </p>
            </Card>
          </Reveal>
        )}
      </Container>
    </section>
  )
}
