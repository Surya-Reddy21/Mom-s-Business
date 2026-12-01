import type { SuggestionInput } from '@/types'
import { getAdapter } from './adapters'

export const submitSuggestion = async (input: SuggestionInput, signal?: AbortSignal) =>
  (await getAdapter()).submitSuggestion(input, signal)
