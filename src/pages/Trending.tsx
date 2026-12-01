import { listCollections, listProducts } from '@/api'
import { AsyncView } from '@/components/common/AsyncView'
import { ProductGridSkeleton } from '@/components/common/States'
import { Badge, PageHeader, Section, SectionHeading } from '@/components/common/ui'
import { CollectionCard } from '@/components/collections/CollectionTiles'
import { ProductGrid } from '@/components/products/ProductGrid'
import { combineStates } from '@/hooks/combineStates'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Collection, Product } from '@/types'

function productsFor(collection: Collection, products: Product[]): Product[] {
  const byId = new Map(products.map((product) => [product.id, product]))
  return collection.productIds.map((id) => byId.get(id)).filter((item): item is Product => Boolean(item))
}

export default function Trending() {
  usePageMeta('Trending Collections', 'Trending designs, customer favourites and featured collections at Sri Tripura.')
  const products = useApi('products:all', (signal) => listProducts(undefined, signal))
  const collections = useApi('collections:all', (signal) => listCollections(signal))
  const both = combineStates(products, collections)

  return (
    <>
      <PageHeader eyebrow="Trending" title="Trending Collections" description="The designs visitors are exploring, customer favourites and our featured collections." />
      <AsyncView state={both} loading={<Section><ProductGridSkeleton /></Section>}>
        {([productData, collectionData]) => {
          const featured = collectionData.items.filter((item) => item.kind === 'featured')
          const ranked = collectionData.items.filter((item) => item.kind === 'trending' || item.kind === 'favourites')
          return (
            <>
              {ranked.map((collection, index) => {
                const shown = productsFor(collection, productData.items)
                return (
                  <Section key={collection.id} tone={index % 2 ? 'parchment' : 'plain'} aria-labelledby={`${collection.id}-title`}>
                    <SectionHeading id={`${collection.id}-title`} title={collection.title} description={collection.description} action={collection.isDemoData ? <Badge tone="neutral">Sample ranking</Badge> : undefined} />
                    {shown.length > 0 ? <ProductGrid products={shown} label={collection.title} /> : <p className="text-ink-soft">New picks are coming soon.</p>}
                  </Section>
                )
              })}
              {featured.length > 0 && (
                <Section aria-labelledby="featured-title">
                  <SectionHeading id="featured-title" title="Featured collections" />
                  <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {featured.map((collection) => (
                      <li key={collection.id}>
                        <CollectionCard collection={collection} />
                      </li>
                    ))}
                  </ul>
                </Section>
              )}
            </>
          )
        }}
      </AsyncView>
    </>
  )
}
