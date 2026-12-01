import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import { Badge } from '@/components/common/ui'
import type { Category, Collection } from '@/types'

export function CategoryTile({ category }: { category: Category }) {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative block overflow-hidden rounded-2xl focus-visible:outline-offset-4"
      aria-label={`Shop ${category.name}`}
    >
      <ResponsiveImage
        image={category.image}
        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
        imgClassName="transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
      />
      <div className="absolute inset-0 bg-linear-to-t from-maroon-900/85 via-maroon-900/20 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white">
        <h3 className="font-display text-lg leading-tight sm:text-xl">{category.name}</h3>
        <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" aria-hidden="true" />
      </div>
    </Link>
  )
}

export function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <Link
      to={`/collections/${collection.slug}`}
      className="group block overflow-hidden rounded-2xl border border-parchment bg-white transition-shadow hover:shadow-lg focus-visible:outline-offset-4"
    >
      <ResponsiveImage
        image={collection.image}
        ratio="landscape"
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
        imgClassName="transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
      />
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl text-maroon-800">{collection.title}</h3>
          {collection.isDemoData && <Badge tone="neutral">Sample data</Badge>}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{collection.description}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-maroon-700">
          Explore collection <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
