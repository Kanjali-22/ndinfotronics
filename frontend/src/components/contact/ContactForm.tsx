import { useState, type FormEvent } from 'react'
import { validateContactForm } from '../../lib/formValidation'
import { submitContactForm } from '../../services/api'
import type { ContactFormValues, FieldErrors, FormStatus } from '../../types/forms'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../home/SectionHeading'
import { FormErrorMessage } from '../forms/FormErrorMessage'
import { FormField } from '../forms/FormField'
import { FormSuccessMessage } from '../forms/FormSuccessMessage'
import { HoneypotField } from '../forms/HoneypotField'

const initialValues: ContactFormValues = {
  full_name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  website: '',
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [formMessage, setFormMessage] = useState('')

  function updateField<K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) {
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

    const nextErrors = validateContactForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setFormMessage('Please correct the highlighted fields and try again.')
      return
    }

    setStatus('submitting')
    setFormMessage('')

    const response = await submitContactForm(values)
    if (response.success) {
      setStatus('success')
      setFormMessage(response.message || 'Your message has been sent successfully.')
      setValues(initialValues)
      setErrors({})
      return
    }

    setStatus('error')
    setErrors(response.errors ?? {})
    setFormMessage(response.error || 'We could not send your message. Please try again.')
  }

  return (
    <section className="bg-white py-16 dark:bg-ndi-bg sm:py-20">
      <Container className="max-w-3xl">
        <Reveal>
          <SectionHeading
            align="center"
            title="Send Us a Message"
            description="Share your query with us. We'll review your message and get back to you."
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
              <form className="relative space-y-5" onSubmit={handleSubmit} noValidate>
                <HoneypotField value={values.website} onChange={(value) => updateField('website', value)} />
                <FormField
                  id="contact-full-name"
                  label="Full Name"
                  name="full_name"
                  autoComplete="name"
                  required
                  value={values.full_name}
                  error={errors.full_name}
                  onChange={(event) => updateField('full_name', event.target.value)}
                />
                <FormField
                  id="contact-email"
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
                  id="contact-phone"
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone}
                  error={errors.phone}
                  onChange={(event) => updateField('phone', event.target.value)}
                />
                <FormField
                  id="contact-subject"
                  label="Subject"
                  name="subject"
                  required
                  value={values.subject}
                  error={errors.subject}
                  onChange={(event) => updateField('subject', event.target.value)}
                />
                <FormField
                  as="textarea"
                  id="contact-message"
                  label="Message"
                  name="message"
                  required
                  value={values.message}
                  error={errors.message}
                  onChange={(event) => updateField('message', event.target.value)}
                />
                <Button type="submit" disabled={status === 'submitting'} className="w-full sm:w-auto">
                  {status === 'submitting' ? 'Sending…' : 'Send Message'}
                </Button>
              </form>
            ) : null}
          </Card>
        </Reveal>
      </Container>
    </section>
  )
}
