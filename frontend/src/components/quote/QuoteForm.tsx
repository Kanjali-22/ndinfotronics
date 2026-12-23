import { useState, type FormEvent } from 'react'
import { validateQuoteForm } from '../../lib/formValidation'
import { submitQuoteForm } from '../../services/api'
import type { FieldErrors, FormStatus, QuoteFormValues } from '../../types/forms'
import {
  BUDGET_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  PROJECT_TYPE_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from '../../types/forms'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../home/SectionHeading'
import { FormErrorMessage } from '../forms/FormErrorMessage'
import { FormField } from '../forms/FormField'
import { FormSuccessMessage } from '../forms/FormSuccessMessage'
import { HoneypotField } from '../forms/HoneypotField'

const initialValues: QuoteFormValues = {
  full_name: '',
  company_name: '',
  email: '',
  phone: '',
  preferred_contact_method: '',
  service: '',
  project_type: '',
  budget: '',
  timeline: '',
  description: '',
  privacy_consent: false,
  website: '',
}

export function QuoteForm() {
  const [values, setValues] = useState<QuoteFormValues>(initialValues)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [formMessage, setFormMessage] = useState('')

  function updateField<K extends keyof QuoteFormValues>(key: K, value: QuoteFormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return

    const nextErrors = validateQuoteForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setFormMessage('Please correct the highlighted fields and try again.')
      return
    }

    setStatus('submitting')
    setFormMessage('')

    const response = await submitQuoteForm(values)
    if (response.success) {
      setStatus('success')
      setFormMessage(
        response.message || 'Thank you for sharing your project details. Your inquiry has been submitted successfully.',
      )
      setValues(initialValues)
      setErrors({})
      return
    }

    setStatus('error')
    setErrors(response.errors ?? {})
    setFormMessage(response.error || 'We could not submit your inquiry. Please try again.')
  }

  return (
    <section id="project-inquiry" className="scroll-mt-24 bg-surface py-16 dark:bg-ndi-bg sm:py-20">
      <Container className="max-w-4xl">
        <Reveal>
          <SectionHeading
            align="center"
            title="Tell Us About Your Project"
            description="Provide a few details so we can better understand your requirements."
          />
        </Reveal>
        <Reveal className="mt-10" delay={0.06}>
          <Card className="relative dark:border-ndi-border dark:bg-ndi-card">
            {status === 'success' ? <FormSuccessMessage message={formMessage} /> : null}
            {status === 'error' && formMessage ? (
              <div className="mb-6">
                <FormErrorMessage message={formMessage} />
              </div>
            ) : null}

            {status !== 'success' ? (
              <form className="relative space-y-10" onSubmit={handleSubmit} noValidate>
                <HoneypotField value={values.website} onChange={(value) => updateField('website', value)} />

                <fieldset className="space-y-5">
                  <legend className="text-lg font-semibold text-navy dark:text-ndi-text">Contact Information</legend>
                  <div className="grid gap-5 md:grid-cols-2">
                    <FormField
                      id="quote-full-name"
                      label="Full Name"
                      name="full_name"
                      autoComplete="name"
                      required
                      value={values.full_name}
                      error={errors.full_name}
                      onChange={(event) => updateField('full_name', event.target.value)}
                    />
                    <FormField
                      id="quote-company-name"
                      label="Business / Company Name"
                      name="company_name"
                      autoComplete="organization"
                      value={values.company_name}
                      error={errors.company_name}
                      onChange={(event) => updateField('company_name', event.target.value)}
                    />
                    <FormField
                      id="quote-email"
                      label="Email Address"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      error={errors.email}
                      onChange={(event) => updateField('email', event.target.value)}
                    />
                    <FormField
                      id="quote-phone"
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      error={errors.phone}
                      onChange={(event) => updateField('phone', event.target.value)}
                    />
                  </div>
                  <FormField
                    as="select"
                    id="quote-contact-method"
                    label="Preferred Contact Method"
                    name="preferred_contact_method"
                    required
                    value={values.preferred_contact_method}
                    error={errors.preferred_contact_method}
                    onChange={(event) => updateField('preferred_contact_method', event.target.value)}
                  >
                    <option value="">Select a contact method</option>
                    {CONTACT_METHOD_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </FormField>
                </fieldset>

                <fieldset className="space-y-5">
                  <legend className="text-lg font-semibold text-navy dark:text-ndi-text">Project Information</legend>
                  <div className="grid gap-5 md:grid-cols-2">
                    <FormField
                      as="select"
                      id="quote-service"
                      label="Service Required"
                      name="service"
                      required
                      value={values.service}
                      error={errors.service}
                      onChange={(event) => updateField('service', event.target.value)}
                    >
                      <option value="">Select a service</option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </FormField>
                    <FormField
                      as="select"
                      id="quote-project-type"
                      label="Project Type"
                      name="project_type"
                      required
                      value={values.project_type}
                      error={errors.project_type}
                      onChange={(event) => updateField('project_type', event.target.value)}
                    >
                      <option value="">Select a project type</option>
                      {PROJECT_TYPE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </FormField>
                    <FormField
                      as="select"
                      id="quote-budget"
                      label="Project Budget"
                      name="budget"
                      value={values.budget}
                      error={errors.budget}
                      onChange={(event) => updateField('budget', event.target.value)}
                    >
                      <option value="">Select a budget range</option>
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </FormField>
                    <FormField
                      as="select"
                      id="quote-timeline"
                      label="Expected Project Timeline"
                      name="timeline"
                      value={values.timeline}
                      error={errors.timeline}
                      onChange={(event) => updateField('timeline', event.target.value)}
                    >
                      <option value="">Select a timeline</option>
                      {TIMELINE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </FormField>
                  </div>
                  <FormField
                    as="textarea"
                    id="quote-description"
                    label="Project Description"
                    name="description"
                    required
                    placeholder="Describe your project, required features, business goals and any important details..."
                    value={values.description}
                    error={errors.description}
                    onChange={(event) => updateField('description', event.target.value)}
                  />
                </fieldset>

                <fieldset className="space-y-5">
                  <legend className="text-lg font-semibold text-navy dark:text-ndi-text">Additional Information</legend>
                  <div>
                    <label htmlFor="quote-privacy-consent" className="flex items-start gap-3 text-sm leading-7 text-navy dark:text-ndi-text">
                      <input
                        id="quote-privacy-consent"
                        name="privacy_consent"
                        type="checkbox"
                        className="mt-1 h-4 w-4 rounded border-navy/30 text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        checked={values.privacy_consent}
                        aria-invalid={Boolean(errors.privacy_consent)}
                        aria-describedby={errors.privacy_consent ? 'quote-privacy-consent-error' : undefined}
                        aria-required="true"
                        onChange={(event) => updateField('privacy_consent', event.target.checked)}
                      />
                      <span>
                        I agree to share the information provided above so that NDI can contact me regarding my project
                        inquiry.
                      </span>
                    </label>
                    {errors.privacy_consent ? (
                      <p id="quote-privacy-consent-error" className="mt-2 text-sm text-red-600 dark:text-red-400" role="alert">
                        {errors.privacy_consent}
                      </p>
                    ) : null}
                  </div>
                </fieldset>

                <Button type="submit" disabled={status === 'submitting'} className="w-full sm:w-auto">
                  {status === 'submitting' ? 'Submitting…' : 'Submit Project Inquiry'}
                </Button>
              </form>
            ) : null}
          </Card>
        </Reveal>
      </Container>
    </section>
  )
}
