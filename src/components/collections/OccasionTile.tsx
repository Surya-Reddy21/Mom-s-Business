import { Link } from 'react-router-dom'
import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import type { Collection } from '@/types'
import { cn } from '@/utils/cn'

export function OccasionTile({ collection, className }: { collection: Collection; className?: string }) {
  return (
    <Link
      to={`/collections/${collection.slug}`}
      className={cn('group relative block overflow-hidden rounded-2xl focus-visible:outline-offset-4', className)}
    >
      <ResponsiveImage
        image={collection.image}
        ratio="landscape"
        sizes="(min-width: 1024px) 30vw, 92vw"
        className="h-full min-h-44"
        imgClassName="transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
      />
      <div className="absolute inset-0 bg-linear-to-t from-maroon-900/80 via-maroon-900/10 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
        <h3 className="font-display text-xl sm:text-2xl">{collection.title}</h3>
        <p className="mt-0.5 hidden text-sm text-white/85 sm:block">{collection.description}</p>
      </div>
    </Link>
  )
}
