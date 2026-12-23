import {
  Code2,
  Gauge,
  Globe,
  MonitorSmartphone,
  PenTool,
  RefreshCw,
  Rocket,
  Search,
  Smartphone,
  Wrench,
  FlaskConical,
  MapPinned,
} from 'lucide-react'
import type { ServiceDetailContent } from '../../types/content'

export const webDevelopmentDetail: ServiceDetailContent = {
  slug: 'web-development',
  meta: {
    title: 'Web Development | Neuro Dynamic Infotronics',
    description:
      'Web development services from Neuro Dynamic Infotronics for responsive, usable and performance-focused websites built around business requirements.',
  },
  hero: {
    eyebrow: 'Web Development',
    heading: 'Web Development Solutions Built Around Your Business',
    subtitle:
      'Create responsive, engaging and performance-focused websites that help your business establish a strong digital presence.',
  },
  intro: {
    heading: 'Building Digital Experiences That Matter',
    description:
      'Your website is an important part of your digital presence. We focus on developing websites that combine thoughtful design, usability and reliable functionality to support your business objectives.',
    visual: 'website',
  },
  features: {
    heading: 'Our Web Development Services',
    items: [
      {
        title: 'Business Website Development',
        description: 'Websites that present your services, information and contact paths in a clear, professional structure.',
        icon: Globe,
      },
      {
        title: 'Custom Website Development',
        description: 'Sites planned around specific business requirements, content needs and functional workflows.',
        icon: Code2,
      },
      {
        title: 'Responsive Web Development',
        description: 'Layouts that adapt across desktop, tablet and mobile screens for a consistent browsing experience.',
        icon: Smartphone,
      },
      {
        title: 'Website Redesign',
        description: 'Updates to existing websites that improve structure, usability and visual consistency.',
        icon: RefreshCw,
      },
      {
        title: 'Website Maintenance',
        description: 'Ongoing updates and support that can be discussed as part of the project after launch.',
        icon: Wrench,
      },
      {
        title: 'Website Performance Optimization',
        description: 'Attention to page structure, assets and front-end implementation to support efficient loading.',
        icon: Gauge,
      },
    ],
  },
  technologies: {
    heading: 'Technologies Behind Our Web Solutions',
    groups: [
      {
        category: 'Frontend',
        items: [
          { name: 'HTML', logo: '/images/tech/html5.svg' },
          { name: 'CSS', logo: '/images/tech/css.svg' },
          { name: 'JavaScript', logo: '/images/tech/javascript.svg' },
          { name: 'React', logo: '/images/tech/react.svg' },
          { name: 'Next.js', logo: '/images/tech/nextdotjs.svg' },
        ],
      },
      {
        category: 'Backend',
        items: [
          { name: 'Ruby on Rails', logo: '/images/tech/rubyonrails.svg' },
          { name: 'Node.js', logo: '/images/tech/nodedotjs.svg' },
          { name: 'PHP', logo: '/images/tech/php.svg' },
          { name: 'Python', logo: '/images/tech/python.svg' },
        ],
      },
      {
        category: 'Database',
        items: [
          { name: 'MySQL', logo: '/images/tech/mysql.svg' },
          { name: 'PostgreSQL', logo: '/images/tech/postgresql.svg' },
          { name: 'MongoDB', logo: '/images/tech/mongodb.svg' },
        ],
      },
    ],
  },
  approach: {
    heading: 'How We Build Your Website',
    steps: [
      {
        number: '01',
        title: 'Requirement Understanding',
        description: 'Clarify business goals, audience needs and the purpose of the website.',
        icon: Search,
      },
      {
        number: '02',
        title: 'Planning & Strategy',
        description: 'Define scope, structure, technical direction and a practical delivery plan.',
        icon: MapPinned,
      },
      {
        number: '03',
        title: 'UI/UX Design',
        description: 'Shape page layouts and interactions around usability and visual consistency.',
        icon: PenTool,
      },
      {
        number: '04',
        title: 'Development',
        description: 'Build the website with the agreed features, content structure and responsive behaviour.',
        icon: MonitorSmartphone,
      },
      {
        number: '05',
        title: 'Testing & Quality Assurance',
        description: 'Review functionality, responsiveness, compatibility and overall reliability.',
        icon: FlaskConical,
      },
      {
        number: '06',
        title: 'Deployment & Support',
        description: 'Prepare the website for launch and provide support as agreed for the project.',
        icon: Rocket,
      },
    ],
  },
  cta: {
    heading: "Let's Build Your Website",
    description: 'Have a website idea or business requirement? Let\'s discuss the right solution for your needs.',
  },
}
