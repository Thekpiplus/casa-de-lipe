import type { ComponentType } from 'react'
import { useParams, type RouteObject } from 'react-router-dom'
import Layout from './components/Layout'
import { Navigate } from './i18n/LocalLink'

function StayToVillaRedirect() {
  const { slug } = useParams()
  return <Navigate to={`/villas/${slug}`} replace />
}

type PageModule = Record<string, unknown> & { default?: ComponentType }

/** Each page is its own chunk; the router loads it before showing the page. */
function page(load: () => Promise<PageModule>, name = 'default'): Pick<RouteObject, 'lazy'> {
  return { lazy: async () => ({ Component: (await load())[name] as ComponentType }) }
}

export const pageLoaders = [
  () => import('./pages/HomePage'),
  () => import('./pages/StaysPage'),
  () => import('./pages/StayDetailPage'),
  () => import('./pages/DiningPage'),
  () => import('./pages/DiningDetailPage'),
  () => import('./pages/ExperiencesPage'),
  () => import('./pages/ExperienceDetailPage'),
  () => import('./pages/EventsPage'),
  () => import('./pages/WeddingDetailPage'),
  () => import('./pages/OffersPage'),
  () => import('./pages/GalleryPage'),
  () => import('./pages/AboutPage'),
  () => import('./pages/LocationPage'),
  () => import('./pages/SalesPage'),
  () => import('./pages/ContactPage'),
  () => import('./pages/LegalPage'),
  () => import('./pages/NotFoundPage'),
] as const

const [
  home,
  stays,
  stayDetail,
  dining,
  diningDetail,
  experiences,
  experienceDetail,
  events,
  weddingDetail,
  offers,
  gallery,
  about,
  location,
  sales,
  contact,
  legal,
  notFound,
] = pageLoaders

const pageRoutes: RouteObject[] = [
  { index: true, ...page(home) },
  { path: 'villas', ...page(stays) },
  { path: 'villas/:slug', ...page(stayDetail) },
  { path: 'stays', element: <Navigate to="/villas" replace /> },
  { path: 'stays/:slug', element: <StayToVillaRedirect /> },
  { path: 'dining', ...page(dining) },
  { path: 'dining/:slug', ...page(diningDetail) },
  { path: 'experiences', ...page(experiences) },
  { path: 'experiences/:slug', ...page(experienceDetail) },
  { path: 'events', ...page(events) },
  { path: 'events/:slug', ...page(weddingDetail) },
  { path: 'offers', ...page(offers) },
  { path: 'gallery', ...page(gallery) },
  { path: 'about', ...page(about) },
  { path: 'location', ...page(location) },
  { path: 'faq', element: <Navigate to="/contact#faq" replace /> },
  { path: 'villas-for-sale', ...page(sales) },
  { path: 'contact', ...page(contact) },
  { path: 'terms', ...page(legal, 'TermsPage') },
  { path: 'privacy', ...page(legal, 'PrivacyPage') },
  { path: '*', ...page(notFound) },
]

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: ['/th', '/zh', '/'].map((path) => ({ path, children: pageRoutes })),
  },
]
