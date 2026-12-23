import {
  Bot,
  Briefcase,
  Code2,
  Cpu,
  FlaskConical,
  Globe,
  LayoutTemplate,
  MapPinned,
  Megaphone,
  Palette,
  PenTool,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Users,
} from 'lucide-react'
import type { FeatureItem, ProcessStep, ServiceItem } from '../types/content'

export const servicesPageItems: ServiceItem[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    shortDescription:
      'Build responsive, high-performance websites that create engaging digital experiences and support your business goals.',
    path: '/services/web-development',
    icon: Globe,
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    shortDescription:
      'Develop custom software solutions designed to streamline business processes and address specific operational requirements.',
    path: '/services/software-development',
    icon: Code2,
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    shortDescription:
      'Create scalable e-commerce platforms with intuitive shopping experiences and essential online store functionality.',
    path: '/services/ecommerce-development',
    icon: ShoppingCart,
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    shortDescription:
      'Build user-friendly mobile applications that help businesses connect with customers through modern mobile experiences.',
    path: '/services/mobile-app-development',
    icon: Smartphone,
  },
  {
    slug: 'wordpress-development',
    title: 'WordPress Development',
    shortDescription:
      'Create flexible WordPress websites with customized designs, functional features and easy content management.',
    path: '/services/wordpress-development',
    icon: LayoutTemplate,
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    shortDescription:
      'Explore intelligent automation solutions that help simplify repetitive tasks and improve business workflows.',
    path: '/services/ai-automation',
    icon: Bot,
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortDescription:
      'Strengthen your online presence through strategic digital marketing, search visibility and audience engagement.',
    path: '/services/digital-marketing',
    icon: Megaphone,
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDescription:
      'Design intuitive and visually engaging digital interfaces focused on usability, accessibility and user experience.',
    path: '/services/ui-ux-design',
    icon: Palette,
  },
]

export const servicesWhyChoose: FeatureItem[] = [
  {
    title: 'Business-Focused Solutions',
    description: 'Solutions designed around practical business requirements.',
    icon: Briefcase,
  },
  {
    title: 'Modern Technologies',
    description: 'Use appropriate modern technologies for digital development.',
    icon: Cpu,
  },
  {
    title: 'User-Centric Approach',
    description: 'Focus on usability and meaningful user experiences.',
    icon: Users,
  },
  {
    title: 'Quality-Driven Development',
    description: 'Emphasis on testing, reliability and maintainable solutions.',
    icon: ShieldCheck,
  },
]

export const servicesApproachSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand Your Requirements',
    description: 'Clarify business goals, users and the problem the solution needs to address.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Plan the Right Solution',
    description: 'Define scope, technical direction and a practical path for delivery.',
    icon: MapPinned,
  },
  {
    number: '03',
    title: 'Design & Develop',
    description: 'Shape the experience and build the solution around agreed requirements.',
    icon: PenTool,
  },
  {
    number: '04',
    title: 'Test & Deliver',
    description: 'Review quality, reliability and readiness before the solution is delivered.',
    icon: FlaskConical,
  },
]
