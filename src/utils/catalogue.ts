import type { Product, ProductSort } from '@/types'

export interface PriceBand {
  id: string
  label: string
  /** Inclusive lower bound. */
  min: number
  /** Exclusive upper bound. */
  max: number
}

export const PRICE_BANDS: PriceBand[] = [
  { id: 'under-500', label: 'Under \u20B9500', min: 0, max: 500 },
  { id: '500-1000', label: '\u20B9500 \u2013 \u20B91,000', min: 500, max: 1000 },
  { id: '1000-2000', label: '\u20B91,000 \u2013 \u20B92,000', min: 1000, max: 2000 },
  { id: '2000-5000', label: '\u20B92,000 \u2013 \u20B95,000', min: 2000, max: 5000 },
  { id: 'above-5000', label: '\u20B95,000 and above', min: 5000, max: Number.POSITIVE_INFINITY },
]

export const SORT_OPTIONS: Array<{ value: ProductSort; label: string }> = [
  { value: 'latest', label: 'Latest arrivals' },
  { value: 'featured', label: 'Featured first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export interface CatalogueFilters {
  category?: string
  subcategory?: string
  query?: string
  colour?: string
  priceBand?: string
  sort: ProductSort
}

export const DEFAULT_SORT: ProductSort = 'latest'

const compact = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '')

/** Matches on title, product code, subcategory, colour and tags. Every word must match. */
export function matchesQuery(product: Product, query: string | undefined): boolean {
  const tokens = (query ?? '').toLowerCase().split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return true
  const haystack = [product.title, product.productCode, product.subcategory, product.colour, ...product.tags]
    .join(' ')
    .toLowerCase()
  const compactHaystack = compact(haystack)
  return tokens.every((token) => {
    const compactToken = compact(token)
    return haystack.includes(token) || (compactToken !== '' && compactHaystack.includes(compactToken))
  })
}

/** True when the product's approximate range overlaps the band. */
export function matchesPriceBand(product: Product, bandId: string | undefined): boolean {
  if (!bandId) return true
  const band = PRICE_BANDS.find((candidate) => candidate.id === bandId)
  if (!band) return true
  return product.approximatePriceMax >= band.min && product.approximatePriceMin < band.max
}

export function sortProducts(products: Product[], sort: ProductSort): Product[] {
  const time = (product: Product) => new Date(product.publishedAt ?? product.createdAt).getTime()
  const copy = [...products]
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.approximatePriceMin - b.approximatePriceMin || time(b) - time(a))
    case 'price-desc':
      return copy.sort((a, b) => b.approximatePriceMax - a.approximatePriceMax || time(b) - time(a))
    case 'featured':
      return copy.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || time(b) - time(a))
    default:
      return copy.sort((a, b) => time(b) - time(a))
  }
}

export function filterProducts(products: Product[], filters: Partial<CatalogueFilters>): Product[] {
  const filtered = products.filter(
    (product) =>
      (!filters.category || product.category === filters.category) &&
      (!filters.subcategory || product.subcategory === filters.subcategory) &&
      (!filters.colour || product.colour === filters.colour) &&
      matchesPriceBand(product, filters.priceBand) &&
      matchesQuery(product, filters.query),
  )
  return sortProducts(filtered, filters.sort ?? DEFAULT_SORT)
}

export function uniqueColours(products: Product[]): string[] {
  return [...new Set(products.map((product) => product.colour))].sort((a, b) => a.localeCompare(b))
}

const SORT_VALUES = new Set<string>(SORT_OPTIONS.map((option) => option.value))

export function parseFilters(params: URLSearchParams): CatalogueFilters {
  const sort = params.get('sort') ?? ''
  const band = params.get('price') ?? ''
  return {
    category: params.get('category') || undefined,
    subcategory: params.get('sub') || undefined,
    query: params.get('q') || undefined,
    colour: params.get('colour') || undefined,
    priceBand: PRICE_BANDS.some((candidate) => candidate.id === band) ? band : undefined,
    sort: SORT_VALUES.has(sort) ? (sort as ProductSort) : DEFAULT_SORT,
  }
}

export function toSearchParams(filters: Partial<CatalogueFilters>): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.category) params.set('category', filters.category)
  if (filters.subcategory) params.set('sub', filters.subcategory)
  if (filters.query) params.set('q', filters.query)
  if (filters.colour) params.set('colour', filters.colour)
  if (filters.priceBand) params.set('price', filters.priceBand)
  if (filters.sort && filters.sort !== DEFAULT_SORT) params.set('sort', filters.sort)
  return params
}
