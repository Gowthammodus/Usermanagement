
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EndClientUserPage from './pages/EndClientUserPage';
import SIPartnerUserPage from './pages/SIPartnerUserPage';
import ModusUserPage from './pages/ModusUserPage';
import ConsultancyUserPage from './pages/ConsultancyUserPage';
import Layout from './components/Layout';
import { UserProvider } from './context/UserContext';
import { AuthProvider } from './context/AuthContext';
import EndClientListPage from './pages/EndClientListPage';
import SIPartnerListPage from './pages/SIPartnerListPage';
import ModusListPage from './pages/ModusListPage';
import ConsultancyListPage from './pages/ConsultancyListPage';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';

const MainApp: React.FC = () => (
  <Layout>
    <Routes>
      <Route path="/" element={<HomePage />} />
      
      <Route path="/end-client" element={<EndClientListPage />} />
      <Route path="/si-partner" element={<SIPartnerListPage />} />
      <Route path="/modus" element={<ModusListPage />} />
      <Route path="/consultancy" element={<ConsultancyListPage />} />

      <Route path="/create/end-client" element={<EndClientUserPage />} />
      <Route path="/create/si-partner" element={<SIPartnerUserPage />} />
      <Route path="/create/modus" element={<ModusUserPage />} />
      <Route path="/create/consultancy" element={<ConsultancyUserPage />} />
      
      {/* Redirect any unknown protected paths to the home page */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Layout>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <AuthProvider>
        <UserProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <MainApp />
                </ProtectedRoute>
              }
            />
          </Routes>
        </UserProvider>
      </AuthProvider>
    </HashRouter>
  );
};

export default App;
