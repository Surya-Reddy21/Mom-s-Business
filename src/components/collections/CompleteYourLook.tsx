import { Link } from 'react-router-dom'
import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import type { Product } from '@/types'
import { formatPriceRange } from '@/utils/format'

/** Administrator-selected complementary products (relatedProductIds) shown as outfits. */
export function CompleteYourLook({ products }: { products: Product[] }) {
  const byId = new Map(products.map((product) => [product.id, product]))
  const looks = products
    .filter((product) => product.isFeatured && product.relatedProductIds.length >= 2)
    .slice(0, 3)
    .map((anchor) => ({
      anchor,
      items: anchor.relatedProductIds.map((id) => byId.get(id)).filter((item): item is Product => Boolean(item)).slice(0, 3),
    }))
    .filter((look) => look.items.length >= 2)

  if (looks.length === 0) return <p className="text-ink-soft">Styling suggestions are coming soon.</p>

  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {looks.map(({ anchor, items }) => (
        <li key={anchor.id} className="rounded-3xl border border-parchment bg-white p-4 sm:p-5">
          <Link to={`/product/${anchor.id}`} className="group block" aria-label={`${anchor.title}, see details`}>
            <ResponsiveImage
              image={anchor.images[0]}
              ratio="landscape"
              sizes="(min-width: 1024px) 30vw, 92vw"
              className="rounded-2xl"
              imgClassName="object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
            />
            <h3 className="mt-3 font-display text-lg text-maroon-800">{anchor.title}</h3>
            <p className="text-sm text-ink-soft">{formatPriceRange(anchor.approximatePriceMin, anchor.approximatePriceMax)}</p>
          </Link>
          <p className="mt-4 mb-2 text-xs font-semibold tracking-[0.15em] text-gold-700 uppercase">Pairs beautifully with</p>
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/product/${item.id}`}
                  className="flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-maroon-50"
                >
                  <ResponsiveImage image={{ ...item.images[0], alt: '' }} sizes="56px" className="w-14 shrink-0 rounded-lg" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-ink">{item.title}</span>
                    <span className="block text-xs text-ink-soft">{formatPriceRange(item.approximatePriceMin, item.approximatePriceMax)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}
