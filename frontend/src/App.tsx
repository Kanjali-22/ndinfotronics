import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from './components/layout/MainLayout'
import { ThemeProvider } from './context/ThemeContext'
import { HomePage } from './pages/HomePage'

const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then((module) => ({ default: module.ContactPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })))
const PlaceholderPage = lazy(() =>
  import('./pages/PlaceholderPage').then((module) => ({ default: module.PlaceholderPage })),
)
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then((module) => ({ default: module.PortfolioPage })))
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((module) => ({ default: module.PrivacyPolicyPage })),
)
const ProcessPage = lazy(() => import('./pages/ProcessPage').then((module) => ({ default: module.ProcessPage })))
const QuotePage = lazy(() => import('./pages/QuotePage').then((module) => ({ default: module.QuotePage })))
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((module) => ({ default: module.ServicesPage })))
const TermsPage = lazy(() => import('./pages/TermsPage').then((module) => ({ default: module.TermsPage })))
const WebDevelopmentPage = lazy(() =>
  import('./pages/WebDevelopmentPage').then((module) => ({ default: module.WebDevelopmentPage })),
)

const placeholders = [
  { path: '/services/software-development', title: 'Software Development', description: 'This service detail page is pending and will be developed next.' },
  { path: '/services/ecommerce-development', title: 'E-commerce Development', description: 'This service detail page is pending and will be developed next.' },
  { path: '/services/mobile-app-development', title: 'Mobile App Development', description: 'This service detail page is pending and will be developed next.' },
  { path: '/services/wordpress-development', title: 'WordPress Development', description: 'This service detail page is pending and will be developed next.' },
  { path: '/services/ai-automation', title: 'AI & Automation', description: 'This service detail page is pending and will be developed next.' },
  { path: '/services/digital-marketing', title: 'Digital Marketing', description: 'This service detail page is pending and will be developed next.' },
  { path: '/services/ui-ux-design', title: 'UI/UX Design', description: 'This service detail page is pending and will be developed next.' },
  { path: '/careers', title: 'Careers', description: 'The careers page will be implemented in Phase 4.' },
]

function RouteFallback() {
  return (
    <div className="px-4 py-16 text-center text-sm text-muted dark:text-ndi-muted" role="status">
      Loading page…
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/about"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <AboutPage />
                </Suspense>
              }
            />
            <Route
              path="/portfolio"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <PortfolioPage />
                </Suspense>
              }
            />
            <Route
              path="/process"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <ProcessPage />
                </Suspense>
              }
            />
            <Route
              path="/services"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <ServicesPage />
                </Suspense>
              }
            />
            <Route
              path="/services/web-development"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <WebDevelopmentPage />
                </Suspense>
              }
            />
            <Route
              path="/contact"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <ContactPage />
                </Suspense>
              }
            />
            <Route
              path="/get-a-quote"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <QuotePage />
                </Suspense>
              }
            />
            {placeholders.map((page) => (
              <Route
                key={page.path}
                path={page.path}
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <PlaceholderPage title={page.title} description={page.description} />
                  </Suspense>
                }
              />
            ))}
            <Route
              path="/privacy-policy"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <PrivacyPolicyPage />
                </Suspense>
              }
            />
            <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
            <Route
              path="/terms"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <TermsPage />
                </Suspense>
              }
            />
            <Route
              path="*"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <NotFoundPage />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
