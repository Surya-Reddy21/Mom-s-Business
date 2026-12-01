import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '@/api/errors'
import { installMockAdapter } from '@/test/utils'
import { mockPolls } from '@/mocks/polls'
import { formatDate } from '@/utils/format'
import { PollCard } from './PollCard'

const open = structuredClone(mockPolls[0])
const faceOff = structuredClone(mockPolls[1])
const closed = structuredClone(mockPolls[2])

const view = (poll: typeof open) =>
  render(
    <MemoryRouter>
      <PollCard poll={poll} />
    </MemoryRouter>,
  )

describe('PollCard', () => {
  it('lists the options with vote buttons and closing information', () => {
    installMockAdapter()
    view(open)
    expect(screen.getByRole('heading', { name: open.question })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /^Vote for/ })).toHaveLength(open.options.length)
    expect(screen.getByText(`Closes ${formatDate(open.closesAt!)}`)).toBeInTheDocument()
    expect(screen.queryByRole('list', { name: 'Poll results' })).not.toBeInTheDocument()
  })

  it('submits a vote, then shows results and an honest demo notice', async () => {
    const adapter = installMockAdapter()
    const spy = vi.spyOn(adapter, 'votePoll')
    view(open)
    await userEvent.click(screen.getByRole('button', { name: 'Vote for Royal Blue Silk' }))
    const notice = await screen.findByText(/demo mode: nothing was sent or saved/i)
    expect(notice).toBeInTheDocument()
    expect(spy).toHaveBeenCalledWith('poll-favourite-saree', 'opt-royal-blue', expect.anything())
    const results = screen.getByRole('list', { name: 'Poll results' })
    expect(within(results).getByText(/your pick/i)).toBeInTheDocument()
    expect(within(results).getByText(/52 votes/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /^Vote for/ })).not.toBeInTheDocument()
  })

  it('works as a two-option face-off', async () => {
    installMockAdapter()
    view(faceOff)
    expect(screen.getByText('Design face-off')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Vote for Pastel Pink Organza' }))
    expect(await screen.findByRole('list', { name: 'Poll results' })).toBeInTheDocument()
  })

  it('does not allow voting on a closed poll but still shows results', () => {
    installMockAdapter()
    view(closed)
    expect(screen.queryByRole('button', { name: /^Vote for/ })).not.toBeInTheDocument()
    expect(screen.getByText('Poll closed')).toBeInTheDocument()
    expect(screen.getByRole('list', { name: 'Poll results' })).toBeInTheDocument()
  })

  it('shows an error with a retry when the vote fails', async () => {
    let calls = 0
    const adapter = installMockAdapter()
    installMockAdapter({
      votePoll: async (...args) => {
        calls += 1
        if (calls === 1) throw new ApiError('timeout', 'slow')
        return adapter.votePoll(...args)
      },
    })
    view(open)
    await userEvent.click(screen.getByRole('button', { name: 'Vote for Teal Everyday Cotton' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(/took too long/i)
    expect(screen.queryByRole('list', { name: 'Poll results' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /try voting again/i }))
    expect(await screen.findByRole('list', { name: 'Poll results' })).toBeInTheDocument()
    expect(calls).toBe(2)
  })

  it('shows a real thank-you only when the backend reports the vote as saved', async () => {
    const adapter = installMockAdapter()
    installMockAdapter({
      votePoll: async (...args) => ({ ...(await adapter.votePoll(...args)), persisted: true, message: 'Your vote has been recorded.' }),
    })
    view(open)
    await userEvent.click(screen.getByRole('button', { name: 'Vote for Royal Blue Silk' }))
    expect(await screen.findByText(/thank you for voting! your vote has been recorded/i)).toBeInTheDocument()
    expect(screen.queryByText(/demo mode/i)).not.toBeInTheDocument()
  })
})
