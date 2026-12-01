import { Info } from 'lucide-react'
import { config } from '@/config/env'

/** Shown whenever the site runs on built-in sample data, so nothing is mistaken for real. */
export function DemoBanner() {
  if (config.apiMode !== 'mock') return null
  return (
    <div className="bg-ink text-white" role="note">
      <p className="mx-auto flex max-w-7xl items-start gap-2 px-4 py-2 text-xs leading-snug sm:items-center sm:justify-center sm:px-6 sm:text-sm">
        <Info className="mt-0.5 size-4 shrink-0 text-gold-300 sm:mt-0" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Demonstration mode.</strong> Products, prices, imagery and store details are
          illustrative. Votes, suggestions and enquiries are not saved.
        </span>
      </p>
    </div>
  )
}
