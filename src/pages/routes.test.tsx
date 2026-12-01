import { screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from '@/test/utils'

const ROUTES: Array<[string, RegExp | string]> = [
  ['/', /discover your style/i],
  ['/shop', 'Our Collection'],
  ['/category/silk-sarees', 'Silk Sarees'],
  ['/product/p-010', 'Rich Pallu Silk Saree'],
  ['/new-arrivals', 'Exclusive Preview'],
  ['/collections', 'Fashion for Every Occasion'],
  ['/collections/weddings', 'Weddings'],
  ['/trending', 'Trending Collections'],
  ['/festival', 'Festival Collections'],
  ['/inspiration', 'Style Ideas and Guides'],
  ['/inspiration/colour-combinations-that-always-work', 'Colour Combinations That Always Work'],
  ['/community', /your choice shapes our next collection/i],
  ['/about', /sri tripura sarees and fancy collection/i],
  ['/contact', /visit us or get in touch/i],
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms and Conditions'],
  ['/nothing-here', 'We could not find that page'],
  ['/product/p-032', 'We could not find that product'],
]

describe('every page has working links and controls', () => {
  it.each(ROUTES)('%s', async (path, heading) => {
    const { container } = renderApp(path)
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
    // Let page data settle so cards and tiles are rendered too.
    await waitFor(() => expect(screen.queryByRole('status', { name: /loading/i })).not.toBeInTheDocument())
    await new Promise((resolve) => setTimeout(resolve, 20))

    const links = [...container.querySelectorAll('a')]
    expect(links.length).toBeGreaterThan(5)
    for (const link of links) {
      const href = link.getAttribute('href') ?? ''
      const label = link.textContent?.trim() || link.getAttribute('aria-label')
      expect(label, `link ${href} needs a name`).toBeTruthy()
      if (link.textContent?.includes('Skip to main content')) continue
      expect(href, `empty or placeholder href on "${label}"`).not.toMatch(/^(#|javascript:)?$/)
    }
    for (const button of container.querySelectorAll('button')) {
      const label = button.textContent?.trim() || button.getAttribute('aria-label')
      expect(label, 'button needs an accessible name').toBeTruthy()
    }
    for (const image of container.querySelectorAll('img')) {
      expect(image.hasAttribute('alt'), 'image needs an alt attribute').toBe(true)
    }
    expect(document.querySelectorAll('h1')).toHaveLength(1)
  })
})
