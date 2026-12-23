import { motion, useReducedMotion } from 'framer-motion'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company, CONTACT_PLACEHOLDER, isConfiguredSocialUrl } from '../../data/company'
import { companyNav, legalNav } from '../../data/navigation'
import { services } from '../../data/services'
import { Container } from '../ui/Container'
import { Logo } from './Logo'
import { FacebookIcon, InstagramIcon, LinkedInIcon, XIcon } from './SocialIcons'

const socialIcons = {
  LinkedIn: LinkedInIcon,
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  'X (Twitter)': XIcon,
}

const socialHoverClass = {
  LinkedIn: 'hover:border-[#0A66C2] hover:text-[#0A66C2]',
  Facebook: 'hover:border-[#1877F2] hover:text-[#1877F2]',
  Instagram: 'hover:border-[#E4405F] hover:text-[#E4405F]',
  'X (Twitter)': 'hover:border-white hover:text-white',
}

const COPYRIGHT_YEAR = new Date().getFullYear()

function ContactValue({
  label,
  value,
  href,
}: {
  label: string
  value: string | null
  href: string | null
}) {
  return (
    <li className="flex gap-3 text-sm text-slate-300">
      <span className="mt-0.5 text-accent" aria-hidden="true">
        {label === 'Email' ? <Mail size={16} /> : null}
        {label === 'Phone' ? <Phone size={16} /> : null}
        {label === 'Address' ? <MapPin size={16} /> : null}
        {label === 'WhatsApp' ? <MessageCircle size={16} /> : null}
      </span>
      <span>
        <span className="block text-xs uppercase tracking-[0.16em] text-slate-400">{label}</span>
        {value && href ? (
          <a href={href} className="mt-1 inline-block text-white transition hover:text-accent">
            {value}
          </a>
        ) : value ? (
          <span className="mt-1 inline-block text-white">{value}</span>
        ) : (
          <span className="mt-1 inline-block text-slate-400">{CONTACT_PLACEHOLDER}</span>
        )}
      </span>
    </li>
  )
}

export function Footer() {
  const reduceMotion = useReducedMotion()
  const whatsappHref = company.whatsapp ? `https://wa.me/${company.whatsapp.replace(/\D/g, '')}` : null
  const configuredSocial = company.social.filter((item) => isConfiguredSocialUrl(item.href))

  return (
    <motion.footer
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="mt-auto bg-navy-dark text-slate-200 dark:bg-ndi-bg dark:text-ndi-muted"
    >
      <Container className="grid gap-10 py-14 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <Logo className="h-16 w-16 object-contain" tone="onDark" />
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">{company.introduction}</p>
          {configuredSocial.length > 0 ? (
            <div className="mt-5 flex items-center gap-3">
              {configuredSocial.map((item) => {
                const Icon = socialIcons[item.label as keyof typeof socialIcons]
                const hoverClass = socialHoverClass[item.label as keyof typeof socialHoverClass]
                if (!Icon || !isConfiguredSocialUrl(item.href)) return null
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition duration-200 hover:-translate-y-0.5 ${hoverClass ?? 'hover:border-accent hover:text-accent'}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          ) : null}
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Company</h2>
          <ul className="mt-4 space-y-2">
            {companyNav.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="text-sm text-slate-300 transition hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Services</h2>
          <ul className="mt-4 space-y-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link to={service.path} className="text-sm text-slate-300 transition hover:text-accent">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Contact</h2>
          <ul className="mt-4 space-y-4">
            <ContactValue label="Email" value={company.email} href={company.email ? `mailto:${company.email}` : null} />
            <ContactValue label="Phone" value={company.phone} href={company.phone ? `tel:${company.phone}` : null} />
            <ContactValue label="Address" value={company.address} href={null} />
            <ContactValue label="WhatsApp" value={company.whatsapp} href={whatsappHref} />
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-5 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {COPYRIGHT_YEAR} {company.name}. All rights reserved.</p>
          <div className="flex gap-4">
            {legalNav.map((item) => (
              <Link key={item.path} to={item.path} className="transition hover:text-accent">
                {item.label}
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </motion.footer>
  )
}
