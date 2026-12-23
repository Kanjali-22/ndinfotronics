import type { CompanyConfig } from '../types/content'

export const company: CompanyConfig = {
  name: 'Neuro Dynamic Infotronics',
  introduction:
    'Neuro Dynamic Infotronics is a software development and digital solutions agency. We help businesses plan, design, and build websites, custom software, and intelligent digital products.',
  email: 'hello@example.com',
  phone: '+91 00000 00000',
  address: '123 Example Street, Sample City',
  whatsapp: '+91 00000 00000',
  social: [
    { label: 'LinkedIn', href: null },
    { label: 'Facebook', href: null },
    { label: 'Instagram', href: null },
    { label: 'X (Twitter)', href: null },
  ],
}

export const CONTACT_PLACEHOLDER = 'To be configured'

export function isConfiguredSocialUrl(href: string | null): href is string {
  if (!href) {
    return false
  }

  try {
    const url = new URL(href)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}
