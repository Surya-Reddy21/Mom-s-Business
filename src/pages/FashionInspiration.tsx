import { useState } from 'react'
import { Link } from 'react-router-dom'
import { listInspiration } from '@/api'
import { AsyncView } from '@/components/common/AsyncView'
import { ProductGridSkeleton } from '@/components/common/States'
import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import { Badge, Container, PageHeader } from '@/components/common/ui'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { InspirationTopic } from '@/types'
import { cn } from '@/utils/cn'
import { formatDate } from '@/utils/format'
import { TOPIC_LABELS } from '@/utils/topics'

export default function FashionInspiration() {
  usePageMeta('Fashion Inspiration', 'Saree styling tips, blouse ideas, jewellery combinations and festival and wedding fashion from Sri Tripura.')
  const state = useApi('inspiration', (signal) => listInspiration(signal))
  const [topic, setTopic] = useState<InspirationTopic | 'all'>('all')

  return (
    <>
      <PageHeader eyebrow="Fashion inspiration" title="Style Ideas and Guides" description="Saree styling, blouse ideas, jewellery combinations, festival looks, wedding fashion and colour pairings." />
      <Container className="py-8 sm:py-12">
        <AsyncView state={state} loading={<ProductGridSkeleton count={3} />} isEmpty={(data) => data.items.length === 0} emptyTitle="Inspiration is coming soon" emptyMessage="We are preparing style guides. Please check back soon.">
          {(data) => {
            const shown = data.items.filter((article) => topic === 'all' || article.topic === topic)
            return (
              <>
                <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
                  {(['all', ...Object.keys(TOPIC_LABELS)] as Array<InspirationTopic | 'all'>).map((key) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={topic === key}
                      onClick={() => setTopic(key)}
                      className={cn('rounded-full border px-4 py-1.5 text-sm font-medium transition-colors', topic === key ? 'border-maroon-700 bg-maroon-700 text-white' : 'border-parchment bg-white hover:border-maroon-700')}
                    >
                      {key === 'all' ? 'All topics' : TOPIC_LABELS[key]}
                    </button>
                  ))}
                </div>
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {shown.map((article) => (
                    <li key={article.id}>
                      <article className="group relative h-full overflow-hidden rounded-2xl border border-parchment bg-white">
                        <ResponsiveImage image={article.image} ratio="landscape" sizes="(min-width: 1024px) 30vw, 92vw" imgClassName="transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" />
                        <div className="p-5">
                          <Badge>{TOPIC_LABELS[article.topic]}</Badge>
                          <h2 className="mt-3 font-display text-xl text-maroon-800">{article.title}</h2>
                          <p className="mt-2 text-sm text-ink-soft">{article.summary}</p>
                          <p className="mt-3 text-xs text-ink-soft">{formatDate(article.publishedAt)}</p>
                          <Link to={`/inspiration/${article.slug}`} aria-label={`Read ${article.title}`} className="mt-3 inline-block text-sm font-semibold text-maroon-700 after:absolute after:inset-0 after:content-[''] hover:underline">
                            Read the guide
                          </Link>
                        </div>
                      </article>
                    </li>
                  ))}
                </ul>
                {shown.length === 0 && <p className="text-ink-soft">No guides in this topic yet.</p>}
              </>
            )
          }}
        </AsyncView>
      </Container>
    </>
  )
}
