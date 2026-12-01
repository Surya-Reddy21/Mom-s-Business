import { useState } from 'react'
import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import type { ProductImage } from '@/types'
import { cn } from '@/utils/cn'

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0)
  const current = images[active] ?? images[0]
  return (
    <div>
      <ResponsiveImage image={current} priority sizes="(min-width: 1024px) 45vw, 100vw" className="rounded-3xl" />
      {images.length > 1 && (
        <ul className="mt-3 flex gap-3" aria-label="Product images">
          {images.map((image, index) => (
            <li key={index}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-pressed={index === active}
                className={cn(
                  'block w-16 overflow-hidden rounded-xl border-2 transition-colors sm:w-20',
                  index === active ? 'border-maroon-700' : 'border-transparent hover:border-gold-400',
                )}
              >
                <ResponsiveImage image={{ ...image, alt: '' }} sizes="80px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
