import { Clock, HeartHandshake, MapPin, Phone, Sparkles, Vote } from 'lucide-react'
import { listCollections, listProducts } from '@/api'
import { heroImage } from '@/assets/hero'
import { AsyncView } from '@/components/common/AsyncView'
import { ButtonLink, ExternalButtonLink } from '@/components/common/Button'
import { Section, SectionHeading } from '@/components/common/ui'
import { CollectionTabs } from '@/components/collections/CollectionTabs'
import { CategoryTile } from '@/components/collections/CollectionTiles'
import { CompleteYourLook } from '@/components/collections/CompleteYourLook'
import { OccasionTile } from '@/components/collections/OccasionTile'
import { ProductGrid } from '@/components/products/ProductGrid'
import { config } from '@/config/env'
import { BRAND, HOME_CATEGORY_SLUGS, mapsLink, phoneLink } from '@/config/site'
import { useCategories } from '@/hooks/categoriesContext'
import { combineStates } from '@/hooks/combineStates'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'
import { sortProducts } from '@/utils/catalogue'
import { cn } from '@/utils/cn'
import { Link } from 'react-router-dom'
import { ErrorState, ProductGridSkeleton } from '@/components/common/States'

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-maroon-900 text-white">
      <img
        src={heroImage.url}
        alt={heroImage.alt}
        width={heroImage.width}
        height={heroImage.height}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-maroon-900 via-maroon-900/80 to-maroon-900/20 sm:via-maroon-900/60" aria-hidden="true" />
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-gold-300 uppercase">{BRAND.name}</p>
        <h1 id="hero-title" className="max-w-2xl font-display text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
          Discover Your Style. Celebrate Every Occasion.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
          Explore beautiful sarees, elegant collections and everyday fashion at Sri Tripura.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/collections" variant="gold" size="lg">
            Explore Collections
          </ButtonLink>
          <ButtonLink to="/new-arrivals" variant="light" size="lg">
            Discover New Arrivals
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

