import { useParams } from 'react-router-dom'
import { listCollections, listProducts } from '@/api'
import { AsyncView } from '@/components/common/AsyncView'
import { ButtonLink } from '@/components/common/Button'
import { EmptyState, ErrorState, LoadingState, ProductGridSkeleton } from '@/components/common/States'
import { Badge, Container, PageHeader } from '@/components/common/ui'
import { ProductGrid } from '@/components/products/ProductGrid'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Collection } from '@/types'

function CollectionProducts({ collection }: { collection: Collection }) {
  const state = useApi(`collection-products:${collection.id}`, (signal) => listProducts({ ids: collection.productIds }, signal))
  return (
    <AsyncView
      state={state}
      loading={<ProductGridSkeleton count={4} />}
      isEmpty={(data) => data.items.length === 0}
      emptyTitle="Products are coming soon"
      emptyMessage="This collection does not have any published products yet."
      emptyAction={<ButtonLink to="/shop">Browse all products</ButtonLink>}
    >
      {(data) => <ProductGrid products={data.items} label={collection.title} />}
    </AsyncView>
  )
}

export default function CollectionDetails() {
  const { slug = '' } = useParams()
  const state = useApi('collections:all', (signal) => listCollections(signal))
  const collection = state.data?.items.find((item) => item.slug === slug)
  usePageMeta(collection?.title ?? 'Collection', collection?.description)

  if (state.loading) return <LoadingState />
  if (state.error !== undefined || !state.data) return <Container className="py-16"><ErrorState error={state.error} onRetry={state.reload} /></Container>
  if (!collection) {
    return (
      <Container className="py-16">
        <EmptyState pageLevel title="We could not find that collection" message="It may have ended or been renamed." action={<ButtonLink to="/collections">View all collections</ButtonLink>} />
      </Container>
    )
  }
  return (
    <>
      <PageHeader eyebrow="Collection" title={collection.title} description={collection.description}>
        {collection.isDemoData && (
          <p className="mt-4">
            <Badge tone="neutral">Sample data</Badge>
          </p>
        )}
      </PageHeader>
      <Container className="py-8 sm:py-12">
        <CollectionProducts collection={collection} />
      </Container>
    </>
  )
}
