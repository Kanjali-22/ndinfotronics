import type { ContactFormValues, FieldErrors, QuoteFormValues } from '../types/forms'
import {
  BUDGET_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  PROJECT_TYPE_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from '../types/forms'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^\+?[\d\s().-]{7,20}$/

export function isValidEmail(value: string) {
  return EMAIL_PATTERN.test(value.trim())
}

export function isValidPhone(value: string) {
  const trimmed = value.trim()
  const digits = trimmed.replace(/\D/g, '')
  return PHONE_PATTERN.test(trimmed) && digits.length >= 7 && digits.length <= 15
}

export function validateContactForm(values: ContactFormValues): FieldErrors {
  const errors: FieldErrors = {}

  if (!values.full_name.trim()) {
    errors.full_name = 'Full name is required.'
  }
  if (!values.email.trim()) {
    errors.email = 'Email address is required.'
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (values.phone.trim() && !isValidPhone(values.phone)) {
    errors.phone = 'Enter a valid phone number.'
  }
  if (!values.subject.trim()) {
    errors.subject = 'Subject is required.'
  }
  if (!values.message.trim()) {
    errors.message = 'Message is required.'
  }

  return errors
}

export function validateQuoteForm(values: QuoteFormValues): FieldErrors {
  const errors: FieldErrors = {}

  if (!values.full_name.trim()) {
    errors.full_name = 'Full name is required.'
  }
  if (!values.email.trim()) {
    errors.email = 'Email address is required.'
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required.'
  } else if (!isValidPhone(values.phone)) {
    errors.phone = 'Enter a valid phone number.'
  }
  if (!values.preferred_contact_method) {
    errors.preferred_contact_method = 'Preferred contact method is required.'
  } else if (!CONTACT_METHOD_OPTIONS.includes(values.preferred_contact_method as (typeof CONTACT_METHOD_OPTIONS)[number])) {
    errors.preferred_contact_method = 'Select a valid contact method.'
  }
  if (!values.service) {
    errors.service = 'Service required is required.'
  } else if (!SERVICE_OPTIONS.includes(values.service as (typeof SERVICE_OPTIONS)[number])) {
    errors.service = 'Select a valid service.'
  }
  if (!values.project_type) {
    errors.project_type = 'Project type is required.'
  } else if (!PROJECT_TYPE_OPTIONS.includes(values.project_type as (typeof PROJECT_TYPE_OPTIONS)[number])) {
    errors.project_type = 'Select a valid project type.'
  }
  if (values.budget && !BUDGET_OPTIONS.includes(values.budget as (typeof BUDGET_OPTIONS)[number])) {
    errors.budget = 'Select a valid budget.'
  }
  if (values.timeline && !TIMELINE_OPTIONS.includes(values.timeline as (typeof TIMELINE_OPTIONS)[number])) {
    errors.timeline = 'Select a valid timeline.'
  }
  if (!values.description.trim()) {
    errors.description = 'Project description is required.'
  }
  if (!values.privacy_consent) {
    errors.privacy_consent = 'Privacy consent is required.'
  }

  return errors
}
