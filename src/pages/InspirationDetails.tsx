import { Link, useParams } from 'react-router-dom'
import { listInspiration, listProducts } from '@/api'
import { ButtonLink } from '@/components/common/Button'
import { AsyncView } from '@/components/common/AsyncView'
import { EmptyState, ErrorState, LoadingState, ProductGridSkeleton } from '@/components/common/States'
import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import { Badge, Container, Section, SectionHeading } from '@/components/common/ui'
import { ProductGrid } from '@/components/products/ProductGrid'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'
import { formatDate } from '@/utils/format'
import { TOPIC_LABELS } from '@/utils/topics'

function Suggested({ ids }: { ids: string[] }) {
  const state = useApi(`suggested:${ids.join(',')}`, (signal) => listProducts({ ids }, signal))
  return (
    <AsyncView state={state} loading={<ProductGridSkeleton count={2} />} isEmpty={(data) => data.items.length === 0}>
      {(data) => <ProductGrid products={data.items} label="Shop this guide" />}
    </AsyncView>
  )
}

export default function InspirationDetails() {
  const { slug = '' } = useParams()
  const state = useApi('inspiration', (signal) => listInspiration(signal))
  const article = state.data?.items.find((item) => item.slug === slug)
  usePageMeta(article?.title ?? 'Fashion Inspiration', article?.summary)

  if (state.loading) return <LoadingState />
  if (state.error !== undefined || !state.data) return <Container className="py-16"><ErrorState error={state.error} onRetry={state.reload} /></Container>
  if (!article) {
    return (
      <Container className="py-16">
        <EmptyState pageLevel title="We could not find that guide" action={<ButtonLink to="/inspiration">All style guides</ButtonLink>} />
      </Container>
    )
  }
  return (
    <>
      <Container className="max-w-3xl py-10 sm:py-14">
        <p className="mb-4 text-sm">
          <Link to="/inspiration" className="font-semibold text-maroon-700 underline underline-offset-4">
            &larr; All style guides
          </Link>
        </p>
        <Badge>{TOPIC_LABELS[article.topic]}</Badge>
        <h1 className="mt-3 font-display text-4xl leading-tight text-maroon-800 sm:text-5xl">{article.title}</h1>
        <p className="mt-2 text-sm text-ink-soft">{formatDate(article.publishedAt)}</p>
        <ResponsiveImage image={article.image} ratio="wide" priority sizes="(min-width: 768px) 48rem, 100vw" className="my-8 rounded-3xl" />
        <p className="text-lg leading-relaxed text-ink-soft">{article.summary}</p>
        <div className="mt-6 space-y-5 leading-relaxed text-ink">
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Container>
      {article.relatedProductIds.length > 0 && (
        <Section tone="parchment" aria-labelledby="shop-guide-title">
          <SectionHeading id="shop-guide-title" title="Shop this guide" />
          <Suggested ids={article.relatedProductIds} />
        </Section>
      )}
    </>
  )
}
