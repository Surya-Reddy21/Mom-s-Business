import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { listPolls } from '@/api'
import { AsyncView } from '@/components/common/AsyncView'
import { LoadingState } from '@/components/common/States'
import { PageHeader, Section, SectionHeading } from '@/components/common/ui'
import { PollCard } from '@/components/community/PollCard'
import { SuggestionForm } from '@/components/community/SuggestionForm'
import { config } from '@/config/env'
import { useApi } from '@/hooks/useApi'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function Community() {
  usePageMeta('Customer Community', 'Vote for your favourite designs and tell Sri Tripura what to bring next. No sign-up needed.')
  const polls = useApi('polls', (signal) => listPolls(signal))
  const [params] = useSearchParams()
  const section = params.get('section')

  useEffect(() => {
    if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
  }, [section, polls.loading])

  return (
    <>
      <PageHeader eyebrow="Customer community" title="Your Choice Shapes Our Next Collection." description="Vote for the designs you love and tell us what to bring next. No account and no sign-up needed." />

      {config.apiMode === 'mock' && (
        <div className="bg-gold-100">
          <p className="mx-auto max-w-7xl px-4 py-3 text-sm text-gold-700 sm:px-6 lg:px-8">
            <strong>Demonstration mode:</strong> you can try voting and suggestions, but nothing is saved. Votes are counted for this browser session only.
          </p>
        </div>
      )}

      <Section aria-labelledby="vote-title">
        <div id="vote" className="scroll-mt-24" />
        <SectionHeading id="vote-title" eyebrow="Vote" title="Favourite saree voting" description="Choose the designs you would love to see in the store. When voting is connected to the store's backend, each person can vote once per poll." />
        <AsyncView state={polls} loading={<LoadingState label="Loading polls…" />} isEmpty={(data) => data.items.length === 0} emptyTitle="No polls right now" emptyMessage="New polls open regularly. Please check back soon.">
          {(data) => (
            <div className="space-y-8">
              {[...data.items.filter((poll) => poll.status === 'open'), ...data.items.filter((poll) => poll.status === 'closed')].map((poll) => (
                <PollCard key={poll.id} poll={poll} />
              ))}
            </div>
          )}
        </AsyncView>
      </Section>

      <Section tone="parchment" aria-labelledby="suggest-title">
        <div id="suggest" className="scroll-mt-24" />
        <div className="mx-auto max-w-2xl">
          <SectionHeading id="suggest-title" eyebrow="You decide" title="Suggest our next collection" description="Tell us what you would like the store to bring. We read every suggestion." />
          <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-8">
            <SuggestionForm />
          </div>
        </div>
      </Section>

      <Section aria-labelledby="favourites-title">
        <SectionHeading id="favourites-title" eyebrow="Customer favourites" title="See what the community loves" description="Our most-loved designs appear in the trending collections." />
        <Link to="/trending" className="font-semibold text-maroon-700 underline underline-offset-4">
          Explore trending collections
        </Link>
      </Section>
    </>
  )
}
