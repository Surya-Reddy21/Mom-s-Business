import { SlidersHorizontal } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '@/components/common/Button'
import { EmptyState } from '@/components/common/States'
import { useCategories } from '@/hooks/categoriesContext'
import type { Product } from '@/types'
import { PRICE_BANDS, SORT_OPTIONS, filterProducts, parseFilters, toSearchParams, uniqueColours } from '@/utils/catalogue'
import type { CatalogueFilters } from '@/utils/catalogue'
import { cn } from '@/utils/cn'
import { ProductGrid } from './ProductGrid'

const fieldClass =
  'w-full rounded-full border border-parchment bg-white px-4 py-2.5 text-sm text-ink focus:border-maroon-700'

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
        active ? 'border-maroon-700 bg-maroon-700 text-white' : 'border-parchment bg-white text-ink hover:border-maroon-700',
      )}
    >
      {children}
    </button>
  )
}

interface Props {
  products: Product[]
  /** Fixes the category (used by category pages) and hides the category picker. */
  lockedCategory?: string
}

/** Search, filter and sort UI. Filters live in the URL so results can be shared; search text is local. */
export function CatalogueBrowser({ products, lockedCategory }: Props) {
  const id = useId()
  const { categories } = useCategories()
  const [params, setParams] = useSearchParams()
  const urlQuery = params.get('q') ?? ''
  const [text, setText] = useState(urlQuery)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const committed = useRef(urlQuery)
  const timer = useRef<number | undefined>(undefined)

  // Pick up searches that arrive from outside this component (e.g. the header search).
  useEffect(() => {
    if (urlQuery !== committed.current) {
      committed.current = urlQuery
      setText(urlQuery)
    }
  }, [urlQuery])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const urlFilters = parseFilters(params)
  const filters: CatalogueFilters = {
    ...urlFilters,
    category: lockedCategory ?? urlFilters.category,
    query: text.trim() || undefined,
  }

  function update(patch: Partial<CatalogueFilters>) {
    setParams(
      (previous) => {
        const next = toSearchParams({ ...parseFilters(previous), ...patch })
        if (lockedCategory) next.delete('category')
        return next
      },
      { replace: true },
    )
  }

  function onSearchChange(value: string) {
    setText(value)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      committed.current = value.trim()
      update({ query: value.trim() || undefined })
    }, 250)
  }

  function clearAll() {
    window.clearTimeout(timer.current)
    committed.current = ''
    setText('')
    setParams({}, { replace: true })
  }

  const scoped = filters.category ? products.filter((product) => product.category === filters.category) : products
  const colours = uniqueColours(scoped)
  const results = filterProducts(products, filters)
  const activeCategory = categories.find((category) => category.slug === filters.category)
  const hasFilters = Boolean(
    (!lockedCategory && filters.category) || filters.subcategory || filters.query || filters.colour || filters.priceBand,
  )

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex-1">
          <label htmlFor={`${id}-search`} className="sr-only">
            Search by product name or code
          </label>
          <input
            id={`${id}-search`}
            type="search"
            value={text}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by name or product code"
            className={fieldClass}
          />
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor={`${id}-sort`} className="text-sm font-medium text-ink-soft">
            Sort by
          </label>
          <select
            id={`${id}-sort`}
            value={filters.sort}
            onChange={(event) => update({ sort: event.target.value as CatalogueFilters['sort'] })}
            className={cn(fieldClass, 'md:w-52')}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <Button
            variant="secondary"
            size="sm"
            className="md:hidden"
            aria-expanded={filtersOpen}
            aria-controls={`${id}-filters`}
            onClick={() => setFiltersOpen((open) => !open)}
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" /> Filters
          </Button>
        </div>
      </div>

      <div id={`${id}-filters`} className={cn('mt-4 space-y-4 rounded-2xl bg-white/70 p-4', filtersOpen ? 'block' : 'hidden md:block')}>
        {!lockedCategory && (
          <fieldset>
            <legend className="mb-2 text-xs font-semibold tracking-[0.15em] text-gold-700 uppercase">Category</legend>
            <div className="flex flex-wrap gap-2">
              <Pill active={!filters.category} onClick={() => update({ category: undefined, subcategory: undefined })}>
                All
              </Pill>
              {categories.map((category) => (
                <Pill
                  key={category.slug}
                  active={filters.category === category.slug}
                  onClick={() => update({ category: category.slug, subcategory: undefined })}
                >
                  {category.name}
                </Pill>
              ))}
            </div>
          </fieldset>
        )}
        {activeCategory && activeCategory.subcategories.length > 0 && (
          <fieldset>
            <legend className="mb-2 text-xs font-semibold tracking-[0.15em] text-gold-700 uppercase">Type</legend>
            <div className="flex flex-wrap gap-2">
              <Pill active={!filters.subcategory} onClick={() => update({ subcategory: undefined })}>
                All
              </Pill>
              {activeCategory.subcategories.map((sub) => (
                <Pill key={sub} active={filters.subcategory === sub} onClick={() => update({ subcategory: sub })}>
                  {sub}
                </Pill>
              ))}
            </div>
          </fieldset>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-price`} className="mb-1 block text-xs font-semibold tracking-[0.15em] text-gold-700 uppercase">
              Approximate price
            </label>
            <select
              id={`${id}-price`}
              value={filters.priceBand ?? ''}
              onChange={(event) => update({ priceBand: event.target.value || undefined })}
              className={fieldClass}
            >
              <option value="">Any price</option>
              {PRICE_BANDS.map((band) => (
                <option key={band.id} value={band.id}>
                  {band.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`${id}-colour`} className="mb-1 block text-xs font-semibold tracking-[0.15em] text-gold-700 uppercase">
              Colour
            </label>
            <select
              id={`${id}-colour`}
              value={filters.colour ?? ''}
              onChange={(event) => update({ colour: event.target.value || undefined })}
              className={fieldClass}
            >
              <option value="">Any colour</option>
              {colours.map((colour) => (
                <option key={colour} value={colour}>
                  {colour}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 mb-5 flex items-center justify-between gap-4">
        <p role="status" aria-live="polite" className="text-sm text-ink-soft">
          Showing {results.length} {results.length === 1 ? 'product' : 'products'}
        </p>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearAll}>
            Clear filters
          </Button>
        )}
      </div>

      {results.length === 0 ? (
        <EmptyState
          title="No products match your search"
          message="Try a different word, a wider price range or remove a filter."
          action={hasFilters ? <Button onClick={clearAll}>Clear filters</Button> : undefined}
        />
      ) : (
        <ProductGrid products={results} label="Products" />
      )}
    </div>
  )
}
