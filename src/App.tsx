import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PublicLayout } from './components/PublicLayout'
import { StoreProvider } from './store/StoreContext'
import { ToastProvider } from './components/Toast'
import { HomePage, ResultPage, WeatherPage } from './pages/public'
import { AdminLogin, AdminShell, RequireAdmin } from './pages/admin/shell'
import { AdminDashboard } from './pages/admin/Dashboard'
import { TournamentsPage } from './pages/admin/TournamentsPage'
import { TournamentEditPage } from './pages/admin/TournamentEditPage'
import { BannersPage } from './pages/admin/BannersPage'
import { WeatherAdminPage } from './pages/admin/WeatherAdminPage'
import { SettingsPage } from './pages/admin/SettingsPage'
import { BansPage } from './pages/admin/BansPage'
import './App.css'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

export default function App() {
  return (
    <StoreProvider>
      <ToastProvider>
        <BrowserRouter basename={basename}>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route index element={<HomePage />} />
              <Route path="result/:id" element={<ResultPage />} />
              <Route path="weather" element={<WeatherPage />} />
            </Route>

            <Route path="admin/login" element={<AdminLogin />} />
            <Route path="admin" element={<RequireAdmin />}>
              <Route element={<AdminShell />}>
                <Route index element={<AdminDashboard />} />
                <Route path="tournaments" element={<TournamentsPage />} />
                <Route path="tournaments/:id" element={<TournamentEditPage />} />
                <Route path="bans" element={<BansPage />} />
                <Route path="banners" element={<BannersPage />} />
                <Route path="weather" element={<WeatherAdminPage />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </StoreProvider>
  )
}
