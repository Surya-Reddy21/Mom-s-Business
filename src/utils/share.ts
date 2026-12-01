export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'unavailable'

/** Shares via the native share sheet when available, otherwise copies the link. */
export async function shareLink(data: { title: string; text?: string; url: string }): Promise<ShareOutcome> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share(data)
      return 'shared'
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled'
    }
  }
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(data.url)
      return 'copied'
    } catch {
      return 'unavailable'
    }
  }
  return 'unavailable'
}
