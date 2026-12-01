import { listCollections } from '@/api'
import { AsyncView } from '@/components/common/AsyncView'
import { ProductGridSkeleton } from '@/components/common/States'
import { ButtonLink } from '@/components/common/Button'
import { Container, PageHeader, Section, SectionHeading } from '@/components/common/ui'
import { CollectionCard } from '@/components/collections/CollectionTiles'
import { OccasionTile } from '@/components/collections/OccasionTile'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function Collections() {
  usePageMeta('Collections', 'Explore Sri Tripura collections for weddings, festivals, family functions, everyday wear and college style.')
  const state = useApi('collections:all', (signal) => listCollections(signal))
  return (
    <>
      <PageHeader eyebrow="Collections" title="Fashion for Every Occasion" description="Curated edits to help you find the right look for the moment.">
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink to="/trending" variant="secondary" size="sm">Trending</ButtonLink>
          <ButtonLink to="/festival" variant="secondary" size="sm">Festival collections</ButtonLink>
          <ButtonLink to="/inspiration" variant="secondary" size="sm">Fashion inspiration</ButtonLink>
        </div>
      </PageHeader>
      <AsyncView state={state} loading={<Container className="py-12"><ProductGridSkeleton count={4} /></Container>} isEmpty={(data) => data.items.length === 0} emptyTitle="Collections are coming soon" emptyMessage="We are preparing new collections. Please check back soon.">
        {(data) => {
          const occasions = data.items.filter((item) => item.kind === 'occasion')
          const curated = data.items.filter((item) => item.kind !== 'occasion')
          return (
            <>
              {occasions.length > 0 && (
                <Section aria-labelledby="occasion-heading">
                  <SectionHeading id="occasion-heading" title="Shop by occasion" />
                  <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {occasions.map((collection) => (
                      <li key={collection.id}>
                        <OccasionTile collection={collection} className="h-full" />
                      </li>
                    ))}
                  </ul>
                </Section>
              )}
              {curated.length > 0 && (
                <Section tone="parchment" aria-labelledby="curated-heading">
                  <SectionHeading id="curated-heading" title="Curated collections" />
                  <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {curated.map((collection) => (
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
