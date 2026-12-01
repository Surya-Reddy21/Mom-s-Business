import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Badge } from '@/components/common/ui'
import { ButtonLink } from '@/components/common/Button'
import { ProductGrid } from '@/components/products/ProductGrid'
import type { Collection, CollectionKind, Product } from '@/types'
import { cn } from '@/utils/cn'
import { CollectionCard } from './CollectionTiles'

interface TabDefinition {
  id: string
  label: string
  kind: CollectionKind
  /** Show products of the first matching collection, or cards for every matching collection. */
  display: 'products' | 'cards'
  link: string
}

const TABS: TabDefinition[] = [
  { id: 'trending', label: 'Trending now', kind: 'trending', display: 'products', link: '/trending' },
  { id: 'favourites', label: 'Customer favourites', kind: 'favourites', display: 'products', link: '/trending' },
  { id: 'featured', label: 'Featured collections', kind: 'featured', display: 'cards', link: '/collections' },
  { id: 'festival', label: 'Festival specials', kind: 'festival', display: 'cards', link: '/festival' },
]

export function CollectionTabs({ collections, products }: { collections: Collection[]; products: Product[] }) {
  const [active, setActive] = useState(0)
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const tab = TABS[active]
  const matching = collections.filter((collection) => collection.kind === tab.kind)
  const productsById = new Map(products.map((product) => [product.id, product]))
  const first = matching[0]
  const shown = first ? first.productIds.map((id) => productsById.get(id)).filter((item): item is Product => Boolean(item)).slice(0, 4) : []

  function onKeyDown(event: KeyboardEvent, index: number) {
    const last = TABS.length - 1
    const targets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    const next = targets[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    refs.current[next]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label="Collections" className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {TABS.map((item, index) => (
          <button
            key={item.id}
            ref={(element) => {
              refs.current[index] = element
            }}
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={index === active}
            aria-controls="collection-panel"
            tabIndex={index === active ? 0 : -1}
            type="button"
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              'rounded-full border px-5 py-2 text-sm font-semibold whitespace-nowrap transition-colors',
              index === active ? 'border-maroon-700 bg-maroon-700 text-white' : 'border-parchment bg-white text-ink hover:border-maroon-700',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="collection-panel" aria-labelledby={`tab-${tab.id}`} tabIndex={0}>
        {tab.display === 'products' ? (
          <>
            {first?.isDemoData && (
              <p className="mb-5">
                <Badge tone="neutral">Sample ranking</Badge>
                <span className="ml-2 text-sm text-ink-soft">{first.description}</span>
              </p>
            )}
            {shown.length > 0 ? <ProductGrid products={shown} label={tab.label} /> : <p className="text-ink-soft">New picks are coming soon.</p>}
          </>
        ) : matching.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {matching.map((collection) => (
              <li key={collection.id}>
                <CollectionCard collection={collection} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-soft">New collections are coming soon.</p>
        )}
        <div className="mt-8 text-center">
          <ButtonLink to={tab.link} variant="secondary">
            See all {tab.label.toLowerCase()}
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
