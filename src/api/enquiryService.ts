import { BRAND, phoneLink, whatsappLink } from '@/config/site'
import type { EnquiryInput, Product } from '@/types'
import { formatPriceRange } from '@/utils/format'
import { getAdapter } from './adapters'

export const submitEnquiry = async (input: EnquiryInput, signal?: AbortSignal) =>
  (await getAdapter()).submitEnquiry(input, signal)

export interface ProductEnquiryLinks {
  message: string
  whatsappUrl: string
  phoneUrl: string
}

/** Plain WhatsApp / phone links, so no WhatsApp Business account or backend is required. */
export function buildProductEnquiry(product: Product, pageUrl: string): ProductEnquiryLinks {
  const message = [
    `Hello ${BRAND.shortName}, I would like to enquire about this product:`,
    `${product.title} (Code: ${product.productCode})`,
    `Approximate price: ${formatPriceRange(product.approximatePriceMin, product.approximatePriceMax)}`,
    pageUrl,
  ].join('\n')
  return { message, whatsappUrl: whatsappLink(message), phoneUrl: phoneLink() }
}
