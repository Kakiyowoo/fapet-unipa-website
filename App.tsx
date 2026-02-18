import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';
import HomePage from './pages/HomePage';
import ProfilPage from './pages/ProfilPage';
import AkademikPage from './pages/AkademikPage';
import FasilitasPage from './pages/FasilitasPage';
import PenelitianPage from './pages/PenelitianPage';
import PerencanaanPage from './pages/PerencanaanPage';
import BeritaPage from './pages/BeritaPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import { useRouter } from './hooks/useRouter';
import { AuthProvider, useAuth } from './contexts/AuthContext';

const AppContent: React.FC = () => {
  const { currentPath } = useRouter();
  const { isAuthenticated } = useAuth();
  const [pageKey, setPageKey] = useState(0);

  useEffect(() => {
    setPageKey(prev => prev + 1);
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  // Admin routes - no Navbar/Footer
  if (currentPath === '/admin') {
    if (isAuthenticated) {
      // Already logged in, redirect to dashboard
      window.location.hash = '#/admin/dashboard';
      return null;
    }
    return <AdminLoginPage />;
  }

  if (currentPath === '/admin/dashboard') {
    if (!isAuthenticated) {
      window.location.hash = '#/admin';
      return null;
    }
    return <AdminDashboardPage />;
  }

  // Public pages
  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/profil':
        return <ProfilPage />;
      case '/akademik':
        return <AkademikPage />;
      case '/fasilitas':
        return <FasilitasPage />;
      case '/penelitian':
        return <PenelitianPage />;
      case '/perencanaan':
        return <PerencanaanPage />;
      case '/berita':
        return <BeritaPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow" key={pageKey}>
        {renderPage()}
      </main>
      <Footer />
      <ChatAssistant />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
