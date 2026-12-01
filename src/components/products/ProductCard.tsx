import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/common/ui'
import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import { useCategories } from '@/hooks/categoriesContext'
import type { Product } from '@/types'
import { formatPriceRange } from '@/utils/format'

function humanise(slug: string): string {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export function ProductCard({ product }: { product: Product }) {
  const { bySlug } = useCategories()
  const categoryName = bySlug[product.category]?.name ?? humanise(product.category)
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative overflow-hidden rounded-2xl">
        <ResponsiveImage
          image={product.images[0]}
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw"
          imgClassName="transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />
        {product.isNewArrival && <Badge tone="maroon" className="absolute top-3 left-3 shadow-sm">New Arrival</Badge>}
      </div>
      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[0.7rem] font-medium tracking-wider text-ink-soft uppercase">
          {categoryName} <span aria-hidden="true">&middot;</span> <span className="whitespace-nowrap">{product.productCode}</span>
        </p>
        <h3 className="mt-1 font-display text-lg leading-snug text-maroon-800">{product.title}</h3>
        <p className="mt-1 font-semibold text-ink">{formatPriceRange(product.approximatePriceMin, product.approximatePriceMax)}</p>
        <Link
          to={`/product/${product.id}`}
          aria-label={`View details for ${product.title}`}
          className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-maroon-700 after:absolute after:inset-0 after:content-[''] hover:underline focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-gold-600"
        >
          View details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
