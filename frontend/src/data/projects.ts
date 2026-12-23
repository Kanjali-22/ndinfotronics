import type { PortfolioCategory, ProjectItem } from '../types/content'

export const portfolioFilters: Array<'All' | PortfolioCategory> = [
  'All',
  'Web Development',
  'E-commerce',
  'Software Development',
  'UI/UX Design',
  'AI & Automation',
]

export const projects: ProjectItem[] = [
  {
    slug: 'sample-business-website',
    title: 'Business Website Concept',
    category: 'Web Development',
    filterCategory: 'Web Development',
    description:
      'A concept website layout exploring clear service presentation, readable content structure, and a straightforward enquiry path.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    href: null,
    sample: true,
    kind: 'Concept Project',
    visual: 'website',
  },
  {
    slug: 'sample-commerce-storefront',
    title: 'Commerce Storefront Concept',
    category: 'E-commerce',
    filterCategory: 'E-commerce',
    description:
      'A sample storefront layout focused on catalog browsing, product clarity, and a straightforward checkout journey.',
    technologies: ['Next.js', 'Shopify', 'Tailwind CSS'],
    href: null,
    sample: true,
    kind: 'Demo Project',
    visual: 'commerce',
  },
  {
    slug: 'sample-operations-dashboard',
    title: 'Operations Dashboard Concept',
    category: 'Custom Software',
    filterCategory: 'Software Development',
    description:
      'A sample interface exploring how operational data, workflows, and status views can be organized for internal teams.',
    technologies: ['React', 'Ruby on Rails', 'PostgreSQL'],
    href: null,
    sample: true,
    kind: 'Concept Project',
    visual: 'dashboard',
  },
  {
    slug: 'sample-field-service-app',
    title: 'Field Service App Concept',
    category: 'Mobile Applications',
    filterCategory: 'Software Development',
    description:
      'A sample mobile experience showing task lists, job status, and on-site updates for distributed teams.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    href: null,
    sample: true,
    kind: 'Demo Project',
    visual: 'mobile',
  },
  {
    slug: 'sample-interface-system',
    title: 'Interface Design Concept',
    category: 'UI/UX Design',
    filterCategory: 'UI/UX Design',
    description:
      'A concept interface study focused on layout hierarchy, reusable components, and a consistent visual language.',
    technologies: ['Figma', 'UI Design', 'Prototyping'],
    href: null,
    sample: true,
    kind: 'Concept Project',
    visual: 'uiux',
  },
  {
    slug: 'sample-automation-console',
    title: 'Automation Console Concept',
    category: 'AI & Automation',
    filterCategory: 'AI & Automation',
    description:
      'A sample console illustrating how repetitive business tasks can be routed through monitored automated workflows.',
    technologies: ['Python', 'AI APIs', 'Docker'],
    href: null,
    sample: true,
    kind: 'Demo Project',
    visual: 'automation',
  },
]
