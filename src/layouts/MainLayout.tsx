import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { CookieNotice } from '@/components/layout/CookieNotice'
import { useScrollToTop } from '@/hooks/useScrollToTop'

export const MainLayout = () => {
  useScrollToTop()
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-7xl px-3 py-4 sm:px-4">
        <Breadcrumbs />
        <Outlet />
      </main>
      <Footer />
      <CookieNotice />
      <Toaster position="top-right" />
    </div>
  )
}
