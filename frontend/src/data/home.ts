import {
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  Factory,
  FlaskConical,
  GraduationCap,
  Headset,
  HeartPulse,
  LifeBuoy,
  Lightbulb,
  MapPinned,
  PenTool,
  Puzzle,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
} from 'lucide-react'
import type { FaqItem, FeatureItem, ProcessStep, TechnologyGroup } from '../types/content'

export const aboutPoints = [
  'Business-focused development.',
  'Modern technology.',
  'Customized solutions.',
  'Scalable digital experiences.',
]

export const whyChooseUs: FeatureItem[] = [
  {
    title: 'Innovative Technology',
    description: 'Using modern tools and approaches to solve business challenges.',
    icon: Lightbulb,
  },
  {
    title: 'Tailored Solutions',
    description: 'Building solutions around individual business requirements.',
    icon: Puzzle,
  },
  {
    title: 'Quality-Driven Development',
    description: 'Prioritizing maintainable code, usability and reliability.',
    icon: ShieldCheck,
  },
  {
    title: 'Reliable Technical Support',
    description: 'Providing support and guidance throughout the project lifecycle.',
    icon: LifeBuoy,
  },
]

export const industries: FeatureItem[] = [
  {
    title: 'Manufacturing',
    description: 'Operational software, portals, and reporting tools for production environments.',
    icon: Factory,
  },
  {
    title: 'Healthcare',
    description: 'Clear digital experiences for information, scheduling, and service workflows.',
    icon: HeartPulse,
  },
  {
    title: 'Education',
    description: 'Websites and platforms that support learning, administration, and communication.',
    icon: GraduationCap,
  },
  {
    title: 'Retail',
    description: 'Digital storefronts and internal tools that support day-to-day retail operations.',
    icon: Store,
  },
  {
    title: 'E-commerce',
    description: 'Online selling experiences with catalog, checkout, and order-management needs in mind.',
    icon: ShoppingBag,
  },
  {
    title: 'Startups',
    description: 'Focused product builds that help early teams launch and iterate with a solid foundation.',
    icon: Rocket,
  },
  {
    title: 'Professional Services',
    description: 'Websites and systems that present expertise and streamline client-facing processes.',
    icon: Briefcase,
  },
  {
    title: 'Enterprises',
    description: 'Structured software solutions designed for complex teams, processes, and integrations.',
    icon: Building2,
  },
]

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Understanding',
    description: 'We clarify goals, users, constraints, and the problem the solution needs to solve.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Strategy & Planning',
    description: 'Scope, priorities, and the delivery approach are organized before design and build begin.',
    icon: MapPinned,
  },
  {
    number: '03',
    title: 'UI/UX Design',
    description: 'Interfaces are planned for usability, consistency, and a clear path through key tasks.',
    icon: PenTool,
  },
  {
    number: '04',
    title: 'Development & Integration',
    description: 'The solution is built and connected with the systems and services it needs to support.',
    icon: Code2,
  },
  {
    number: '05',
    title: 'Testing & Quality Assurance',
    description: 'Functionality, responsiveness, and key flows are reviewed before release.',
    icon: FlaskConical,
  },
  {
    number: '06',
    title: 'Deployment',
    description: 'The approved solution is prepared and released to the intended environment.',
    icon: Rocket,
  },
  {
    number: '07',
    title: 'Maintenance & Support',
    description: 'Post-launch support helps keep the product stable, updated, and ready for improvement.',
    icon: Headset,
  },
]

export const technologyGroups: TechnologyGroup[] = [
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
      { name: 'Java', logo: '/images/tech/java.svg' },
    ],
  },
  {
    category: 'CMS & E-commerce',
    items: [
      { name: 'WordPress', logo: '/images/tech/wordpress.svg' },
      { name: 'Shopify', logo: '/images/tech/shopify.svg' },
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
  {
    category: 'Cloud & AI',
    items: [
      { name: 'AWS', logo: '/images/tech/amazonwebservices.svg' },
      { name: 'Docker', logo: '/images/tech/docker.svg' },
      { name: 'GitHub', logo: '/images/tech/github.svg' },
      { name: 'AI APIs', logo: '/images/tech/ai-apis.svg' },
    ],
  },
]

export const faqs: FaqItem[] = [
  {
    id: 'services',
    question: 'What services does Neuro Dynamic Infotronics provide?',
    answer:
      'We provide website development, custom software development, e-commerce development, mobile app development, WordPress development, AI and automation, digital marketing, and UI/UX design.',
  },
  {
    id: 'start',
    question: 'How can I start a project?',
    answer:
      'Share your goals through the Get a Quote page or the Contact Us page. We will review the request and follow up to discuss scope, priorities, and next steps.',
  },
  {
    id: 'custom-software',
    question: 'Do you develop custom software?',
    answer:
      'Yes. Custom software is one of our core services. Solutions are planned around your business operations, users, and required integrations.',
  },
  {
    id: 'maintenance',
    question: 'Do you provide website maintenance?',
    answer:
      'Yes. Maintenance and support can be discussed as part of a project so the website or software can remain updated, stable, and aligned with changing needs.',
  },
  {
    id: 'business-size',
    question: 'Do you work with startups and established businesses?',
    answer:
      'Yes. We work with startups and established organizations, adapting the approach to the stage, complexity, and goals of each engagement.',
  },
  {
    id: 'quotation',
    question: 'How can I request a quotation?',
    answer:
      'Use the Get a Quote page to outline your project. You can also reach the team through Contact Us once those channels are configured.',
  },
]

export const aboutHighlights = [
  {
    title: 'Company introduction',
    description:
      'Neuro Dynamic Infotronics is a full-service software development and digital solutions agency focused on practical technology outcomes.',
    icon: Building2,
  },
  {
    title: 'Software development expertise',
    description:
      'We design and build websites, custom software, commerce platforms, and mobile experiences with a structured delivery approach.',
    icon: Code2,
  },
  {
    title: 'Business-focused solutions',
    description:
      'Technology decisions are guided by operational needs, usability, and the results the solution is expected to support.',
    icon: CheckCircle2,
  },
  {
    title: 'Innovation-oriented approach',
    description:
      'We look for modern methods, including automation, where they can simplify work and create more capable digital products.',
    icon: Lightbulb,
  },
]
