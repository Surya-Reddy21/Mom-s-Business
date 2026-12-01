import { ApiError } from '@/api/errors'
import type { StoreApi } from '@/api/adapters/types'
import type { ApiList, Poll, Product } from '@/types'
import { isPast } from '@/utils/format'
import { mockCategories } from './categories'
import { mockCollections } from './collections'
import { mockInspiration } from './inspiration'
import { mockPolls } from './polls'
import { mockProducts } from './products'

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new ApiError('aborted', 'Request cancelled'))
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    const onAbort = () => {
      clearTimeout(timer)
      reject(new ApiError('aborted', 'Request cancelled'))
    }
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

const list = <T>(items: T[]): ApiList<T> => ({ items, total: items.length })
const clone = <T>(value: T): T => structuredClone(value)

const DEMO_NOTICE = 'Demo mode: nothing was sent or saved.'

/**
 * Mock "server". It enforces the same rules the real backend must: only published products
 * are returned, and nothing submitted here is ever persisted.
 */
export function createMockAdapter(options: { latencyMs?: number } = {}): StoreApi {
  const latency = options.latencyMs ?? 300
  // Session-only tallies so the voting UI can be demonstrated. Lost on refresh by design.
  const polls: Poll[] = clone(mockPolls)

  const effectivePoll = (poll: Poll): Poll => {
    const copy = clone(poll)
    const totalVotes = poll.options.reduce((sum, option) => sum + (option.votes ?? 0), 0)
    if (!poll.showResults) {
      for (const option of copy.options) delete option.votes
    }
    return {
      ...copy,
      status: poll.status === 'closed' || isPast(poll.closesAt) ? 'closed' : 'open',
      totalVotes: poll.showResults ? totalVotes : undefined,
    }
  }

  const published = (): Product[] => mockProducts.filter((product) => product.status === 'published')

  return {
    async listProducts(query, signal) {
      await wait(latency, signal)
      let items = published()
      if (query?.ids) {
        const order = new Map(query.ids.map((id, index) => [id, index]))
        items = items.filter((product) => order.has(product.id)).sort((a, b) => order.get(a.id)! - order.get(b.id)!)
      }
      if (query?.category) items = items.filter((product) => product.category === query.category)
      if (query?.featured) items = items.filter((product) => product.isFeatured)
      if (query?.newArrival) items = items.filter((product) => product.isNewArrival)
      const total = items.length
      if (query?.limit) items = items.slice(0, query.limit)
      return { items: clone(items), total }
    },

    async getProduct(id, signal) {
      await wait(latency, signal)
      const product = published().find((candidate) => candidate.id === id)
      if (!product) throw new ApiError('http', 'We could not find that product.', 404)
      return clone(product)
    },

    async listCategories(signal) {
      await wait(latency, signal)
      return list(clone(mockCategories))
    },

    async listCollections(signal) {
      await wait(latency, signal)
      return list(clone(mockCollections))
    },

    async listPolls(signal) {
      await wait(latency, signal)
      return list(polls.map(effectivePoll))
    },

    async getPoll(id, signal) {
      await wait(latency, signal)
      const poll = polls.find((candidate) => candidate.id === id)
      if (!poll) throw new ApiError('http', 'We could not find that poll.', 404)
      return effectivePoll(poll)
    },

    async votePoll(id, optionId, signal) {
      await wait(latency, signal)
      const poll = polls.find((candidate) => candidate.id === id)
      if (!poll) throw new ApiError('http', 'We could not find that poll.', 404)
      if (effectivePoll(poll).status === 'closed') throw new ApiError('http', 'This poll has closed.', 409)
      const option = poll.options.find((candidate) => candidate.id === optionId)
      if (!option) throw new ApiError('http', 'That option is not part of this poll.', 400)
      option.votes = (option.votes ?? 0) + 1
      return {
        poll: effectivePoll(poll),
        persisted: false,
        message: `${DEMO_NOTICE} Your vote is counted for this browser session only.`,
      }
    },

    async submitSuggestion(_input, signal) {
      await wait(latency, signal)
      return { persisted: false, message: `${DEMO_NOTICE} Your suggestion was not sent to the store.` }
    },

    async submitEnquiry(_input, signal) {
      await wait(latency, signal)
      return { persisted: false, message: `${DEMO_NOTICE} Your enquiry was not sent to the store.` }
    },

    async listInspiration(signal) {
      await wait(latency, signal)
      return list(clone(mockInspiration))
    },
  }
}
