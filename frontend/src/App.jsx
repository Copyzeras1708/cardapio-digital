import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { AuthProvider } from './contexts/AuthContext'
import { AdminCardapioPage } from './pages/AdminCardapioPage'
import { AdminMesasPage } from './pages/AdminMesasPage'
import { CardapioClientePage } from './pages/CardapioClientePage'
import { FilaPedidosPage } from './pages/FilaPedidosPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { RotaAdmin } from './routes/RotaAdmin'
import { RotaPrivada } from './routes/RotaPrivada'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: true,
      staleTime: 1000 * 30,
    },
  },
})

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Rotas Públicas */}
            <Route path="/" element={<Navigate to="/mesa/1" replace />} />
            <Route path="/mesa/:numero" element={<CardapioClientePage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Rotas Autenticadas (Equipe) */}
            <Route element={<RotaPrivada />}>
              <Route element={<AppLayout />}>
                <Route path="/pedidos" element={<FilaPedidosPage />} />

                {/* Rotas Exclusivas do Administrador */}
                <Route element={<RotaAdmin />}>
                  <Route path="/admin/itens" element={<AdminCardapioPage />} />
                  <Route path="/admin/mesas" element={<AdminMesasPage />} />
                </Route>
              </Route>
            </Route>

            {/* 404 Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
