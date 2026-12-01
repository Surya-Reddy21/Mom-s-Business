import { Menu, Search, X } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { BRAND, NAV_ITEMS } from '@/config/site'
import { cn } from '@/utils/cn'
import { LogoMark } from './LogoMark'
import { MobileDrawer } from './MobileDrawer'

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate()

  function submitSearch(event: FormEvent) {
    event.preventDefault()
    const query = searchText.trim()
    navigate(query ? `/shop?q=${encodeURIComponent(query)}` : '/shop')
    setSearchOpen(false)
    setSearchText('')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-parchment bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${BRAND.name} - home`}>
          <LogoMark className="size-10 shrink-0" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-lg font-semibold text-maroon-800">{BRAND.shortName}</span>
            <span className="block truncate text-[0.65rem] font-medium tracking-[0.12em] text-gold-700 uppercase sm:text-xs">
              Sarees and Fancy Collection
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                      isActive ? 'bg-maroon-700 text-white' : 'text-ink hover:bg-maroon-50 hover:text-maroon-700',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen((open) => !open)}
            aria-label={searchOpen ? 'Close search' : 'Search products'}
            aria-expanded={searchOpen}
            aria-controls="site-search"
            className="rounded-full p-2.5 text-ink transition-colors hover:bg-maroon-50"
          >
            {searchOpen ? <X className="size-5" aria-hidden="true" /> : <Search className="size-5" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="rounded-full p-2.5 text-ink transition-colors hover:bg-maroon-50 xl:hidden"
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div id="site-search" className="border-t border-parchment bg-white">
          <form role="search" onSubmit={submitSearch} className="mx-auto flex w-full max-w-7xl gap-2 px-4 py-3 sm:px-6 lg:px-8">
            <label htmlFor="header-search" className="sr-only">
              Search by product name or code
            </label>
            <input
              id="header-search"
              type="search"
              autoFocus
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              onKeyDown={(event) => event.key === 'Escape' && setSearchOpen(false)}
              placeholder="Search by name or product code, e.g. silk saree or STS-TR-001"
              className="min-w-0 flex-1 rounded-full border border-parchment bg-cream px-4 py-2.5 text-sm"
            />
            <button type="submit" className="rounded-full bg-maroon-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-maroon-800">
              Search
            </button>
          </form>
        </div>
      )}

      {drawerOpen && <MobileDrawer onClose={() => setDrawerOpen(false)} />}
    </header>
  )
}
