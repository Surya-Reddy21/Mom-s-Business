import { config } from './env'

export const BRAND = {
  name: 'Sri Tripura Sarees and Fancy Collection',
  shortName: 'Sri Tripura',
  tagline: 'A Complete Destination for Women\u2019s Fashion.',
} as const

/** Category slugs shown as tiles on the home page, in order. */
export const HOME_CATEGORY_SLUGS = [
  'traditional-sarees',
  'fancy-sarees',
  'cotton-sarees',
  'silk-sarees',
  'dress-materials',
  'kurtis',
  'jewellery',
  'bangles-accessories',
]

export interface NavItem {
  label: string
  to: string
  end?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', end: true },
  { label: 'Shop', to: '/shop' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Collections', to: '/collections' },
  { label: 'Community', to: '/community' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const EXTRA_NAV_ITEMS: NavItem[] = [
  { label: 'Trending', to: '/trending' },
  { label: 'Festival Collections', to: '/festival' },
  { label: 'Fashion Inspiration', to: '/inspiration' },
]

export const LEGAL_NAV_ITEMS: NavItem[] = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms and Conditions', to: '/terms' },
]

export function mapsLink(): string {
  if (config.mapsUrl) return config.mapsUrl
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.storeAddress)}`
}

export function whatsappLink(message?: string): string {
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${config.whatsappNumber}${text}`
}

export function phoneLink(): string {
  return `tel:${config.storePhone.replace(/[^\d+]/g, '')}`
}

export interface SocialLink {
  label: string
  href: string
}

export function socialLinks(): SocialLink[] {
  const links: SocialLink[] = []
  if (config.instagramUrl) links.push({ label: 'Instagram', href: config.instagramUrl })
  if (config.youtubeUrl) links.push({ label: 'YouTube', href: config.youtubeUrl })
  links.push({ label: 'WhatsApp', href: whatsappLink() })
  return links
}
