import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { ExternalButtonLink } from '@/components/common/Button'
import { Container, PageHeader } from '@/components/common/ui'
import { EnquiryForm } from '@/components/community/EnquiryForm'
import { config } from '@/config/env'
import { mapsLink, phoneLink, socialLinks, whatsappLink } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function Contact() {
  usePageMeta('Contact and Store Location', 'Visit Sri Tripura Sarees and Fancy Collection, get directions, call or message us on WhatsApp.')
  return (
    <>
      <PageHeader eyebrow="Contact" title="Visit Us or Get in Touch" description="Drop by the store, call us, or message us on WhatsApp. Store details below are placeholders until the final details are added." />
      <Container className="grid gap-10 py-10 sm:py-14 lg:grid-cols-2">
        <div className="space-y-8">
          <section aria-labelledby="store-title">
            <h2 id="store-title" className="font-display text-2xl text-maroon-800">Store details</h2>
            <ul className="mt-4 space-y-4">
              <li className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-maroon-700" aria-hidden="true" /><span>{config.storeAddress}</span></li>
              <li className="flex gap-3"><Clock className="mt-1 size-5 shrink-0 text-maroon-700" aria-hidden="true" /><span>{config.storeHours}</span></li>
              <li className="flex gap-3"><Phone className="mt-1 size-5 shrink-0 text-maroon-700" aria-hidden="true" /><a href={phoneLink()} className="font-medium text-maroon-700 underline underline-offset-4">{config.storePhone}</a></li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <ExternalButtonLink href={mapsLink()}>Get directions</ExternalButtonLink>
              <ExternalButtonLink href={whatsappLink('Hello Sri Tripura, I would like to know more about your collection.')} variant="whatsapp">
                <MessageCircle className="size-5" aria-hidden="true" />
                Chat on WhatsApp
              </ExternalButtonLink>
            </div>
          </section>

          <section aria-labelledby="map-title">
            <h2 id="map-title" className="sr-only">Map</h2>
            <div className="flex aspect-video items-center justify-center rounded-2xl bg-linear-to-br from-parchment to-blush p-6 text-center" role="img" aria-label="Map placeholder">
              <div>
                <MapPin className="mx-auto size-10 text-maroon-700" aria-hidden="true" />
                <p className="mt-2 font-display text-xl text-maroon-800">Map placeholder</p>
                <p className="text-sm text-ink-soft">Add the store&rsquo;s Google Maps link in the environment settings.</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="follow-title">
            <h2 id="follow-title" className="font-display text-2xl text-maroon-800">Follow us</h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {socialLinks().map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-maroon-700 px-4 py-2 text-sm font-semibold text-maroon-700 hover:bg-maroon-50">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="enquiry-title" className="rounded-3xl bg-white p-5 shadow-sm sm:p-8">
          <h2 id="enquiry-title" className="font-display text-2xl text-maroon-800">Send an enquiry</h2>
          <p className="mt-1 mb-6 text-ink-soft">Ask about a product, availability or timings. We will call you back.</p>
          <EnquiryForm />
        </section>
      </Container>
    </>
  )
}
