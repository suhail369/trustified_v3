import { lazy, Suspense, type ComponentType } from 'react'
import { Routes, Route } from 'react-router-dom'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import { PublicLayout } from '@/components/layout/PublicLayout'
import { AdminRoute } from '@/components/admin/AdminRoute'
import { AdminLayout } from '@/components/admin/AdminLayout'

const lazyNamed = <T extends ComponentType<object>>(loader: () => Promise<Record<string, ComponentType<object>>>, exportName: string) =>
  lazy(() => loader().then((module) => ({ default: module[exportName] as T })))

const HomePage = lazyNamed(() => import('@/pages/HomePage'), 'HomePage')
const ResultsPage = lazyNamed(() => import('@/pages/ResultsPage'), 'ResultsPage')
const HowItWorksPage = lazyNamed(() => import('@/pages/HowItWorksPage'), 'HowItWorksPage')
const ForBrandsPage = lazyNamed(() => import('@/pages/ForBrandsPage'), 'ForBrandsPage')
const AboutPage = lazyNamed(() => import('@/pages/AboutPage'), 'AboutPage')
const AppPage = lazyNamed(() => import('@/pages/AppPage'), 'AppPage')
const NotFoundPage = lazyNamed(() => import('@/pages/NotFoundPage'), 'NotFoundPage')

const LoginPage = lazyNamed(() => import('@/pages/admin/LoginPage'), 'LoginPage')
const DashboardPage = lazyNamed(() => import('@/pages/admin/DashboardPage'), 'DashboardPage')
const ProductsPage = lazyNamed(() => import('@/pages/admin/ProductsPage'), 'ProductsPage')
const ProductFormPage = lazyNamed(() => import('@/pages/admin/ProductFormPage'), 'ProductFormPage')
const BrandsPage = lazyNamed(() => import('@/pages/admin/BrandsPage'), 'BrandsPage')
const SettingsPage = lazyNamed(() => import('@/pages/admin/SettingsPage'), 'SettingsPage')

/* Register GSAP plugins once at app entry */
gsap.registerPlugin(ScrollTrigger, useGSAP)

export function App() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-bg text-fg grid place-items-center">Loading...</div>}>
      <Routes>
        {/* ── Admin: login (no layout wrapper) ── */}
        <Route path="/admin/login" element={<LoginPage />} />

        {/* ── Admin: auth guard → admin layout ── */}
        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<DashboardPage />} />
            <Route path="/admin/dashboard" element={<DashboardPage />} />
            <Route path="/admin/products" element={<ProductsPage />} />
            <Route path="/admin/products/new" element={<ProductFormPage />} />
            <Route path="/admin/products/:id/edit" element={<ProductFormPage />} />
            <Route path="/admin/brands" element={<BrandsPage />} />
            <Route path="/admin/settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* ── Public: header + footer layout ── */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/results/:slug" element={<ResultsPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/for-brands" element={<ForBrandsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/app" element={<AppPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
