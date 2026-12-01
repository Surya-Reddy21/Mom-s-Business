import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { CategoriesContext } from '@/hooks/categoriesContext'
import { mockCategories } from '@/mocks/categories'
import { mockProducts } from '@/mocks/products'
import { CatalogueBrowser } from './CatalogueBrowser'

const published = mockProducts.filter((product) => product.status === 'published')
const categoriesValue = {
  categories: mockCategories,
  bySlug: Object.fromEntries(mockCategories.map((category) => [category.slug, category])),
  loading: false,
  error: undefined,
  reload: () => undefined,
}

function Location() {
  const location = useLocation()
  const navigate = useNavigate()
  return (
    <>
      <span data-testid="location">{location.pathname + location.search}</span>
      <button type="button" onClick={() => navigate('/shop?q=pearl')}>
        simulate header search
      </button>
    </>
  )
}

function setup(path = '/shop', lockedCategory?: string) {
  return render(
    <CategoriesContext.Provider value={categoriesValue}>
      <MemoryRouter initialEntries={[path]}>
        <CatalogueBrowser products={published} lockedCategory={lockedCategory} />
        <Location />
      </MemoryRouter>
    </CategoriesContext.Provider>,
  )
}

const count = () => screen.getByRole('status').textContent
const productTitles = () => within(screen.getByRole('list', { name: 'Products' })).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)

describe('CatalogueBrowser', () => {
  it('shows every published product by default', () => {
    setup()
    expect(count()).toBe(`Showing ${published.length} products`)
  })

  it('searches by product name', async () => {
    setup()
    await userEvent.type(screen.getByRole('searchbox', { name: /search by product name or code/i }), 'organza')
    expect(count()).toBe('Showing 1 product')
    expect(productTitles()).toEqual(['Organza Floral Saree'])
  })

  it('searches by product code', async () => {
    setup()
    await userEvent.type(screen.getByRole('searchbox'), 'sts-kg-999')
    expect(screen.getByText('No products match your search')).toBeInTheDocument()
    await userEvent.clear(screen.getByRole('searchbox'))
    await userEvent.type(screen.getByRole('searchbox'), 'STS-JW-003')
    expect(productTitles()).toEqual(['Pearl Choker Set'])
  })

  it('filters by category and writes it to the URL', async () => {
    setup()
    await userEvent.click(screen.getByRole('button', { name: 'Kurtis' }))
    expect(count()).toBe('Showing 3 products')
    expect(screen.getByTestId('location')).toHaveTextContent('/shop?category=kurtis')
    expect(screen.getByRole('button', { name: 'Anarkali' })).toBeInTheDocument()
  })

  it('starts from the category in the URL', () => {
    setup('/shop?category=silk-sarees&price=2000-5000')
    expect(count()).toBe('Showing 3 products')
    expect(screen.getByRole('button', { name: 'Silk Sarees' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('filters by price range', async () => {
    setup()
    await userEvent.selectOptions(screen.getByLabelText('Approximate price'), 'under-500')
    const titles = productTitles()
    expect(titles).toContain('Ankle-Length Cotton Leggings')
    expect(titles).not.toContain('Bridal Red Saree with Gold Pallu')
  })

  it('sorts by price', async () => {
    setup()
    await userEvent.selectOptions(screen.getByLabelText('Sort by'), 'price-asc')
    expect(productTitles()[0]).toBe('Bindi and Hair Accessories Combo')
    await userEvent.selectOptions(screen.getByLabelText('Sort by'), 'price-desc')
    expect(productTitles()[0]).toBe('Bridal Red Saree with Gold Pallu')
  })

  it('defaults to latest arrivals', () => {
    setup()
    expect(productTitles()[0]).toBe('Pearl Choker Set')
  })

  it('offers a way out of an empty result', async () => {
    setup()
    await userEvent.type(screen.getByRole('searchbox'), 'zzzz')
    expect(screen.getByText('No products match your search')).toBeInTheDocument()
    await userEvent.click(screen.getAllByRole('button', { name: 'Clear filters' })[0])
    await waitFor(() => expect(count()).toBe(`Showing ${published.length} products`))
    expect(screen.getByRole('searchbox')).toHaveValue('')
  })

  it('keeps a locked category and hides the category picker', () => {
    setup('/category/kurtis', 'kurtis')
    expect(count()).toBe('Showing 3 products')
    expect(screen.queryByRole('button', { name: 'Silk Sarees' })).not.toBeInTheDocument()
  })

  it('picks up a search that arrives from outside, such as the header search', async () => {
    setup()
    await userEvent.type(screen.getByRole('searchbox'), 'saree')
    await userEvent.click(screen.getByRole('button', { name: 'simulate header search' }))
    await waitFor(() => expect(screen.getByRole('searchbox')).toHaveValue('pearl'))
    expect(productTitles()).toEqual(['Pearl Choker Set'])
  })
})
