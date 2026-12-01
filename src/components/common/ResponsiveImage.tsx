import type { ProductImage } from '@/types'
import { cn } from '@/utils/cn'

const ratios = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
  wide: 'aspect-[16/9]',
} as const

/** Lazy-loaded, size-reserved image. Pass `priority` for above-the-fold images. */
export function ResponsiveImage({
  image,
  ratio = 'portrait',
  sizes,
  priority = false,
  className,
  imgClassName,
}: {
  image: ProductImage
  ratio?: keyof typeof ratios
  sizes?: string
  priority?: boolean
  className?: string
  imgClassName?: string
}) {
  return (
    <div className={cn('overflow-hidden bg-parchment', ratios[ratio], className)}>
      <img
        src={image.url}
        srcSet={image.srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={cn('h-full w-full object-cover', imgClassName)}
      />
    </div>
  )
}
