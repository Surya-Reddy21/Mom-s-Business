import { Check, Copy, Share2 } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/common/Button'
import { shareLink } from '@/utils/share'
import type { ShareOutcome } from '@/utils/share'

export function ShareButton({ title, url, text }: { title: string; url: string; text?: string }) {
  const [outcome, setOutcome] = useState<ShareOutcome>()
  const [busy, setBusy] = useState(false)

  async function handleShare() {
    setBusy(true)
    setOutcome(await shareLink({ title, url, text }))
    setBusy(false)
  }

  return (
    <div>
      <Button variant="secondary" onClick={handleShare} disabled={busy}>
        {outcome === 'copied' ? <Check className="size-4" aria-hidden="true" /> : <Share2 className="size-4" aria-hidden="true" />}
        Share this product
      </Button>
      <p className="mt-2 text-sm text-ink-soft" role="status" aria-live="polite">
        {outcome === 'copied' && 'Link copied to your clipboard.'}
        {outcome === 'shared' && 'Thanks for sharing!'}
      </p>
      {outcome === 'unavailable' && (
        <div className="mt-2">
          <label htmlFor="share-url" className="flex items-center gap-1 text-sm text-ink-soft">
            <Copy className="size-4" aria-hidden="true" /> Copy this link to share:
          </label>
          <input
            id="share-url"
            readOnly
            value={url}
            onFocus={(event) => event.currentTarget.select()}
            className="mt-1 w-full rounded-lg border border-parchment bg-white px-3 py-2 text-sm"
          />
        </div>
      )}
    </div>
  )
}
