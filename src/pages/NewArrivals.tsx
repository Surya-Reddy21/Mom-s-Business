import { listCollections, listProducts } from '@/api'
import { AsyncView } from '@/components/common/AsyncView'
import { ProductGridSkeleton } from '@/components/common/States'
import { Container, PageHeader, Section, SectionHeading } from '@/components/common/ui'
import { CollectionCard } from '@/components/collections/CollectionTiles'
import { CatalogueBrowser } from '@/components/products/CatalogueBrowser'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function NewArrivals() {
  usePageMeta('New Arrivals', 'See the newest sarees, kurtis, jewellery and more to arrive at Sri Tripura.')
  const products = useApi('products:new', (signal) => listProducts({ newArrival: true }, signal))
  const collections = useApi('collections:all', (signal) => listCollections(signal))

  return (
    <>
      <PageHeader eyebrow="New arrivals" title="Exclusive Preview" description="Be the first to see what has just arrived. New stock is added whenever it reaches the store." />
      <Container className="py-8 sm:py-12">
        <AsyncView
          state={products}
          loading={<ProductGridSkeleton />}
          isEmpty={(data) => data.items.length === 0}
          emptyTitle="New arrivals are on their way"
          emptyMessage="Nothing new has been published just yet. Please check back soon."
        >
          {(data) => <CatalogueBrowser products={data.items} />}
        </AsyncView>
      </Container>
      <Section tone="parchment" aria-labelledby="group-title">
        <SectionHeading id="group-title" eyebrow="Collections" title="Explore by collection" description="New designs are grouped into collections so they are easy to explore." />
        <AsyncView state={collections} isEmpty={(data) => data.items.length === 0}>
          {(data) => (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.items
                .filter((item) => item.kind === 'featured' || item.kind === 'festival')
                .slice(0, 3)
                .map((collection) => (
                  <li key={collection.id}>
                    <CollectionCard collection={collection} />
                  </li>
                ))}
            </ul>
          )}
        </AsyncView>
      </Section>
    </>
  )
}
