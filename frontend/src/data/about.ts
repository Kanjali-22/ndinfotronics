import {
  Code2,
  FlaskConical,
  Lightbulb,
  MapPinned,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import type { FeatureItem, ProcessStep } from '../types/content'

export const whoWeArePoints = [
  'Business-focused technology solutions.',
  'Practical problem-solving.',
  'Modern development practices.',
  'Scalable digital experiences.',
]

export const companyValues: FeatureItem[] = [
  {
    title: 'Innovation',
    description: 'Exploring modern methods that help businesses solve problems with greater clarity and capability.',
    icon: Lightbulb,
  },
  {
    title: 'Integrity',
    description: 'Working with honesty, clear communication and respect for the commitments made to each project.',
    icon: ShieldCheck,
  },
  {
    title: 'Quality',
    description: 'Prioritizing usability, reliability and maintainable delivery in every solution we build.',
    icon: Sparkles,
  },
  {
    title: 'Collaboration',
    description: 'Working closely with stakeholders so technology decisions stay aligned with real business needs.',
    icon: Users,
  },
]

export const aboutApproachSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand Requirements',
    description: 'Understand business objectives, challenges and expectations.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Strategic Planning',
    description: 'Identify suitable technologies and define a practical development direction.',
    icon: MapPinned,
  },
  {
    number: '03',
    title: 'User-Focused Design',
    description: 'Create intuitive interfaces and meaningful user experiences.',
    icon: PenTool,
  },
  {
    number: '04',
    title: 'Development & Integration',
    description: 'Build functional, scalable and maintainable solutions.',
    icon: Code2,
  },
  {
    number: '05',
    title: 'Testing & Refinement',
    description: 'Validate functionality, usability and performance.',
    icon: FlaskConical,
  },
  {
    number: '06',
    title: 'Deployment & Support',
    description: 'Prepare solutions for launch and provide ongoing technical guidance.',
    icon: Rocket,
  },
]
