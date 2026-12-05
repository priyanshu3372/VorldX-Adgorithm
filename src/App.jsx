import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ReactLenis, useLenis } from 'lenis/react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Background from './components/Background'
import ScrollProgressBar from './components/ScrollProgressBar'
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const Pricing = lazy(() => import('./pages/Pricing'))
const Work = lazy(() => import('./pages/Work'))
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const Blog = lazy(() => import('./pages/Blog'))
const Careers = lazy(() => import('./pages/Careers'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToTop() {
  const { pathname } = useLocation()
  const lenis = useLenis()
  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, lenis])
  return null
}

function LegacyPortfolioRedirect() {
  const { slug } = useParams()
  return <Navigate to={slug ? `/portfolio/${slug}` : '/portfolio'} replace />
}

export default function App() {
  const location = useLocation()

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
      <ScrollToTop />
      <ScrollProgressBar />
      <Background />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <Suspense fallback={<div className="route-loading" role="status" aria-live="polite">Loading page…</div>}>
          <Routes location={location} key={location.pathname}>
            <Route path="/"                 element={<Home />} />
            <Route path="/about"            element={<About />} />
            <Route path="/services"         element={<Services />} />
            <Route path="/pricing"          element={<Pricing />} />
            <Route path="/portfolio"        element={<Work />} />
            <Route path="/portfolio/:slug"  element={<CaseStudy />} />
            <Route path="/work"             element={<LegacyPortfolioRedirect />} />
            <Route path="/work/:slug"       element={<LegacyPortfolioRedirect />} />
            <Route path="/blog"             element={<Blog />} />
            <Route path="/careers"          element={<Careers />} />
            <Route path="/contact"          element={<Contact />} />
            <Route path="*"                 element={<NotFound />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
      <Footer />
    </ReactLenis>
  )
}
