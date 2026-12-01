import { createBrowserRouter, Navigate, RouterProvider, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import DiningDetailPage from './pages/DiningDetailPage'
import DiningPage from './pages/DiningPage'
import EventsPage from './pages/EventsPage'
import ExperienceDetailPage from './pages/ExperienceDetailPage'
import ExperiencesPage from './pages/ExperiencesPage'
import GalleryPage from './pages/GalleryPage'
import HomePage from './pages/HomePage'
import LocationPage from './pages/LocationPage'
import OffersPage from './pages/OffersPage'
import SalesPage from './pages/SalesPage'
import StayDetailPage from './pages/StayDetailPage'
import StaysPage from './pages/StaysPage'
import WeddingDetailPage from './pages/WeddingDetailPage'

function StayToVillaRedirect() {
  const { slug } = useParams()
  return <Navigate to={`/villas/${slug}`} replace />
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/villas', element: <StaysPage /> },
      { path: '/villas/:slug', element: <StayDetailPage /> },
      { path: '/stays', element: <Navigate to="/villas" replace /> },
      { path: '/stays/:slug', element: <StayToVillaRedirect /> },
      { path: '/dining', element: <DiningPage /> },
      { path: '/dining/:slug', element: <DiningDetailPage /> },
      { path: '/experiences', element: <ExperiencesPage /> },
      { path: '/experiences/:slug', element: <ExperienceDetailPage /> },
      { path: '/events', element: <EventsPage /> },
      { path: '/events/:slug', element: <WeddingDetailPage /> },
      { path: '/offers', element: <OffersPage /> },
      { path: '/gallery', element: <GalleryPage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/location', element: <LocationPage /> },
      { path: '/faq', element: <Navigate to="/contact#faq" replace /> },
      { path: '/villas-for-sale', element: <SalesPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '*', element: <HomePage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
