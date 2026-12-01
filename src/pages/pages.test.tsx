import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '@/api/errors'
import { renderApp } from '@/test/utils'

describe('Home page', () => {
  it('renders every section from the brief', async () => {
    renderApp('/')
    expect(await screen.findByRole('heading', { level: 1, name: 'Discover Your Style. Celebrate Every Occasion.' })).toBeInTheDocument()
    expect(screen.getByText('Explore beautiful sarees, elegant collections and everyday fashion at Sri Tripura.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explore Collections' })).toHaveAttribute('href', '/collections')
    expect(screen.getByRole('link', { name: 'Discover New Arrivals' })).toHaveAttribute('href', '/new-arrivals')

    expect(await screen.findByRole('heading', { name: 'Shop by Category' })).toBeInTheDocument()
    for (const name of ['Traditional Sarees', 'Fancy Sarees', 'Cotton Sarees', 'Silk Sarees', 'Dress Materials', 'Kurtis', 'Jewellery', 'Bangles & Accessories']) {
      expect(await screen.findByRole('link', { name: `Shop ${name}` })).toHaveAttribute('href', expect.stringMatching(/^\/category\//))
    }

    expect(screen.getByRole('tablist', { name: 'Collections' })).toBeInTheDocument()
    const newArrivals = within(await screen.findByRole('list', { name: 'New arrivals' }))
    expect(newArrivals.getAllByText('New Arrival')).toHaveLength(4)
    expect(screen.getByRole('heading', { name: 'Fashion for Every Occasion' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Complete Your Look' })).toBeInTheDocument()
    expect((await screen.findAllByText('Pairs beautifully with')).length).toBe(3)
    expect(screen.getByRole('heading', { name: 'Your Choice Shapes Our Next Collection.' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Visit Our Store' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Get directions' })[0]).toHaveAttribute('href', expect.stringContaining('google.com/maps'))
  })

  it('product cards show code, category, approximate price range, badge and a details link', async () => {
    renderApp('/')
    const list = await screen.findByRole('list', { name: 'New arrivals' })
    const first = within(list).getAllByRole('listitem')[0]
    expect(within(first).getByText('New Arrival')).toBeInTheDocument()
    expect(within(first).getByText(/STS-/)).toBeInTheDocument()
    expect(within(first).getByText(/₹[\d,]+ – ₹[\d,]+/)).toBeInTheDocument()
    expect(within(first).getByRole('link', { name: /view details for/i })).toHaveAttribute('href', expect.stringMatching(/^\/product\/p-/))
    expect(within(first).getByRole('img')).toHaveAttribute('loading', 'lazy')
  })

  it('switches collection tabs with the keyboard', async () => {
    renderApp('/')
    const tabs = await screen.findAllByRole('tab')
    expect(tabs).toHaveLength(4)
    tabs[0].focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true')
    expect(await screen.findByText('Sample ranking')).toBeInTheDocument()
    await userEvent.click(tabs[3])
    expect(await screen.findByRole('link', { name: /festive silks/i })).toBeInTheDocument()
  })

  it('shows an error with a retry control when products cannot load, without hiding the rest of the page', async () => {
    let calls = 0
    renderApp('/', {
      listProducts: async () => {
        calls += 1
        throw new ApiError('network', 'down')
      },
    })
    expect(await screen.findByRole('heading', { level: 1, name: /discover your style/i })).toBeInTheDocument()
    const alerts = await screen.findAllByRole('alert')
    expect(alerts[0]).toHaveTextContent(/could not reach the store service/i)
    const before = calls
    await userEvent.click(within(alerts[0]).getByRole('button', { name: 'Try again' }))
    await waitFor(() => expect(calls).toBeGreaterThan(before))
  })
})

describe('Product details page', () => {
  it('shows the product with an approximate price, code, and enquiry links', async () => {
    renderApp('/product/p-001')
    expect(await screen.findByRole('heading', { level: 1, name: 'Traditional Silk Saree with Zari Border' })).toBeInTheDocument()
    expect(screen.getByText('₹2,000 – ₹3,000')).toBeInTheDocument()
    expect(screen.getByText(/approximate price/i)).toBeInTheDocument()
    expect(screen.getAllByText(/STS-TR-001/).length).toBeGreaterThan(0)

    const whatsapp = screen.getByRole('link', { name: /enquire on whatsapp/i })
    const href = whatsapp.getAttribute('href')!
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/)
    const message = decodeURIComponent(href.split('?text=')[1])
    expect(message).toContain('Traditional Silk Saree with Zari Border')
    expect(message).toContain('STS-TR-001')
    expect(whatsapp).toHaveAttribute('rel', expect.stringContaining('noopener'))
    expect(screen.getByRole('link', { name: /call the store/i })).toHaveAttribute('href', expect.stringMatching(/^tel:\+?\d+$/))
  })

  it('lists administrator-selected related products', async () => {
    renderApp('/product/p-001')
    const related = await screen.findByRole('list', { name: 'Related products' })
    expect(within(related).getByText('Contrast Silk Blouse Material')).toBeInTheDocument()
    expect(within(related).getByText('Temple-Style Necklace Set')).toBeInTheDocument()
    expect(within(related).getByText('Silk Thread Bangle Set')).toBeInTheDocument()
  })

  it('lets the visitor switch between product images', async () => {
    renderApp('/product/p-001')
    await screen.findByRole('heading', { level: 1 })
    const thumbs = screen.getByRole('list', { name: 'Product images' })
    const second = within(thumbs).getByRole('button', { name: 'Show image 2 of 2' })
    await userEvent.click(second)
    expect(second).toHaveAttribute('aria-pressed', 'true')
  })

  it('copies the product link when native sharing is unavailable', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { ...navigator, share: undefined, clipboard: { writeText } })
    renderApp('/product/p-001')
    await userEvent.click(await screen.findByRole('button', { name: /share this product/i }))
    expect(await screen.findByText('Link copied to your clipboard.')).toBeInTheDocument()
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('http'))
    vi.unstubAllGlobals()
  })

  it('shows the link for manual copying when neither sharing nor clipboard exist', async () => {
    vi.stubGlobal('navigator', { ...navigator, share: undefined, clipboard: undefined })
    renderApp('/product/p-001')
    await userEvent.click(await screen.findByRole('button', { name: /share this product/i }))
    expect(await screen.findByLabelText(/copy this link to share/i)).toHaveAttribute('readonly')
    vi.unstubAllGlobals()
  })

  it('uses the native share sheet when available', async () => {
    const share = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { ...navigator, share })
    renderApp('/product/p-001')
    await userEvent.click(await screen.findByRole('button', { name: /share this product/i }))
    expect(share).toHaveBeenCalledWith(expect.objectContaining({ title: 'Traditional Silk Saree with Zari Border' }))
    vi.unstubAllGlobals()
  })

  it('does not reveal unpublished products', async () => {
    renderApp('/product/p-032')
    expect(await screen.findByText('We could not find that product')).toBeInTheDocument()
  })

  it('shows an error with retry for server failures', async () => {
    renderApp('/product/p-001', { getProduct: async () => { throw new ApiError('http', '', 503) } })
    expect(await screen.findByRole('alert')).toHaveTextContent(/having trouble/i)
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
  })
})

