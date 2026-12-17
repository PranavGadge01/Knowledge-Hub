import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { site } from './config'
import { pageUrl, seoPage, structuredData } from '../seo/metadata'

export function usePageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    const page = seoPage(pathname)
    const meta = (attribute: 'name' | 'property', key: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.append(element)
      }
      element.content = value
    }
    document.title = page.title
    meta('name', 'description', page.description)
    meta('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow')
    for (const [key, value] of Object.entries({
      'og:title': page.title, 'og:description': page.description, 'og:type': page.type, 'og:url': pageUrl(page.path), 'og:site_name': site.name,
    })) meta('property', key, value)
    meta('name', 'twitter:card', 'summary')
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (page.noindex) canonical?.remove()
    else {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.append(canonical)
      }
      canonical.href = pageUrl(page.path)
    }
    let script = document.getElementById('page-structured-data')
    const data = structuredData(page)
    if (!data) script?.remove()
    else {
      if (!script) {
        script = document.createElement('script')
        script.id = 'page-structured-data'
        script.setAttribute('type', 'application/ld+json')
        document.head.append(script)
      }
      script.textContent = JSON.stringify(data)
    }
  }, [pathname])
}
