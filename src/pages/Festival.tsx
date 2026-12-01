import { Link } from 'react-router-dom'
import { listCollections, listProducts } from '@/api'
import { AsyncView } from '@/components/common/AsyncView'
import { ProductGridSkeleton } from '@/components/common/States'
import { PageHeader, Section, SectionHeading } from '@/components/common/ui'
import { ProductGrid } from '@/components/products/ProductGrid'
import { combineStates } from '@/hooks/combineStates'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Product } from '@/types'

export default function Festival() {
  usePageMeta('Festival Collections', 'Festival sarees, silks, jewellery and accessories at Sri Tripura.')
  const products = useApi('products:all', (signal) => listProducts(undefined, signal))
  const collections = useApi('collections:all', (signal) => listCollections(signal))
  const both = combineStates(products, collections)

  return (
    <>
      <PageHeader eyebrow="Festival" title="Festival Collections" description="Rich silks, sparkle and jewellery for every celebration." />
      <AsyncView state={both} loading={<Section><ProductGridSkeleton /></Section>} isEmpty={([, collectionData]) => !collectionData.items.some((item) => item.kind === 'festival')} emptyTitle="Festival collections are coming soon" emptyMessage="Please check back closer to the festival season.">
        {([productData, collectionData]) => {
          const byId = new Map(productData.items.map((product) => [product.id, product]))
          return (
            <>
              {collectionData.items
                .filter((item) => item.kind === 'festival')
                .map((collection, index) => {
                  const shown = collection.productIds.map((id) => byId.get(id)).filter((item): item is Product => Boolean(item)).slice(0, 4)
                  return (
                    <Section key={collection.id} tone={index % 2 ? 'parchment' : 'plain'} aria-labelledby={`${collection.id}-title`}>
                      <SectionHeading
                        id={`${collection.id}-title`}
                        title={collection.title}
                        description={collection.description}
                        action={
                          <Link to={`/collections/${collection.slug}`} className="font-semibold text-maroon-700 underline underline-offset-4">
                            View the full collection
                          </Link>
                        }
                      />
                      <ProductGrid products={shown} label={collection.title} />
                    </Section>
                  )
                })}
            </>
          )
        }}
      </AsyncView>
    </>
  )
}
