import type { StoreApi } from './types'
import { request } from '../client'
import type { ApiList, Category, Collection, InspirationArticle, Poll, Product, SubmissionReceipt, VoteResult } from '@/types'

/** HTTP adapter for the separately developed backend. Endpoints follow docs/ARCHITECTURE.md. */
export function createRealAdapter(): StoreApi {
  const id = encodeURIComponent
  return {
    listProducts: (query, signal) =>
      request<ApiList<Product>>('/api/products', {
        signal,
        query: {
          category: query?.category,
          featured: query?.featured,
          newArrival: query?.newArrival,
          ids: query?.ids?.join(','),
          limit: query?.limit,
        },
      }),
    getProduct: (productId, signal) => request<Product>(`/api/products/${id(productId)}`, { signal }),
    listCategories: (signal) => request<ApiList<Category>>('/api/categories', { signal }),
    listCollections: (signal) => request<ApiList<Collection>>('/api/collections', { signal }),
    listPolls: (signal) => request<ApiList<Poll>>('/api/polls', { signal }),
    getPoll: (pollId, signal) => request<Poll>(`/api/polls/${id(pollId)}`, { signal }),
    votePoll: (pollId, optionId, signal) =>
      request<VoteResult>(`/api/polls/${id(pollId)}/votes`, { method: 'POST', body: { optionId }, signal }),
    submitSuggestion: (input, signal) =>
      request<SubmissionReceipt>('/api/suggestions', { method: 'POST', body: input, signal }),
    submitEnquiry: (input, signal) =>
      request<SubmissionReceipt>('/api/enquiries', { method: 'POST', body: input, signal }),
    listInspiration: (signal) => request<ApiList<InspirationArticle>>('/api/inspiration', { signal }),
  }
}
