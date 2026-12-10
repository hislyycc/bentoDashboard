import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/mainLayouts.tsx';

export function AppRouter() {
  const hasCompletedOnboarding = localStorage.genItem('onboarding_done') === 'true';

  return (
    <HashRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path='/' element={hasCompletedOnboarding ? (
            <DashboardPage />
          ) : (
            <Navigate to='/onboarding' replace />
          )}
          <Route path="+" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
} 
