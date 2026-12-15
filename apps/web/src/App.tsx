import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { GitHubConnectionProvider } from './context/GitHubConnectionProvider'
import { AppLayout } from './layout/AppLayout'
import { EvidencePage } from './pages/EvidencePage'
import { OverviewPage } from './pages/OverviewPage'
import { PracticesPage } from './pages/PracticesPage'
import { RecommendationsPage } from './pages/RecommendationsPage'
import { SettingsPage } from './pages/SettingsPage'
import { TrendsPage } from './pages/TrendsPage'

function App() {
  return (
    <GitHubConnectionProvider>
      <BrowserRouter>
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
      </BrowserRouter>
    </GitHubConnectionProvider>
  )
}

export default App
