import { getAdapter } from './adapters'

export const listCategories = async (signal?: AbortSignal) => (await getAdapter()).listCategories(signal)
