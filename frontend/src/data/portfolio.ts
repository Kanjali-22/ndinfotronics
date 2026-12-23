import { Bot, Code2, Globe, LayoutTemplate, MonitorSmartphone, ShoppingCart } from 'lucide-react'
import type { FeatureItem } from '../types/content'

export const portfolioCapabilities: FeatureItem[] = [
  {
    title: 'Business Websites',
    description: 'Clear, responsive websites that present services and help visitors take the next step.',
    icon: Globe,
  },
  {
    title: 'E-commerce Platforms',
    description: 'Storefront experiences organized around product discovery, clarity and checkout flow.',
    icon: ShoppingCart,
  },
  {
    title: 'Custom Software',
    description: 'Internal tools and business systems shaped around operational requirements.',
    icon: Code2,
  },
  {
    title: 'Responsive Web Applications',
    description: 'Web applications designed to remain usable across desktop, tablet and mobile screens.',
    icon: MonitorSmartphone,
  },
  {
    title: 'AI-powered Automation',
    description: 'Workflow concepts that reduce repetitive tasks through structured automation.',
    icon: Bot,
  },
  {
    title: 'User Interface Design',
    description: 'Interface layouts focused on hierarchy, consistency and ease of use.',
    icon: LayoutTemplate,
  },
]
