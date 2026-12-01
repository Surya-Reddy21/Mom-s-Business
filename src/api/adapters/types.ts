import type {
  ApiList,
  Category,
  Collection,
  EnquiryInput,
  InspirationArticle,
  Poll,
  Product,
  ProductQuery,
  SubmissionReceipt,
  SuggestionInput,
  VoteResult,
} from '@/types'

/** Contract implemented by both the real HTTP adapter and the mock adapter. */
export interface StoreApi {
  listProducts(query?: ProductQuery, signal?: AbortSignal): Promise<ApiList<Product>>
  getProduct(id: string, signal?: AbortSignal): Promise<Product>
  listCategories(signal?: AbortSignal): Promise<ApiList<Category>>
  listCollections(signal?: AbortSignal): Promise<ApiList<Collection>>
  listPolls(signal?: AbortSignal): Promise<ApiList<Poll>>
  getPoll(id: string, signal?: AbortSignal): Promise<Poll>
  votePoll(id: string, optionId: string, signal?: AbortSignal): Promise<VoteResult>
  submitSuggestion(input: SuggestionInput, signal?: AbortSignal): Promise<SubmissionReceipt>
  submitEnquiry(input: EnquiryInput, signal?: AbortSignal): Promise<SubmissionReceipt>
  listInspiration(signal?: AbortSignal): Promise<ApiList<InspirationArticle>>
}
