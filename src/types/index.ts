export type ProductStatus = 'draft' | 'pending_review' | 'published' | 'rejected' | 'archived'

export interface ProductImage {
  url: string
  alt: string
  /** Optional responsive candidates, e.g. "img-480.jpg 480w, img-960.jpg 960w". */
  srcSet?: string
  width?: number
  height?: number
}

export interface Product {
  id: string
  productCode: string
  title: string
  description: string
  /** Category slug. */
  category: string
  subcategory: string
  images: ProductImage[]
  approximatePriceMin: number
  approximatePriceMax: number
  tags: string[]
  colour: string
  isNewArrival: boolean
  isFeatured: boolean
  /** Administrator-selected complementary products. */
  relatedProductIds: string[]
  status: ProductStatus
  createdAt: string
  publishedAt: string | null
}

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  subcategories: string[]
  image: ProductImage
}

export type CollectionKind = 'occasion' | 'trending' | 'favourites' | 'featured' | 'festival'

export interface Collection {
  id: string
  slug: string
  title: string
  description: string
  kind: CollectionKind
  image: ProductImage
  productIds: string[]
  /** True when the ranking/content is illustrative rather than real analytics. */
  isDemoData?: boolean
}

export type PollKind = 'favourite' | 'faceoff'

export interface PollOption {
  id: string
  title: string
  description?: string
  image: ProductImage
  votes?: number
}

export interface Poll {
  id: string
  kind: PollKind
  question: string
  description?: string
  options: PollOption[]
  status: 'open' | 'closed'
  closesAt: string | null
  /** Whether vote counts may be shown to customers (after voting, or once closed). */
  showResults: boolean
  totalVotes?: number
}

export interface VoteResult {
  poll: Poll
  /** False when the vote was NOT stored (for example in mock mode). */
  persisted: boolean
  message: string
}

export interface SubmissionReceipt {
  id?: string
  /** False when the submission was NOT stored (for example in mock mode). */
  persisted: boolean
  message: string
}

export interface SuggestionInput {
  productType: string
  preferredColour: string
  preferredDesign: string
  approximateBudget: string
  message?: string
}

export interface EnquiryInput {
  name: string
  phone: string
  message: string
  productId?: string
}

export type InspirationTopic =
  | 'saree-styling'
  | 'blouse-ideas'
  | 'jewellery-combinations'
  | 'festival-styling'
  | 'wedding-fashion'
  | 'colour-combinations'

export interface InspirationArticle {
  id: string
  slug: string
  title: string
  topic: InspirationTopic
  summary: string
  body: string[]
  image: ProductImage
  publishedAt: string
  relatedProductIds: string[]
}

export interface ApiList<T> {
  items: T[]
  total: number
}

export type ProductSort = 'latest' | 'featured' | 'price-asc' | 'price-desc'

export interface ProductQuery {
  category?: string
  featured?: boolean
  newArrival?: boolean
  ids?: string[]
  limit?: number
}
