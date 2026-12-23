import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { company } from '../data/company'
import { absoluteUrl, SITE_NAME } from '../lib/site'

type Breadcrumb = {
  name: string
  path: string
}

type PageMeta = {
  title: string
  description: string
  robots?: string
  breadcrumbs?: Breadcrumb[]
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element?.setAttribute(key, value)
  })
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

function upsertJsonLd(id: string, data: unknown) {
  let element = document.getElementById(id)
  if (!element) {
    element = document.createElement('script')
    element.id = id
    element.setAttribute('type', 'application/ld+json')
    document.head.appendChild(element)
  }
  element.textContent = JSON.stringify(data)
}

export function usePageMeta({ title, description, robots = 'index,follow', breadcrumbs }: PageMeta) {
  const location = useLocation()
  const breadcrumbKey = breadcrumbs?.map((item) => `${item.name}:${item.path}`).join('|') ?? ''

  useEffect(() => {
    const canonical = absoluteUrl(location.pathname === '/' ? '/' : location.pathname)
    const image = absoluteUrl('/images/ndi-logo.png')

    document.title = title
    upsertMeta('meta[name="description"]', { name: 'description', content: description })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE_NAME })
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })
    upsertLink('canonical', canonical)

    upsertJsonLd('ndi-org-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: company.name,
          url: absoluteUrl('/'),
          logo: image,
          description: company.introduction,
        },
        {
          '@type': 'WebSite',
          name: company.name,
          url: absoluteUrl('/'),
        },
      ],
    })

    if (breadcrumbs && breadcrumbs.length > 0) {
      upsertJsonLd('ndi-breadcrumb-schema', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: absoluteUrl(item.path),
        })),
      })
    } else {
      document.getElementById('ndi-breadcrumb-schema')?.remove()
    }
  }, [title, description, robots, breadcrumbKey, breadcrumbs, location.pathname])
}
