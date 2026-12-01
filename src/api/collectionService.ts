import { getAdapter } from './adapters'

export const listCollections = async (signal?: AbortSignal) => (await getAdapter()).listCollections(signal)

export const listInspiration = async (signal?: AbortSignal) => (await getAdapter()).listInspiration(signal)
