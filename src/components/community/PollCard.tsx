import { CalendarClock, Check, Vote } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { describeError, submitVote } from '@/api'
import { Button } from '@/components/common/Button'
import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import { Badge } from '@/components/common/ui'
import type { Poll, PollOption, VoteResult } from '@/types'
import { cn } from '@/utils/cn'
import { formatDate, isPast } from '@/utils/format'

type Status = 'idle' | 'submitting' | 'voted' | 'error'

function Results({ poll, chosen }: { poll: Poll; chosen?: string }) {
  const total = poll.totalVotes ?? poll.options.reduce((sum, option) => sum + (option.votes ?? 0), 0)
  return (
    <ul className="mt-6 space-y-3" aria-label="Poll results">
      {poll.options.map((option) => {
        const votes = option.votes ?? 0
        const percent = total > 0 ? Math.round((votes / total) * 100) : 0
        return (
          <li key={option.id}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium text-ink">
                {option.title}
                {chosen === option.id && <span className="ml-2 text-maroon-700">(your pick)</span>}
              </span>
              <span className="text-ink-soft">
                {percent}% <span className="sr-only">of votes, </span>
                <span aria-hidden="true">&middot;</span> {votes} {votes === 1 ? 'vote' : 'votes'}
              </span>
            </div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-parchment" aria-hidden="true">
              <div className={cn('h-full rounded-full', chosen === option.id ? 'bg-maroon-700' : 'bg-gold-400')} style={{ width: `${percent}%` }} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function OptionTile({
  option,
  disabled,
  chosen,
  submitting,
  canVote,
  onVote,
  large,
}: {
  option: PollOption
  disabled: boolean
  chosen: boolean
  submitting: boolean
  canVote: boolean
  onVote: () => void
  large?: boolean
}) {
  return (
    <figure className={cn('flex flex-col overflow-hidden rounded-2xl border bg-white', chosen ? 'border-maroon-700 ring-2 ring-maroon-700/20' : 'border-parchment')}>
      <ResponsiveImage image={option.image} ratio="portrait" sizes={large ? '(min-width: 640px) 40vw, 46vw' : '(min-width: 1024px) 22vw, 46vw'} />
      <figcaption className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="font-display text-lg leading-snug text-maroon-800">{option.title}</p>
          {option.description && <p className="text-sm text-ink-soft">{option.description}</p>}
        </div>
        {canVote && (
          <Button
            variant={chosen ? 'primary' : 'secondary'}
            size="sm"
            className="mt-auto"
            disabled={disabled}
            aria-label={`Vote for ${option.title}`}
            onClick={onVote}
          >
            {chosen && !submitting ? <Check className="size-4" aria-hidden="true" /> : <Vote className="size-4" aria-hidden="true" />}
            {chosen && submitting ? 'Sending\u2026' : chosen ? 'Your vote' : 'Vote'}
          </Button>
        )}
      </figcaption>
    </figure>
  )
}

export function PollCard({ poll: initial }: { poll: Poll }) {
  const [poll, setPoll] = useState(initial)
  const [chosen, setChosen] = useState<string>()
  const [status, setStatus] = useState<Status>('idle')
  const [receipt, setReceipt] = useState<VoteResult>()
  const [failure, setFailure] = useState<string>()
  const controller = useRef<AbortController | undefined>(undefined)

  useEffect(() => () => controller.current?.abort(), [])

  const closed = poll.status === 'closed' || isPast(poll.closesAt)
  const voted = status === 'voted'
  const canVote = !closed && !voted
  const showResults = poll.showResults && (voted || closed)
  const faceOff = poll.kind === 'faceoff'

  async function vote(optionId: string) {
    controller.current?.abort()
    controller.current = new AbortController()
    setChosen(optionId)
    setStatus('submitting')
    setFailure(undefined)
    try {
      const result = await submitVote(poll.id, optionId, controller.current.signal)
      setPoll(result.poll)
      setReceipt(result)
      setStatus('voted')
    } catch (error) {
      setFailure(describeError(error))
      setStatus('error')
    }
  }

  return (
    <article className="rounded-3xl border border-parchment bg-cream p-5 sm:p-8" aria-labelledby={`${poll.id}-question`}>
      <header className="max-w-2xl">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge tone={faceOff ? 'maroon' : 'gold'}>{faceOff ? 'Design face-off' : 'Favourite vote'}</Badge>
          <Badge tone={closed ? 'neutral' : 'leaf'}>
            <CalendarClock className="mr-1 size-3.5" aria-hidden="true" />
            {closed ? 'Poll closed' : poll.closesAt ? `Closes ${formatDate(poll.closesAt)}` : 'Open now'}
          </Badge>
        </div>
        <h3 id={`${poll.id}-question`} className="font-display text-2xl text-maroon-800 sm:text-3xl">
          {poll.question}
        </h3>
        {poll.description && <p className="mt-2 text-ink-soft">{poll.description}</p>}
      </header>

      <div className={cn('mt-6 grid gap-4', faceOff ? 'relative grid-cols-2 sm:gap-8' : 'grid-cols-2 lg:grid-cols-4')}>
        {poll.options.map((option) => (
          <OptionTile
            key={option.id}
            option={option}
            large={faceOff}
            chosen={chosen === option.id}
            canVote={canVote}
            submitting={status === 'submitting'}
            disabled={status === 'submitting'}
            onVote={() => vote(option.id)}
          />
        ))}
        {faceOff && (
          <span
            aria-hidden="true"
            className="absolute top-1/3 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-gold-400 font-display text-lg font-bold text-ink shadow-lg"
          >
            VS
          </span>
        )}
      </div>

      {status === 'error' && failure && (
        <div role="alert" className="mt-5 flex flex-wrap items-center gap-3 rounded-xl bg-maroon-50 p-4 text-sm font-medium text-maroon-800">
          <span>{failure}</span>
          {chosen && (
            <Button size="sm" variant="secondary" onClick={() => vote(chosen)}>
              Try voting again
            </Button>
          )}
        </div>
      )}

      {voted && receipt && (
        <p role="status" className={cn('mt-5 rounded-xl p-4 text-sm font-medium', receipt.persisted ? 'bg-leaf-100 text-leaf-800' : 'bg-gold-100 text-gold-700')}>
          {receipt.persisted ? `Thank you for voting! ${receipt.message}` : receipt.message}
          {!poll.showResults && ' The store will share the results later.'}
        </p>
      )}

      {showResults && <Results poll={poll} chosen={chosen} />}
      {closed && !poll.showResults && <p className="mt-5 text-sm text-ink-soft">This poll has closed. Thank you to everyone who voted.</p>}
    </article>
  )
}
