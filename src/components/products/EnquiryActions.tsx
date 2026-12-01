import { MessageCircle, Phone } from 'lucide-react'
import { buildProductEnquiry } from '@/api'
import { ExternalButtonLink } from '@/components/common/Button'
import { config } from '@/config/env'
import type { Product } from '@/types'

/** Product enquiries use plain WhatsApp / phone links; no WhatsApp Business account needed. */
export function EnquiryActions({ product, pageUrl }: { product: Product; pageUrl: string }) {
  const links = buildProductEnquiry(product, pageUrl)
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <ExternalButtonLink href={links.whatsappUrl} variant="whatsapp" size="lg">
        <MessageCircle className="size-5" aria-hidden="true" />
        Enquire on WhatsApp
      </ExternalButtonLink>
      <ExternalButtonLink href={links.phoneUrl} variant="secondary" size="lg" aria-label={`Call the store on ${config.storePhone}`}>
        <Phone className="size-5" aria-hidden="true" />
        Call {config.storePhone}
      </ExternalButtonLink>
    </div>
  )
}