describe('Other pages', () => {
  it('category page shows only that category', async () => {
    renderApp('/category/cotton-sarees')
    expect(await screen.findByRole('heading', { level: 1, name: 'Cotton Sarees' })).toBeInTheDocument()
    expect(await screen.findByText('Showing 3 products')).toBeInTheDocument()
  })

  it('unknown category shows a friendly message', async () => {
    renderApp('/category/unicorns')
    expect(await screen.findByText('We could not find that category')).toBeInTheDocument()
  })

  it('new arrivals page lists only new arrivals', async () => {
    renderApp('/new-arrivals')
    expect(await screen.findByRole('heading', { level: 1, name: 'Exclusive Preview' })).toBeInTheDocument()
    const list = await screen.findByRole('list', { name: 'Products' })
    expect(within(list).getAllByText('New Arrival').length).toBe(within(list).getAllByRole('listitem').length)
  })

  it('collection page shows the products in the collection', async () => {
    renderApp('/collections/bridal-edit')
    expect(await screen.findByRole('heading', { level: 1, name: 'The Bridal Edit' })).toBeInTheDocument()
    expect(await screen.findByText('Bridal Red Saree with Gold Pallu')).toBeInTheDocument()
  })

  it('trending page labels sample rankings clearly', async () => {
    renderApp('/trending')
    expect(await screen.findByRole('heading', { level: 2, name: 'Customer Favourites' })).toBeInTheDocument()
    expect(screen.getAllByText('Sample ranking').length).toBeGreaterThan(0)
  })

  it('festival page shows festival collections', async () => {
    renderApp('/festival')
    expect(await screen.findByRole('heading', { level: 2, name: 'Festive Silks' })).toBeInTheDocument()
  })

  it('inspiration page filters by topic and opens a guide', async () => {
    renderApp('/inspiration')
    expect(await screen.findByRole('heading', { level: 2, name: /drape a silk saree/i })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Wedding fashion' }))
    expect(screen.queryByRole('heading', { level: 2, name: /drape a silk saree/i })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('link', { name: /read wedding fashion for guests and family/i }))
    expect(await screen.findByRole('heading', { level: 1, name: /wedding fashion for guests and family/i })).toBeInTheDocument()
  })

  it('community page offers voting, a face-off and the suggestion form', async () => {
    renderApp('/community')
    expect(await screen.findByRole('heading', { level: 3, name: 'Which saree should we stock more of?' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Which design would you love to see in our store?' })).toBeInTheDocument()
    expect(screen.getByRole('form', { name: 'Suggest our next collection' })).toBeInTheDocument()
    expect(screen.getAllByText(/nothing is saved|not saved/i).length).toBeGreaterThan(0)
  })

  it('contact page has working contact links and a validating enquiry form', async () => {
    renderApp('/contact')
    expect(await screen.findByRole('heading', { level: 1, name: /visit us or get in touch/i })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Get directions' }).every((link) => link.getAttribute('href')!.includes('maps'))).toBe(true)
    expect(screen.getAllByRole('link', { name: /whatsapp/i }).every((link) => link.getAttribute('href')!.includes('wa.me'))).toBe(true)
    await userEvent.click(screen.getByRole('button', { name: 'Send enquiry' }))
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument()
    expect(screen.getByText(/valid 10-digit|phone number/i)).toBeInTheDocument()
  })

  it('legal pages render', async () => {
    renderApp('/privacy')
    expect(await screen.findByRole('heading', { level: 1, name: 'Privacy Policy' })).toBeInTheDocument()
  })

  it('terms page says prices are approximate and online ordering is unavailable', async () => {
    renderApp('/terms')
    expect(await screen.findByRole('heading', { level: 1, name: 'Terms and Conditions' })).toBeInTheDocument()
    expect(screen.getByText(/approximate ranges/i)).toBeInTheDocument()
    expect(screen.getByText(/do not currently accept online orders/i)).toBeInTheDocument()
  })
})
