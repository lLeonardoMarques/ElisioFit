import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { downloadBackendServerZip } from '../utils/downloadBackendZip';
import { Sun, Moon, Dumbbell, ShoppingCart, User, ShieldCheck, QrCode, Menu, X, Flame, Download } from 'lucide-react';

interface HeaderProps {
  activeTab: 'inicio' | 'galeria' | 'vitrine' | 'treinos' | 'admin';
  setActiveTab: (tab: 'inicio' | 'galeria' | 'vitrine' | 'treinos' | 'admin') => void;
  openLoginModal: () => void;
  openCartDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  openLoginModal,
  openCartDrawer,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { currentUser, userRole, cartCount } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadServer = async () => {
    setIsDownloading(true);
    try {
      await downloadBackendServerZip();
    } finally {
      setTimeout(() => setIsDownloading(false), 1000);
    }
  };

  const getRoleBadge = () => {
    switch (userRole) {
      case 'admin':
        return <span className="text-[10px] bg-red-600 text-white font-black px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Gestor</span>;
      case 'student_direct':
        return <span className="text-[10px] bg-amber-500 text-black font-black px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1"><Dumbbell className="w-3 h-3" /> Aluno VIP</span>;
      case 'student_gympass':
        return <span className="text-[10px] bg-emerald-600 text-white font-black px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1"><QrCode className="w-3 h-3" /> Wellhub</span>;
      default:
        return <span className="text-[10px] bg-zinc-700 text-zinc-300 font-bold px-2 py-0.5 rounded-full uppercase">Visitante</span>;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-zinc-950/90 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => { setActiveTab('inicio'); setMobileMenuOpen(false); }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-xl md:text-2xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase font-sans">
              ELISIO<span className="text-red-600 dark:text-red-500">FITNESS</span>
            </span>
            <p className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 tracking-widest uppercase -mt-1">
              Academia & Performance
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900 p-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
          <button
            onClick={() => setActiveTab('inicio')}
            className={`px-4 py-2 rounded-lg text-xs md:text-sm font-extrabold uppercase transition-all ${
              activeTab === 'inicio'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400'
            }`}
          >
            Início
          </button>
          <button
            onClick={() => setActiveTab('galeria')}
            className={`px-4 py-2 rounded-lg text-xs md:text-sm font-extrabold uppercase transition-all ${
              activeTab === 'galeria'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400'
            }`}
          >
            Estrutura (13 Fotos)
          </button>
          <button
            onClick={() => setActiveTab('vitrine')}
            className={`px-4 py-2 rounded-lg text-xs md:text-sm font-extrabold uppercase transition-all ${
              activeTab === 'vitrine'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400'
            }`}
          >
            Vitrine (Loja)
          </button>
          {userRole !== 'admin' && (
            <button
              onClick={() => setActiveTab('treinos')}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-extrabold uppercase transition-all flex items-center gap-1.5 ${
                activeTab === 'treinos'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400'
              }`}
            >
              <Dumbbell className="w-4 h-4" />
              Área do Aluno
            </button>
          )}
          {userRole === 'admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-extrabold uppercase transition-all flex items-center gap-1.5 ${
                activeTab === 'admin'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Painel Admin
            </button>
          )}
        </nav>

        {/* Action Controls Right */}
        <div className="flex items-center gap-2.5">
          {/* Download Backend Server Button */}
          <button
            onClick={handleDownloadServer}
            disabled={isDownloading}
            className="hidden sm:flex items-center gap-1.5 bg-zinc-900 dark:bg-zinc-800 hover:bg-emerald-600 dark:hover:bg-emerald-600 text-white px-3 py-2 rounded-xl text-xs font-black uppercase border border-zinc-700 transition-all shadow-md shrink-0"
            title="Baixar código fonte do Servidor Node.js + Express + MongoDB Atlas (.zip)"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400 group-hover:text-white" />
            <span>{isDownloading ? 'Baixando...' : 'Baixar Servidor'}</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400 transition-all shadow-sm"
            title={`Mudar para Tema ${theme === 'dark' ? 'Claro' : 'Escuro'}`}
            aria-label="Alternar Tema"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-zinc-700" />
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={openCartDrawer}
            className="relative p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400 transition-all shadow-sm"
            title="Carrinho de Compras"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Login / User Profile Button - CORRIGIDO */}
          <button
            onClick={openLoginModal}
            className="hidden sm:flex items-center gap-2.5 p-2 pr-3.5 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:bg-red-600 dark:hover:bg-red-600 dark:hover:text-white transition-all shadow-md group"
          >
            {currentUser?.profileImage ? (  // ← MUDOU DE avatar PARA profileImage
              <img src={currentUser.profileImage} alt={currentUser.name} className="w-7 h-7 rounded-lg object-cover ring-2 ring-red-500" />
            ) : (
              <div className="w-7 h-7 rounded-lg bg-red-600 text-white flex items-center justify-center font-bold text-xs">
                <User className="w-4 h-4" />
              </div>
            )}
            <div className="text-left leading-tight">
              <span className="text-xs font-black block truncate max-w-[110px]">
                {currentUser ? currentUser.name.split(' ')[0] : 'Entrar / Criar'}
              </span>
              {getRoleBadge()}
            </div>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-zinc-900 text-white border-b border-zinc-800 p-4 space-y-2 animate-in slide-in-from-top duration-200">
          <button
            onClick={() => { setActiveTab('inicio'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-lg font-bold text-sm uppercase flex items-center justify-between ${
              activeTab === 'inicio' ? 'bg-red-600 text-white' : 'bg-zinc-800/80 text-zinc-200'
            }`}
          >
            Início
          </button>
          <button
            onClick={() => { setActiveTab('galeria'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-lg font-bold text-sm uppercase flex items-center justify-between ${
              activeTab === 'galeria' ? 'bg-red-600 text-white' : 'bg-zinc-800/80 text-zinc-200'
            }`}
          >
            Estrutura (13 Fotos)
          </button>
          <button
            onClick={() => { setActiveTab('vitrine'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-lg font-bold text-sm uppercase flex items-center justify-between ${
              activeTab === 'vitrine' ? 'bg-red-600 text-white' : 'bg-zinc-800/80 text-zinc-200'
            }`}
          >
            Vitrine de Produtos
          </button>
          {userRole !== 'admin' && (
            <button
              onClick={() => { setActiveTab('treinos'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg font-bold text-sm uppercase flex items-center justify-between ${
                activeTab === 'treinos' ? 'bg-red-600 text-white' : 'bg-zinc-800/80 text-zinc-200'
              }`}
            >
              Área de Treino do Aluno
            </button>
          )}
          {userRole === 'admin' && (
            <button
              onClick={() => { setActiveTab('admin'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg font-bold text-sm uppercase flex items-center justify-between ${
                activeTab === 'admin' ? 'bg-red-600 text-white' : 'bg-zinc-800/80 text-zinc-200'
              }`}
            >
              Painel de Gestão Admin
            </button>
          )}

          <div className="pt-2 border-t border-zinc-800 space-y-2">
            <button
              onClick={handleDownloadServer}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-extrabold uppercase text-xs flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Baixar Servidor Backend (.zip)
            </button>
            <button
              onClick={() => { openLoginModal(); setMobileMenuOpen(false); }}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-extrabold uppercase text-xs flex items-center justify-center gap-2"
            >
              <User className="w-4 h-4" />
              {currentUser ? `Perfil: ${currentUser.name}` : 'Acessar Conta / Cadastrar'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};