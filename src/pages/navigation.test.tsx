import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from '@/test/utils'

describe('navigation', () => {
  it('shows the brand, every main link and a search button in the header', async () => {
    renderApp('/')
    const nav = screen.getAllByRole('navigation', { name: 'Main' })[0]
    for (const label of ['Home', 'Shop', 'New Arrivals', 'Collections', 'Community', 'About', 'Contact']) {
      expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: /sri tripura sarees and fancy collection - home/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /search products/i })).toBeInTheDocument()
    expect(await screen.findByRole('heading', { level: 1, name: /discover your style/i })).toBeInTheDocument()
  })

  it('navigates between pages from the header', async () => {
    renderApp('/')
    const nav = screen.getAllByRole('navigation', { name: 'Main' })[0]
    await userEvent.click(within(nav).getByRole('link', { name: 'About' }))
    expect(await screen.findByRole('heading', { level: 1, name: /sri tripura sarees and fancy collection/i })).toBeInTheDocument()
    await userEvent.click(within(nav).getByRole('link', { name: 'Contact' }))
    expect(await screen.findByRole('heading', { level: 1, name: /visit us or get in touch/i })).toBeInTheDocument()
  })

  it('opens an accessible mobile drawer, navigates and closes it', async () => {
    renderApp('/')
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    const drawer = screen.getByRole('dialog', { name: 'Main menu' })
    expect(drawer).toHaveAttribute('aria-modal', 'true')
    expect(within(drawer).getByRole('button', { name: 'Close menu' })).toHaveFocus()
    await userEvent.click(within(drawer).getByRole('link', { name: 'Shop' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(await screen.findByRole('heading', { level: 1, name: 'Our Collection' })).toBeInTheDocument()
  })

  it('closes the drawer with Escape and returns focus to the menu button', async () => {
    renderApp('/')
    const opener = screen.getByRole('button', { name: 'Open menu' })
    await userEvent.click(opener)
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(opener).toHaveFocus()
  })

  it('keeps keyboard focus inside the open drawer', async () => {
    renderApp('/')
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    const drawer = screen.getByRole('dialog')
    for (let i = 0; i < 25; i++) {
      await userEvent.tab()
      expect(drawer).toContainElement(document.activeElement as HTMLElement)
    }
  })

  it('searches from the header and lands on filtered results', async () => {
    renderApp('/')
    await userEvent.click(screen.getByRole('button', { name: /search products/i }))
    await userEvent.type(screen.getByRole('searchbox', { name: /search by product name or code/i }), 'STS-KU-002{Enter}')
    expect(await screen.findByRole('heading', { level: 1, name: 'Our Collection' })).toBeInTheDocument()
    expect(await screen.findByText('Showing 1 product')).toBeInTheDocument()
    expect(screen.getByText('Anarkali Festive Kurti')).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: /search by product name or code/i })).toHaveValue('STS-KU-002')
  })

  it('home category tiles open the matching catalogue page', async () => {
    renderApp('/')
    await userEvent.click(await screen.findByRole('link', { name: 'Shop Silk Sarees' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Silk Sarees' })).toBeInTheDocument()
    expect(await screen.findByText('Showing 3 products')).toBeInTheDocument()
  })

  it('shows a helpful page for unknown routes', async () => {
    renderApp('/nothing-here')
    expect(await screen.findByText('We could not find that page')).toBeInTheDocument()
  })
})
