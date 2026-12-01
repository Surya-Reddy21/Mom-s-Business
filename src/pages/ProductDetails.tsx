import { Link, useParams } from 'react-router-dom'
import { isNotFound, listProducts, getProduct } from '@/api'
import { AsyncView } from '@/components/common/AsyncView'
import { ButtonLink } from '@/components/common/Button'
import { EmptyState, ErrorState, LoadingState, ProductGridSkeleton } from '@/components/common/States'
import { Badge, Container, Section, SectionHeading } from '@/components/common/ui'
import { ShareButton } from '@/components/common/ShareButton'
import { EnquiryActions } from '@/components/products/EnquiryActions'
import { ProductGallery } from '@/components/products/ProductGallery'
import { ProductGrid } from '@/components/products/ProductGrid'
import { useCategories } from '@/hooks/categoriesContext'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Product } from '@/types'
import { formatPriceRange } from '@/utils/format'

function RelatedProducts({ ids }: { ids: string[] }) {
  const state = useApi(`related:${ids.join(',')}`, (signal) => listProducts({ ids }, signal))
  return (
    <AsyncView state={state} loading={<ProductGridSkeleton count={4} />} isEmpty={(data) => data.items.length === 0}>
      {(data) => <ProductGrid label="Related products" products={data.items.slice(0, 4)} />}
    </AsyncView>
  )
}

function Details({ product }: { product: Product }) {
  const { bySlug } = useCategories()
  const category = bySlug[product.category]
  const pageUrl = window.location.href
  usePageMeta(product.title, product.description)

  return (
    <>
      <Container className="py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/shop" className="hover:underline">Shop</Link></li>
            {category && (
              <>
                <li aria-hidden="true">/</li>
                <li><Link to={`/category/${category.slug}`} className="hover:underline">{category.name}</Link></li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-ink">{product.title}</li>
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <ProductGallery images={product.images} />
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {product.isNewArrival && <Badge tone="maroon">New Arrival</Badge>}
              <Badge tone="neutral">Code: {product.productCode}</Badge>
            </div>
            <h1 className="font-display text-3xl leading-tight text-maroon-800 sm:text-4xl">{product.title}</h1>
            <p className="mt-4 text-2xl font-semibold text-ink">{formatPriceRange(product.approximatePriceMin, product.approximatePriceMax)}</p>
            <p className="mt-1 text-sm text-ink-soft">Approximate price. The exact price is confirmed at the store.</p>

            <p className="mt-6 leading-relaxed text-ink">{product.description}</p>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-parchment py-5 text-sm">
              <div><dt className="text-ink-soft">Category</dt><dd className="font-medium">{category?.name ?? product.category}</dd></div>
              <div><dt className="text-ink-soft">Type</dt><dd className="font-medium">{product.subcategory}</dd></div>
              <div><dt className="text-ink-soft">Colour</dt><dd className="font-medium">{product.colour}</dd></div>
              <div><dt className="text-ink-soft">Product code</dt><dd className="font-medium">{product.productCode}</dd></div>
            </dl>

            {product.tags.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
                {product.tags.map((tag) => (
                  <li key={tag}>
                    <Link to={`/shop?q=${encodeURIComponent(tag)}`} className="rounded-full bg-parchment px-3 py-1 text-xs font-medium text-ink-soft hover:bg-gold-100">
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 space-y-5">
              <EnquiryActions product={product} pageUrl={pageUrl} />
              <ShareButton title={product.title} text={`${product.title} at Sri Tripura`} url={pageUrl} />
              <p className="text-sm text-ink-soft">Online ordering is not available. Enquire here, then visit the store to see and buy.</p>
            </div>
          </div>
        </div>
      </Container>

      {product.relatedProductIds.length > 0 && (
        <Section tone="parchment" aria-labelledby="related-title">
          <SectionHeading id="related-title" title="Complete your look" description="Handpicked pieces that pair well with this product." />
          <RelatedProducts ids={product.relatedProductIds} />
        </Section>
      )}
    </>
  )
}

export default function ProductDetails() {
  const { id = '' } = useParams()
  const state = useApi(`product:${id}`, (signal) => getProduct(id, signal))
  usePageMeta('Product')

  if (state.loading) return <LoadingState label="Loading product…" />
  if (isNotFound(state.error)) {
    return (
      <Container className="py-16">
        <EmptyState
          pageLevel
          title="We could not find that product"
          message="It may no longer be available. Browse our latest collection instead."
          action={<ButtonLink to="/shop">Browse all products</ButtonLink>}
        />
      </Container>
    )
  }
  if (state.error !== undefined || !state.data) return <Container className="py-16"><ErrorState error={state.error} onRetry={state.reload} /></Container>
  return <Details product={state.data} />
}
