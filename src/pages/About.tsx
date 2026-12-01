import { ButtonLink } from '@/components/common/Button'
import { Container, PageHeader, Section } from '@/components/common/ui'
import { BRAND } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

const OFFER = [
  'Traditional, fancy, cotton and silk sarees',
  'Dress materials, kurtis and dress collections',
  'Blouses and blouse materials',
  'Leggings and innerwear',
  'Jewellery and accessories',
  'Bangles and cosmetics',
]

export default function About() {
  usePageMeta('About Us', `${BRAND.name} is a local destination for women's fashion: sarees, dress materials, kurtis, jewellery and more.`)
  return (
    <>
      <PageHeader eyebrow="About us" title={BRAND.name} description={BRAND.tagline} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-ink">
          <p>
            We are a neighbourhood fashion store for women of every age: college students, homemakers, brides and families shopping for festivals and functions. Our aim is simple: bring everything you need for a complete look under one roof.
          </p>
          <p>
            Our shelves change as new stock arrives, so there is always something fresh to see. This website lets you explore new arrivals, vote for the designs you love and tell us what to bring next, then visit the store to see the fabrics and colours for yourself.
          </p>
          <p className="rounded-2xl bg-gold-100 p-4 text-base text-gold-700">
            This page contains placeholder copy. Replace it with the store&rsquo;s own story, history and photographs.
          </p>
        </div>
      </Section>
      <Section tone="parchment" aria-labelledby="offer-title">
        <Container className="px-0 sm:px-0 lg:px-0">
          <h2 id="offer-title" className="mb-6 text-center font-display text-3xl text-maroon-800">What you will find</h2>
          <ul className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
            {OFFER.map((item) => (
              <li key={item} className="rounded-xl bg-white px-5 py-4 text-ink shadow-sm">{item}</li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl text-maroon-800">Come and say hello</h2>
          <p className="mt-3 text-ink-soft">We would love to help you find the perfect outfit.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/contact">Visit the store</ButtonLink>
            <ButtonLink to="/shop" variant="secondary">Browse the collection</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  )
}
