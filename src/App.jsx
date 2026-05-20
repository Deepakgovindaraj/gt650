import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppProviders from './context/AppProviders';
import PlatformLayout from './components/layout/PlatformLayout';
import HomeExperience from './pages/HomeExperience';
import Loader from './components/Loader';

const ExploreRoute = lazy(() => import('./pages/ExploreRoute'));
const AccessoriesPage = lazy(() => import('./pages/AccessoriesPage'));
const CustomizerPage = lazy(() => import('./pages/CustomizerPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const TouringPage = lazy(() => import('./pages/TouringPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));

function PageLoader() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Loader onComplete={() => {}} />
    </div>
  );
}

function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <PlatformLayout>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomeExperience />} />
              <Route path="/explore" element={<ExploreRoute />} />
              <Route path="/accessories" element={<AccessoriesPage />} />
              <Route path="/customizer" element={<CustomizerPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/touring" element={<TouringPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/auth" element={<AuthPage />} />
            </Routes>
          </Suspense>
        </PlatformLayout>
      </BrowserRouter>
    </AppProviders>
  );
}

export default App;
