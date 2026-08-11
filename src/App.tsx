import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { GymGallerySlider } from './components/GymGallerySlider';
import { ProductVitrine } from './components/ProductVitrine';
import { StudentWorkoutArea } from './components/StudentWorkoutArea';
import { AdminDashboard } from './components/AdminDashboard';
import { LoginModal } from './components/LoginModal';
import { CartDrawer } from './components/CartDrawer';
import { VitrineImageGuideModal } from './components/VitrineImageGuideModal';

type Tab = 'inicio' | 'galeria' | 'vitrine' | 'treinos' | 'admin';

const VALID_TABS: Tab[] = ['inicio', 'galeria', 'vitrine', 'treinos', 'admin'];

function getInitialTab(): Tab {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.replace('#', '') as Tab;
    if (VALID_TABS.includes(hash)) {
      return hash;
    }
    const saved = localStorage.getItem('elisiofitness_active_tab') as Tab;
    if (saved && VALID_TABS.includes(saved)) {
      return saved;
    }
  }
  return 'inicio';
}

function AppContent() {
  const [activeTab, setActiveTabState] = useState<Tab>(getInitialTab);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginMode, setLoginMode] = useState<'login' | 'register'>('login');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const { currentUser, userRole, isFirstAccessOfDay, dismissFirstAccessBanner } = useAuth();

  const handleOpenLoginModal = (mode: 'login' | 'register' = 'login') => {
    setLoginMode(mode);
    setIsLoginOpen(true);
  };

  const setActiveTab = (tab: Tab) => {
    setActiveTabState(tab);
    if (typeof window !== 'undefined') {
      window.location.hash = tab;
      localStorage.setItem('elisiofitness_active_tab', tab);
    }
  };

  // Protect student and admin routes when not logged in
  React.useEffect(() => {
    if (!currentUser) {
      if (activeTab === 'treinos' || activeTab === 'admin') {
        setActiveTab('inicio');
      }
    } else {
      if (userRole === 'admin' && activeTab === 'treinos') {
        setActiveTab('admin');
      } else if (userRole !== 'admin' && activeTab === 'admin') {
        setActiveTab('treinos');
      }
    }
  }, [currentUser, userRole, activeTab]);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const currentHash = window.location.hash.replace('#', '') as Tab;
      if (!VALID_TABS.includes(currentHash)) {
        window.location.hash = activeTab;
      }
      localStorage.setItem('elisiofitness_active_tab', activeTab);
    }

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as Tab;
      if (VALID_TABS.includes(hash)) {
        setActiveTabState(hash);
        localStorage.setItem('elisiofitness_active_tab', hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors font-sans selection:bg-red-600 selection:text-white">
      {/* Navbar Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openLoginModal={handleOpenLoginModal}
        openCartDrawer={() => setIsCartOpen(true)}
      />

      {/* Banner de Primeiro Acesso do Dia */}
      {isFirstAccessOfDay && !currentUser && (
        <div className="bg-gradient-to-r from-red-950 via-zinc-900 to-zinc-950 text-white border-b border-red-600/30 px-4 py-3 shadow-md animate-in fade-in slide-in-from-top duration-300">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs md:text-sm font-medium">
            <div className="flex items-center gap-2 text-center sm:text-left">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
              <span>
                <strong className="font-extrabold text-red-400">Primeiro acesso do dia:</strong> Nenhum usuário conectado por padrão. Faça login ou crie sua conta para acessar os treinos.
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleOpenLoginModal('login')}
                className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white font-black text-xs rounded-lg uppercase tracking-wider transition-all shadow-xs"
              >
                Entrar
              </button>
              <button
                onClick={dismissFirstAccessBanner}
                className="px-2.5 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs rounded-lg transition-colors font-bold"
                title="Fechar aviso"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Tab Content */}
      <main className="flex-1">
        {activeTab === 'inicio' && (
          <HomeView
            setActiveTab={setActiveTab}
            openLoginModal={handleOpenLoginModal}
          />
        )}

        {activeTab === 'galeria' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <GymGallerySlider />
          </div>
        )}

        {activeTab === 'vitrine' && (
          <ProductVitrine
            openCartDrawer={() => setIsCartOpen(true)}
            openGuideModal={() => setIsGuideOpen(true)}
          />
        )}

        {activeTab === 'treinos' && (
          <StudentWorkoutArea openLoginModal={handleOpenLoginModal} />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard openGuideModal={() => setIsGuideOpen(true)} />
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Overlays / Modals */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} initialMode={loginMode} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <VitrineImageGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
