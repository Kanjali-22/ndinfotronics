export const SITE_NAME = 'Neuro Dynamic Infotronics'

export function getSiteUrl() {
  const configured = import.meta.env.VITE_SITE_URL?.trim()
  if (configured) {
    return configured.replace(/\/$/, '')
  }

  if (typeof window !== 'undefined') {
    return window.location.origin
  }

  return ''
}

export function absoluteUrl(path: string) {
  const base = getSiteUrl()
  if (!path.startsWith('/')) {
    return `${base}/${path}`
  }
  return `${base}${path}`
}