function CategorySection() {
  const { bySlug, loading, error, reload } = useCategories()
  const tiles = HOME_CATEGORY_SLUGS.map((slug) => bySlug[slug]).filter(Boolean)
  return (
    <Section aria-labelledby="categories-title">
      <SectionHeading id="categories-title" eyebrow="Find your style" title="Shop by Category" description="From timeless silks to everyday kurtis, browse our collection by category." />
      {error !== undefined ? (
        <ErrorState error={error} onRetry={reload} />
      ) : loading ? (
        <ProductGridSkeleton count={8} />
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {tiles.map((category) => (
            <li key={category.slug}>
              <CategoryTile category={category} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}

function CommunitySection() {
  const cards = [
    { icon: Vote, title: 'Vote for your favourite designs', text: 'Pick the sarees you love. The most popular designs shape what we stock.', to: '/community?section=vote', cta: 'Cast your vote' },
    { icon: Sparkles, title: 'Suggest what we should bring next', text: 'Tell us the colour, design and budget you have in mind.', to: '/community?section=suggest', cta: 'Make a suggestion' },
    { icon: HeartHandshake, title: 'Explore customer favourites', text: 'See which designs are winning hearts in our community.', to: '/trending', cta: 'See favourites' },
  ]
  return (
    <Section tone="maroon" aria-labelledby="community-title">
      <SectionHeading id="community-title" inverse align="center" eyebrow="Customer community" title="Your Choice Shapes Our Next Collection." description="No sign-up needed. Join in, share your taste and help us stock what you will love." />
      <ul className="grid gap-5 md:grid-cols-3">
        {cards.map(({ icon: Icon, title, text, to, cta }) => (
          <li key={title} className="flex flex-col rounded-2xl border border-white/15 bg-white/5 p-6">
            <Icon className="size-8 text-gold-300" aria-hidden="true" />
            <h3 className="mt-4 font-display text-xl">{title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-white/80">{text}</p>
            <Link to={to} className="mt-5 inline-flex font-semibold text-gold-300 underline underline-offset-4 hover:text-gold-100">
              {cta}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function VisitSection() {
  return (
    <Section aria-labelledby="visit-title">
      <div className="grid items-center gap-8 rounded-3xl bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <div>
          <SectionHeading id="visit-title" eyebrow="See, touch and feel the collection" title="Visit Our Store" description="Browse online, then visit us to see the fabrics and colours in person." />
          <ul className="space-y-4 text-ink">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-maroon-700" aria-hidden="true" />
              <span>{config.storeAddress}</span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 size-5 shrink-0 text-maroon-700" aria-hidden="true" />
              <span>{config.storeHours}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 size-5 shrink-0 text-maroon-700" aria-hidden="true" />
              <a href={phoneLink()} className="font-medium text-maroon-700 underline underline-offset-4">
                {config.storePhone}
              </a>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <ExternalButtonLink href={mapsLink()} variant="primary">
              Get directions
            </ExternalButtonLink>
            <ButtonLink to="/contact" variant="secondary">
              Contact the store
            </ButtonLink>
          </div>
        </div>
        <div className="flex aspect-video items-center justify-center rounded-2xl bg-linear-to-br from-parchment to-blush p-6 text-center" role="img" aria-label="Map placeholder">
          <div>
            <MapPin className="mx-auto size-10 text-maroon-700" aria-hidden="true" />
            <p className="mt-2 font-display text-xl text-maroon-800">Store location</p>
            <p className="text-sm text-ink-soft">Map placeholder. Use &ldquo;Get directions&rdquo; to open the address in Google Maps.</p>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default function Home() {
  usePageMeta()
  const products = useApi('products:all', (signal) => listProducts(undefined, signal))
  const collections = useApi('collections:all', (signal) => listCollections(signal))
  const both = combineStates(products, collections)

  return (
    <>
      <Hero />
      <CategorySection />

      <Section tone="parchment" aria-labelledby="trending-title">
        <SectionHeading id="trending-title" eyebrow="What everyone is exploring" title="Trending Collections" description="Trending designs, customer favourites, featured collections and festival specials." />
        <AsyncView state={both} loading={<ProductGridSkeleton count={4} />}>
          {([productList, collectionList]) => <CollectionTabs products={productList.items} collections={collectionList.items} />}
        </AsyncView>
      </Section>

      <Section aria-labelledby="new-title">
        <SectionHeading
          id="new-title"
          eyebrow="Fresh from the store"
          title="New Arrivals"
          description="The latest designs to arrive. Prices shown are approximate."
          action={
            <ButtonLink to="/new-arrivals" variant="secondary">
              View all new arrivals
            </ButtonLink>
          }
        />
        <AsyncView state={products} loading={<ProductGridSkeleton count={4} />} isEmpty={(data) => !data.items.some((item) => item.isNewArrival)} emptyTitle="New arrivals are on their way" emptyMessage="Check back soon.">
          {(data) => <ProductGrid label="New arrivals" products={sortProducts(data.items.filter((item) => item.isNewArrival), 'latest').slice(0, 4)} />}
        </AsyncView>
      </Section>

      <Section tone="parchment" aria-labelledby="occasion-title">
        <SectionHeading id="occasion-title" eyebrow="Dress for the moment" title="Fashion for Every Occasion" description="Weddings, festivals, family functions, everyday wear and college style." />
        <AsyncView state={collections} loading={<ProductGridSkeleton count={4} />}>
          {(data) => {
            const occasions = data.items.filter((item) => item.kind === 'occasion').slice(0, 5)
            return (
              <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-6">
                {occasions.map((collection, index) => (
                  <li key={collection.id} className={cn(index === 0 && 'col-span-2', index < 3 ? 'lg:col-span-2' : 'lg:col-span-3')}>
                    <OccasionTile collection={collection} className="h-full" />
                  </li>
                ))}
              </ul>
            )
          }}
        </AsyncView>
      </Section>

      <Section aria-labelledby="look-title">
        <SectionHeading id="look-title" eyebrow="Pair it perfectly" title="Complete Your Look" description="Handpicked combinations chosen by our team: sarees with blouses, jewellery and bangles." />
        <AsyncView state={products} loading={<ProductGridSkeleton count={3} />}>
          {(data) => <CompleteYourLook products={data.items} />}
        </AsyncView>
      </Section>

      <CommunitySection />
      <VisitSection />
    </>
  )
}
