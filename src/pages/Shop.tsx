import { listProducts } from '@/api'
import { AsyncView } from '@/components/common/AsyncView'
import { ProductGridSkeleton } from '@/components/common/States'
import { Container, PageHeader } from '@/components/common/ui'
import { CatalogueBrowser } from '@/components/products/CatalogueBrowser'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function Shop() {
  usePageMeta('Shop', 'Browse sarees, dress materials, kurtis, jewellery and more at Sri Tripura. Search by name or product code.')
  const state = useApi('products:all', (signal) => listProducts(undefined, signal))
  return (
    <>
      <PageHeader eyebrow="Shop" title="Our Collection" description="Search by name or product code, filter by category, colour and approximate price. Visit the store to see and feel the fabrics." />
      <Container className="py-8 sm:py-12">
        <AsyncView state={state} loading={<ProductGridSkeleton />}>
          {(data) => <CatalogueBrowser products={data.items} />}
        </AsyncView>
      </Container>
    </>
  )
}
