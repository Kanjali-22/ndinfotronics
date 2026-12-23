import axios from 'axios'
import type { ApiFormResponse, ContactFormValues, QuoteFormValues } from '../types/forms'

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api/v1').replace(/\/$/, '')

const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

function readErrorPayload(error: unknown): ApiFormResponse {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as ApiFormResponse | undefined
    if (data && typeof data === 'object') {
      return {
        success: false,
        error: data.error || 'We could not process your submission. Please try again.',
        errors: data.errors,
      }
    }

    if (error.code === 'ECONNABORTED') {
      return { success: false, error: 'The request timed out. Please try again.' }
    }
  }

  return { success: false, error: 'We could not process your submission. Please try again.' }
}

export async function submitContactForm(values: ContactFormValues): Promise<ApiFormResponse> {
  try {
    const { data } = await api.post<ApiFormResponse>('/contact', {
      full_name: values.full_name,
      email: values.email,
      phone: values.phone,
      subject: values.subject,
      message: values.message,
      website: values.website,
    })
    return data
  } catch (error) {
    return readErrorPayload(error)
  }
}

export async function submitQuoteForm(values: QuoteFormValues): Promise<ApiFormResponse> {
  try {
    const { data } = await api.post<ApiFormResponse>('/quote', {
      full_name: values.full_name,
      company_name: values.company_name,
      email: values.email,
      phone: values.phone,
      preferred_contact_method: values.preferred_contact_method,
      service: values.service,
      project_type: values.project_type,
      budget: values.budget,
      timeline: values.timeline,
      description: values.description,
      privacy_consent: values.privacy_consent,
      website: values.website,
    })
    return data
  } catch (error) {
    return readErrorPayload(error)
  }
}
