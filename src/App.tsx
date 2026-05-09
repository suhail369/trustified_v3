import { Routes, Route } from 'react-router-dom'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import { PublicLayout } from '@/components/layout/PublicLayout'
import { AdminRoute } from '@/components/admin/AdminRoute'
import { AdminLayout } from '@/components/admin/AdminLayout'

import { HomePage } from '@/pages/HomePage'
import { ResultsPage } from '@/pages/ResultsPage'
import { HowItWorksPage } from '@/pages/HowItWorksPage'
import { ForBrandsPage } from '@/pages/ForBrandsPage'
import { AboutPage } from '@/pages/AboutPage'
import { AppPage } from '@/pages/AppPage'

import { LoginPage } from '@/pages/admin/LoginPage'
import { DashboardPage } from '@/pages/admin/DashboardPage'
import { ProductsPage } from '@/pages/admin/ProductsPage'
import { ProductFormPage } from '@/pages/admin/ProductFormPage'
import { BrandsPage } from '@/pages/admin/BrandsPage'
import { SettingsPage } from '@/pages/admin/SettingsPage'

/* Register GSAP plugins once at app entry */
gsap.registerPlugin(ScrollTrigger, useGSAP)

export function App() {
  return (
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
      </Route>
    </Routes>
  )
}
