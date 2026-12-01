import { useEffect } from 'react'
import { BRAND } from '@/config/site'

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

const DEFAULT_DESCRIPTION = `${BRAND.name}: ${BRAND.tagline} Explore sarees, dress materials, kurtis, jewellery and more.`

/** Keeps the document title and description in step with the current page. */
export function usePageMeta(title?: string, description: string = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${BRAND.shortName}` : `${BRAND.name} | Women\u2019s Fashion Destination`
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
  }, [title, description])
}
