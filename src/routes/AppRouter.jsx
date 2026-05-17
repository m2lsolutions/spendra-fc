// src/routes/AppRouter.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LoginPage } from '../features/auth/LoginPage'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { AppLayout } from '../components/layout/AppLayout'

/**
 * AppRouter centraliza toda a estrutura de rotas da aplicação.
 * Rotas públicas: /
 * Rotas protegidas (área logada): /dashboard, /transactions, /reports, /settings
 */
export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota pública */}
        <Route path="/" element={<LoginPage />} />

        {/* Rotas protegidas — dentro do AppLayout (com Sidebar) */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          {/* Páginas futuras (placeholders) */}
          <Route
            path="/transactions"
            element={<PlaceholderPage title="Transações" />}
          />
          <Route
            path="/reports"
            element={<PlaceholderPage title="Relatórios" />}
          />
          <Route
            path="/settings"
            element={<PlaceholderPage title="Configurações" />}
          />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

/** Placeholder temporário para páginas ainda não implementadas */
function PlaceholderPage({ title }) {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <p className="text-4xl mb-4">🚧</p>
        <h2 className="text-xl font-semibold text-white mb-2">{title}</h2>
        <p className="text-gray-500 text-sm">Esta página está em construção.</p>
      </div>
    </div>
  )
}
