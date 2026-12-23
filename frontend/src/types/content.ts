import type { LucideIcon } from 'lucide-react'

export type NavItem = {
  label: string
  path: string
}

export type ServiceItem = {
  slug: string
  title: string
  shortDescription: string
  path: string
  icon: LucideIcon
}

export type SocialLink = {
  label: string
  href: string | null
}

export type CompanyConfig = {
  name: string
  introduction: string
  email: string | null
  phone: string | null
  address: string | null
  whatsapp: string | null
  social: SocialLink[]
}

export type PortfolioCategory =
  | 'Web Development'
  | 'E-commerce'
  | 'Software Development'
  | 'UI/UX Design'
  | 'AI & Automation'

export type ProjectItem = {
  slug: string
  title: string
  category: string
  filterCategory: PortfolioCategory
  description: string
  technologies: string[]
  href: string | null
  sample: boolean
  kind: 'Concept Project' | 'Demo Project'
  visual: 'dashboard' | 'commerce' | 'mobile' | 'automation' | 'website' | 'uiux'
}

export type TestimonialItem = {
  id: string
  quote: string
  name: string
  designation: string
  company: string
  placeholder: boolean
}

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export type FeatureItem = {
  title: string
  description: string
  icon: LucideIcon
}

export type ProcessStep = {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

export type TechnologyGroup = {
  category: string
  items: { name: string; logo: string }[]
}

export type ServiceDetailVisual =
  | 'website'
  | 'software'
  | 'commerce'
  | 'mobile'
  | 'wordpress'
  | 'automation'
  | 'marketing'
  | 'uiux'

export type ServiceDetailContent = {
  slug: string
  meta: {
    title: string
    description: string
  }
  hero: {
    eyebrow: string
    heading: string
    subtitle: string
  }
  intro: {
    heading: string
    description: string
    visual: ServiceDetailVisual
  }
  features: {
    heading: string
    items: FeatureItem[]
  }
  technologies: {
    heading: string
    groups: TechnologyGroup[]
  }
  approach: {
    heading: string
    steps: ProcessStep[]
  }
  whyChoose?: {
    heading: string
    items: FeatureItem[]
  }
  faqs?: {
    heading: string
    items: FaqItem[]
  }
  cta: {
    heading: string
    description: string
  }
}
