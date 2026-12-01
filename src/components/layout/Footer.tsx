import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/common/ui'
import { config } from '@/config/env'
import { BRAND, EXTRA_NAV_ITEMS, LEGAL_NAV_ITEMS, mapsLink, phoneLink, socialLinks, whatsappLink } from '@/config/site'
import { useCategories } from '@/hooks/categoriesContext'
import { LogoMark } from './LogoMark'

const linkClass = 'text-sm text-white/80 underline-offset-4 hover:text-white hover:underline'

export function Footer() {
  const { categories } = useCategories()
  return (
    <footer className="mt-auto bg-maroon-900 text-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="size-10" />
            <p className="font-display text-xl">{BRAND.shortName}</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            {BRAND.name}. {BRAND.tagline} A local store for sarees, dress materials, kurtis, jewellery and everyday fashion.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2" aria-label="Social media">
            {socialLinks().map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Product categories">
          <h2 className="font-display text-lg text-gold-300">Shop by category</h2>
          <ul className="mt-4 space-y-2">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link to={`/category/${category.slug}`} className={linkClass}>
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/shop" className={linkClass}>
                View all products
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Explore">
          <h2 className="font-display text-lg text-gold-300">Explore</h2>
          <ul className="mt-4 space-y-2">
            {[{ label: 'New Arrivals', to: '/new-arrivals' }, { label: 'Collections', to: '/collections' }, ...EXTRA_NAV_ITEMS, { label: 'Community', to: '/community' }, { label: 'About us', to: '/about' }, { label: 'Contact', to: '/contact' }].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg text-gold-300">Visit us</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-300" aria-hidden="true" />
              <span>
                {config.storeAddress}{' '}
                <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">
                  Get directions
                </a>
              </span>
            </li>
            <li className="flex gap-2">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold-300" aria-hidden="true" />
              <span>{config.storeHours}</span>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold-300" aria-hidden="true" />
              <a href={phoneLink()} className="underline underline-offset-4 hover:text-white">
                {config.storePhone}
              </a>
            </li>
            <li className="flex gap-2">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-gold-300" aria-hidden="true" />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-3 py-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  )
}
