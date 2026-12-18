import { lazy, Suspense } from 'react'
import { LinearProgress } from '@mui/material'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { GitHubConnectionProvider } from './context/GitHubConnectionProvider'
import { AppLayout } from './layout/AppLayout'

// Pages are loaded on demand so that heavier dependencies (e.g. Recharts on
// the trends page) are not part of the initial bundle.
const OverviewPage = lazy(() => import('./pages/OverviewPage').then((m) => ({ default: m.OverviewPage })))
const PracticesPage = lazy(() => import('./pages/PracticesPage').then((m) => ({ default: m.PracticesPage })))
const TrendsPage = lazy(() => import('./pages/TrendsPage').then((m) => ({ default: m.TrendsPage })))
const EvidencePage = lazy(() => import('./pages/EvidencePage').then((m) => ({ default: m.EvidencePage })))
const RecommendationsPage = lazy(() =>
  import('./pages/RecommendationsPage').then((m) => ({ default: m.RecommendationsPage })),
)
const SettingsPage = lazy(() => import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })))

function App() {
  return (
    <GitHubConnectionProvider>
      <BrowserRouter>
        <Suspense fallback={<LinearProgress sx={{ position: 'fixed', top: 0, left: 0, right: 0 }} />}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<OverviewPage />} />
              <Route path="practices/:areaId?" element={<PracticesPage />} />
              <Route path="trends" element={<TrendsPage />} />
              <Route path="evidence" element={<EvidencePage />} />
              <Route path="recommendations" element={<RecommendationsPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </GitHubConnectionProvider>
  )
}

export default App
