import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import Home from '@/pages/Home'

const Shop = lazy(() => import('@/pages/Shop'))
const Category = lazy(() => import('@/pages/Category'))
const ProductDetails = lazy(() => import('@/pages/ProductDetails'))
const NewArrivals = lazy(() => import('@/pages/NewArrivals'))
const Collections = lazy(() => import('@/pages/Collections'))
const CollectionDetails = lazy(() => import('@/pages/CollectionDetails'))
const Trending = lazy(() => import('@/pages/Trending'))
const Festival = lazy(() => import('@/pages/Festival'))
const FashionInspiration = lazy(() => import('@/pages/FashionInspiration'))
const InspirationDetails = lazy(() => import('@/pages/InspirationDetails'))
const Community = lazy(() => import('@/pages/Community'))
const About = lazy(() => import('@/pages/About'))
const Contact = lazy(() => import('@/pages/Contact'))
const Privacy = lazy(() => import('@/pages/Privacy'))
const Terms = lazy(() => import('@/pages/Terms'))
const NotFound = lazy(() => import('@/pages/NotFound'))

/** Routes only. The router (HashRouter in production, MemoryRouter in tests) is supplied by the caller. */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="category/:slug" element={<Category />} />
        <Route path="product/:id" element={<ProductDetails />} />
        <Route path="new-arrivals" element={<NewArrivals />} />
        <Route path="collections" element={<Collections />} />
        <Route path="collections/:slug" element={<CollectionDetails />} />
        <Route path="trending" element={<Trending />} />
        <Route path="festival" element={<Festival />} />
        <Route path="inspiration" element={<FashionInspiration />} />
        <Route path="inspiration/:slug" element={<InspirationDetails />} />
        <Route path="community" element={<Community />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
