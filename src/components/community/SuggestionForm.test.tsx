import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '@/api/errors'
import { installMockAdapter } from '@/test/utils'
import { SuggestionForm } from './SuggestionForm'

async function fillValid() {
  await userEvent.selectOptions(screen.getByLabelText('Product type'), 'Silk saree')
  await userEvent.type(screen.getByLabelText('Preferred colour'), 'Emerald green')
  await userEvent.type(screen.getByLabelText('Preferred design'), 'Wide gold border')
  await userEvent.selectOptions(screen.getByLabelText('Approximate budget'), '2000-5000')
}

describe('SuggestionForm', () => {
  it('shows a message for each missing required field and does not call the API', async () => {
    const adapter = installMockAdapter()
    const spy = vi.spyOn(adapter, 'submitSuggestion')
    render(<SuggestionForm />)
    await userEvent.click(screen.getByRole('button', { name: 'Send suggestion' }))
    expect(screen.getByText('Please choose a product type.')).toBeInTheDocument()
    expect(screen.getByText('Please tell us a preferred colour.')).toBeInTheDocument()
    expect(screen.getByText('Please describe the design you would like.')).toBeInTheDocument()
    expect(screen.getByText('Please choose an approximate budget.')).toBeInTheDocument()
    expect(spy).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Product type')).toHaveAttribute('aria-invalid', 'true')
  })

  it('submits valid input and says plainly that nothing was saved in demo mode', async () => {
    const adapter = installMockAdapter()
    const spy = vi.spyOn(adapter, 'submitSuggestion')
    render(<SuggestionForm />)
    await fillValid()
    await userEvent.type(screen.getByLabelText(/anything else/i), 'Please stock more pastel shades.')
    await userEvent.click(screen.getByRole('button', { name: 'Send suggestion' }))
    expect(await screen.findByText('Demo mode: nothing was saved')).toBeInTheDocument()
    expect(screen.queryByText('Thank you!')).not.toBeInTheDocument()
    expect(spy).toHaveBeenCalledWith(
      { productType: 'Silk saree', preferredColour: 'Emerald green', preferredDesign: 'Wide gold border', approximateBudget: '2000-5000', message: 'Please stock more pastel shades.' },
      expect.anything(),
    )
  })

  it('thanks the customer only when the backend confirms it saved the suggestion', async () => {
    installMockAdapter({ submitSuggestion: async () => ({ persisted: true, message: 'Your suggestion has been sent to the store.' }) })
    render(<SuggestionForm />)
    await fillValid()
    await userEvent.click(screen.getByRole('button', { name: 'Send suggestion' }))
    expect(await screen.findByText('Thank you!')).toBeInTheDocument()
    expect(screen.getByText('Your suggestion has been sent to the store.')).toBeInTheDocument()
  })

  it('shows a consistent error and keeps the entered values so the customer can retry', async () => {
    let calls = 0
    installMockAdapter({
      submitSuggestion: async () => {
        calls += 1
        if (calls === 1) throw new ApiError('network', 'down')
        return { persisted: true, message: 'Sent.' }
      },
    })
    render(<SuggestionForm />)
    await fillValid()
    await userEvent.click(screen.getByRole('button', { name: 'Send suggestion' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(/could not reach the store service/i)
    expect(screen.getByLabelText('Preferred colour')).toHaveValue('Emerald green')
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByText('Thank you!')).toBeInTheDocument()
  })

  it('disables the button while sending to prevent duplicate submissions', async () => {
    let release: () => void = () => undefined
    installMockAdapter({
      submitSuggestion: () => new Promise((resolve) => (release = () => resolve({ persisted: true, message: 'ok' }))),
    })
    render(<SuggestionForm />)
    await fillValid()
    await userEvent.click(screen.getByRole('button', { name: 'Send suggestion' }))
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled()
    release()
    expect(await screen.findByText('Thank you!')).toBeInTheDocument()
  })

  it('lets the customer start another suggestion', async () => {
    installMockAdapter()
    render(<SuggestionForm />)
    await fillValid()
    await userEvent.click(screen.getByRole('button', { name: 'Send suggestion' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Make another suggestion' }))
    expect(screen.getByLabelText('Preferred colour')).toHaveValue('')
  })
})
