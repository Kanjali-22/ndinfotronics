export type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export type FieldErrors = Record<string, string>

export type ApiFormResponse = {
  success: boolean
  message?: string
  error?: string
  errors?: FieldErrors
}

export type ContactFormValues = {
  full_name: string
  email: string
  phone: string
  subject: string
  message: string
  website: string
}

export type QuoteFormValues = {
  full_name: string
  company_name: string
  email: string
  phone: string
  preferred_contact_method: string
  service: string
  project_type: string
  budget: string
  timeline: string
  description: string
  privacy_consent: boolean
  website: string
}

export const CONTACT_METHOD_OPTIONS = ['Email', 'Phone Call', 'WhatsApp'] as const

export const SERVICE_OPTIONS = [
  'Web Development',
  'Software Development',
  'E-commerce Development',
  'Mobile App Development',
  'WordPress Development',
  'AI & Automation',
  'Digital Marketing',
  'UI/UX Design',
  'Other',
] as const

export const PROJECT_TYPE_OPTIONS = [
  'New Project',
  'Existing Project Improvement',
  'Website / Application Redesign',
  'Ongoing Development',
  'Other',
] as const

export const BUDGET_OPTIONS = [
  'Not Decided Yet',
  'Under ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹3,00,000',
  'Above ₹3,00,000',
] as const

export const TIMELINE_OPTIONS = [
  'As Soon As Possible',
  'Within 1 Month',
  'Within 2–3 Months',
  'Flexible',
] as const
