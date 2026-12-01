import { Link, useParams } from 'react-router-dom'
import { listProducts } from '@/api'
import { AsyncView } from '@/components/common/AsyncView'
import { ButtonLink } from '@/components/common/Button'
import { EmptyState, ErrorState, LoadingState, ProductGridSkeleton } from '@/components/common/States'
import { Container, PageHeader } from '@/components/common/ui'
import { CatalogueBrowser } from '@/components/products/CatalogueBrowser'
import { useCategories } from '@/hooks/categoriesContext'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'

function CategoryProducts({ slug }: { slug: string }) {
  const state = useApi(`products:category:${slug}`, (signal) => listProducts({ category: slug }, signal))
  return (
    <AsyncView
      state={state}
      loading={<ProductGridSkeleton />}
      isEmpty={(data) => data.items.length === 0}
      emptyTitle="New styles are coming soon"
      emptyMessage="We have not published products in this category yet. Please check back soon or visit the store."
      emptyAction={<ButtonLink to="/shop">Browse all products</ButtonLink>}
    >
      {(data) => <CatalogueBrowser products={data.items} lockedCategory={slug} />}
    </AsyncView>
  )
}

export default function Category() {
  const { slug = '' } = useParams()
  const { bySlug, loading, error, reload } = useCategories()
  const category = bySlug[slug]
  usePageMeta(category?.name ?? 'Category', category?.description)

  if (error !== undefined) return <Container className="py-16"><ErrorState error={error} onRetry={reload} /></Container>
  if (loading) return <LoadingState />
  if (!category) {
    return (
      <Container className="py-16">
        <EmptyState
          pageLevel
          title="We could not find that category"
          message="It may have been renamed or removed."
          action={<ButtonLink to="/shop">Browse all products</ButtonLink>}
        />
      </Container>
    )
  }

  return (
    <>
      <PageHeader eyebrow="Category" title={category.name} description={category.description}>
        <p className="mt-4 text-sm">
          <Link to="/shop" className="font-semibold text-maroon-700 underline underline-offset-4">
            All products
          </Link>
        </p>
      </PageHeader>
      <Container className="py-8 sm:py-12">
        <CategoryProducts slug={category.slug} />
      </Container>
    </>
  )
}
