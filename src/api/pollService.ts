import { getAdapter } from './adapters'

export const listPolls = async (signal?: AbortSignal) => (await getAdapter()).listPolls(signal)

export const getPoll = async (id: string, signal?: AbortSignal) => (await getAdapter()).getPoll(id, signal)

export const submitVote = async (pollId: string, optionId: string, signal?: AbortSignal) =>
  (await getAdapter()).votePoll(pollId, optionId, signal)
