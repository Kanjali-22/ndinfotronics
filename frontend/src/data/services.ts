import {
  Bot,
  Code2,
  Globe,
  LayoutTemplate,
  Megaphone,
  Palette,
  ShoppingCart,
  Smartphone,
} from 'lucide-react'
import type { ServiceItem } from '../types/content'

export const services: ServiceItem[] = [
  {
    slug: 'web-development',
    title: 'Website Development',
    shortDescription: 'Modern, responsive websites built for performance and growth.',
    path: '/services/web-development',
    icon: Globe,
  },
  {
    slug: 'software-development',
    title: 'Custom Software Development',
    shortDescription: 'Tailored software designed around your business operations.',
    path: '/services/software-development',
    icon: Code2,
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    shortDescription: 'Online stores with secure checkout and catalog management.',
    path: '/services/ecommerce-development',
    icon: ShoppingCart,
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    shortDescription: 'Mobile experiences for Android, iOS, and cross-platform use.',
    path: '/services/mobile-app-development',
    icon: Smartphone,
  },
  {
    slug: 'wordpress-development',
    title: 'WordPress Development',
    shortDescription: 'Flexible WordPress websites that are easy to manage.',
    path: '/services/wordpress-development',
    icon: LayoutTemplate,
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    shortDescription: 'Intelligent workflows that reduce manual work and delays.',
    path: '/services/ai-automation',
    icon: Bot,
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortDescription: 'Search, content, and campaign support for digital visibility.',
    path: '/services/digital-marketing',
    icon: Megaphone,
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDescription: 'Clear interfaces designed for usability and conversion.',
    path: '/services/ui-ux-design',
    icon: Palette,
  },
]
