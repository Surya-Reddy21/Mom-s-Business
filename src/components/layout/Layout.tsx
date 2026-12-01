import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { DemoBanner } from '@/components/common/DemoBanner'
import { LoadingState } from '@/components/common/States'
import { CategoriesProvider } from './CategoriesProvider'
import { Footer } from './Footer'
import { Header } from './Header'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export function Layout() {
  return (
    <CategoriesProvider>
      <div className="flex min-h-screen flex-col">
        {/* A real hash link would change the route, so move focus manually. */}
        <a
          href="#main-content"
          onClick={(event) => {
            event.preventDefault()
            document.getElementById('main-content')?.focus()
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-full focus:bg-maroon-700 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <DemoBanner />
        <Header />
        <ScrollToTop />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          <Suspense fallback={<LoadingState />}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
      </div>
    </CategoriesProvider>
  )
}
