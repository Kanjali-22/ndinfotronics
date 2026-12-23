import {
  Code2,
  FlaskConical,
  Headset,
  Layers3,
  MapPinned,
  MessageSquare,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react'
import type { FeatureItem, ProcessStep } from '../types/content'

export const processPageSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Understanding',
    description: 'Understand business requirements, project goals, target users and challenges.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Strategy & Planning',
    description: 'Define project scope, technical approach, features and development roadmap.',
    icon: MapPinned,
  },
  {
    number: '03',
    title: 'UI/UX Design',
    description: 'Create intuitive interfaces and user experiences with attention to usability and visual consistency.',
    icon: PenTool,
  },
  {
    number: '04',
    title: 'Development & Integration',
    description: 'Build the solution using appropriate technologies and integrate required functionality.',
    icon: Code2,
  },
  {
    number: '05',
    title: 'Testing & Quality Assurance',
    description: 'Test functionality, responsiveness, compatibility and overall reliability.',
    icon: FlaskConical,
  },
  {
    number: '06',
    title: 'Deployment',
    description: 'Prepare and deploy the completed solution to the appropriate production environment.',
    icon: Rocket,
  },
  {
    number: '07',
    title: 'Maintenance & Support',
    description:
      'Provide ongoing technical assistance, improvements and maintenance as agreed for the project.',
    icon: Headset,
  },
]

export const processPrinciples: FeatureItem[] = [
  {
    title: 'Clear Communication',
    description: 'Requirements, decisions and progress stay easy to follow throughout the project.',
    icon: MessageSquare,
  },
  {
    title: 'User-Focused Thinking',
    description: 'Interfaces and workflows are shaped around the people who will use the solution.',
    icon: Users,
  },
  {
    title: 'Quality & Reliability',
    description: 'Functionality, usability and stability are reviewed before the solution is delivered.',
    icon: ShieldCheck,
  },
  {
    title: 'Scalable Solutions',
    description: 'Solutions are structured so they can be maintained and extended as needs evolve.',
    icon: Layers3,
  },
]

export const collaborationPoints = [
  {
    title: 'Requirement discussions',
    description: 'We start by clarifying goals, users, constraints and the problem the solution needs to address.',
  },
  {
    title: 'Design and development feedback',
    description: 'Feedback is used to refine interfaces, features and implementation decisions as work progresses.',
  },
  {
    title: 'Progress updates',
    description: 'Project progress is shared so stakeholders can review direction and raise questions early.',
  },
  {
    title: 'Testing and final delivery',
    description: 'The solution is reviewed, refined and prepared for delivery once agreed requirements are met.',
  },
]
