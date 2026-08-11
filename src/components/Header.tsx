import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { downloadBackendServerZip } from '../utils/downloadBackendZip';
import {
  Sun,
  Moon,
  Dumbbell,
  ShoppingCart,
  User,
  ShieldCheck,
  QrCode,
  Menu,
  X,
  Flame,
  Download,
  LogIn,
  UserPlus,
  LogOut,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

interface HeaderProps {
  activeTab: 'inicio' | 'galeria' | 'vitrine' | 'treinos' | 'admin';
  setActiveTab: (tab: 'inicio' | 'galeria' | 'vitrine' | 'treinos' | 'admin') => void;
  openLoginModal: (mode?: 'login' | 'register') => void;
  openCartDrawer: () => void;
  openPresentationModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  openLoginModal,
  openCartDrawer,
  openPresentationModal,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { currentUser, userRole, logout, cartCount } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const getRoleBadge = () => {
    switch (userRole) {
      case 'admin':
        return (
          <span className="text-[10px] bg-red-600 text-white font-black px-2 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1 shadow-sm shrink-0">
            <ShieldCheck className="w-3 h-3" /> Gestor
          </span>
        );
      case 'student_direct':
        return (
          <span className="text-[10px] bg-amber-500 text-black font-black px-2 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1 shadow-sm shrink-0">
            <Sparkles className="w-3 h-3" /> Aluno VIP
          </span>
        );
      case 'student_gympass':
        return (
          <span className="text-[10px] bg-emerald-600 text-white font-black px-2 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1 shadow-sm shrink-0">
            <QrCode className="w-3 h-3" /> Wellhub
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/95 dark:bg-zinc-950/95 border-b border-zinc-200/80 dark:border-zinc-800/80 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand Logo */}
        <div
          onClick={() => {
            setActiveTab('inicio');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-red-600 via-red-600 to-red-800 flex items-center justify-center text-white shadow-lg shadow-red-600/25 group-hover:scale-105 transition-transform duration-200 shrink-0">
            <Flame className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
          </div>
          <div className="shrink-0">
            <span className="text-lg sm:text-xl md:text-2xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase font-sans leading-none block">
              ELISIO<span className="text-red-600 dark:text-red-500">FITNESS</span>
            </span>
            <p className="text-[8px] sm:text-[9px] font-extrabold text-zinc-500 dark:text-zinc-400 tracking-widest uppercase mt-0.5">
              Academia & Performance
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-zinc-100/80 dark:bg-zinc-900/80 p-1 sm:p-1.5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-inner shrink-0">
          <button
            onClick={() => setActiveTab('inicio')}
            className={`px-3 py-1.5 xl:px-4 xl:py-2 rounded-xl text-xs xl:text-sm font-extrabold uppercase transition-all duration-200 whitespace-nowrap shrink-0 ${
              activeTab === 'inicio'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
            }`}
          >
            Início
          </button>
          
          <button
            onClick={() => setActiveTab('galeria')}
            className={`px-3 py-1.5 xl:px-4 xl:py-2 rounded-xl text-xs xl:text-sm font-extrabold uppercase transition-all duration-200 whitespace-nowrap shrink-0 ${
              activeTab === 'galeria'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
            }`}
          >
            Estrutura
          </button>

          <button
            onClick={() => setActiveTab('vitrine')}
            className={`px-3 py-1.5 xl:px-4 xl:py-2 rounded-xl text-xs xl:text-sm font-extrabold uppercase transition-all duration-200 whitespace-nowrap shrink-0 ${
              activeTab === 'vitrine'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
            }`}
          >
            Vitrine & Loja
          </button>

          {/* Student Area tab - ONLY VISIBLE WHEN LOGGED IN AS STUDENT */}
          {currentUser && userRole !== 'admin' && (
            <button
              onClick={() => setActiveTab('treinos')}
              className={`px-3 py-1.5 xl:px-4 xl:py-2 rounded-xl text-xs xl:text-sm font-extrabold uppercase transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'treinos'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <Dumbbell className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-amber-400" />
              <span>Área do Aluno</span>
            </button>
          )}

          {/* Admin Area tab - ONLY VISIBLE WHEN LOGGED IN AS ADMIN */}
          {currentUser && userRole === 'admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-3 py-1.5 xl:px-4 xl:py-2 rounded-xl text-xs xl:text-sm font-extrabold uppercase transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'admin'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400" />
              <span>Painel Admin</span>
            </button>
          )}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 xl:gap-2.5 shrink-0">

          {/* Apresentação do Projeto para a Academia Elisio */}
          <button
            onClick={openPresentationModal}
            className="hidden xl:flex items-center gap-1.5 bg-gradient-to-r from-amber-500 via-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-black px-3 py-2 xl:px-3.5 xl:py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md shadow-amber-500/20 transition-all active:scale-95 cursor-pointer shrink-0 border border-amber-400/50"
            title="Apresentação Oficial do Sistema & Valor do Projeto para a Academia Elisio"
          >
            <Sparkles className="w-4 h-4 text-black animate-spin" style={{ animationDuration: '6s' }} />
            <span>Valor do Projeto</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 sm:p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400 transition-all shadow-xs cursor-pointer shrink-0"
            title={`Mudar para Tema ${theme === 'dark' ? 'Claro' : 'Escuro'}`}
            aria-label="Alternar Tema"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-700" />
            )}
          </button>

          {/* Shopping Cart Button */}
          <button
            onClick={openCartDrawer}
            className="relative p-2 sm:p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400 transition-all shadow-xs cursor-pointer shrink-0"
            title="Carrinho de Compras"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center animate-bounce shadow-md">
                {cartCount}
              </span>
            )}
          </button>

          {/* AUTHENTICATION ACTION AREA */}
          {!currentUser ? (
            /* Visitor State: Professional Login & Register Buttons */
            <div className="hidden sm:flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                onClick={() => openLoginModal('login')}
                className="flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-red-500/50 dark:hover:border-red-500/50 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 hover:text-red-600 dark:hover:text-red-400 text-xs font-black uppercase transition-all shadow-xs cursor-pointer shrink-0"
              >
                <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400" />
                <span>Entrar</span>
              </button>

              <button
                onClick={() => openLoginModal('register')}
                className="flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase transition-all shadow-md shadow-red-600/20 cursor-pointer shrink-0"
              >
                <UserPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Cadastrar</span>
              </button>
            </div>
          ) : (
            /* Logged In State: User Profile Menu */
            <div className="relative hidden sm:block shrink-0">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1.5 pr-2.5 sm:pr-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-red-500/50 transition-all cursor-pointer shrink-0"
              >
                <div className="relative shrink-0">
                  {currentUser.profileImage ? (
                    <img
                      src={currentUser.profileImage}
                      alt={currentUser.name}
                      className="w-8 h-8 rounded-lg object-cover ring-2 ring-red-500"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-red-700 text-white flex items-center justify-center font-black text-xs shadow-sm">
                      {currentUser.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-zinc-900 rounded-full"></span>
                </div>
                <div className="text-left leading-tight hidden md:block max-w-[90px] xl:max-w-[130px]">
                  <span className="text-xs font-black text-zinc-900 dark:text-white block truncate">
                    {currentUser.name.split(' ')[0]}
                  </span>
                  <div className="mt-0.5">{getRoleBadge()}</div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              </button>

              {/* Backdrop & User Dropdown Menu */}
              {userDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setUserDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="p-2.5 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl border border-zinc-100 dark:border-zinc-800 mb-2">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-black text-zinc-900 dark:text-white truncate">
                          {currentUser.name}
                        </p>
                        {getRoleBadge()}
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                        {currentUser.email}
                      </p>
                      <div className="mt-2 pt-2 border-t border-zinc-200/60 dark:border-zinc-700/60 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                        <span>Matrícula:</span>
                        <span className="font-bold text-zinc-700 dark:text-zinc-300">
                          #{currentUser.matriculaNumber || 'VIP-001'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      {userRole === 'admin' ? (
                        <button
                          onClick={() => {
                            setActiveTab('admin');
                            setUserDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2.5 transition-colors ${
                            activeTab === 'admin'
                              ? 'bg-red-600 text-white'
                              : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                          }`}
                        >
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                          <span>Painel de Gestão Admin</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setActiveTab('treinos');
                            setUserDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2.5 transition-colors ${
                            activeTab === 'treinos'
                              ? 'bg-red-600 text-white'
                              : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                          }`}
                        >
                          <Dumbbell className="w-4 h-4 text-amber-400" />
                          <span>Meus Treinos & Ficha Digital</span>
                        </button>
                      )}

                      <button
                        onClick={() => {
                          setActiveTab('vitrine');
                          setUserDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2.5 transition-colors ${
                          activeTab === 'vitrine'
                            ? 'bg-red-600 text-white'
                            : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                        }`}
                      >
                        <ShoppingCart className="w-4 h-4 text-red-500" />
                        <span>Loja de Suplementos</span>
                      </button>

                      <button
                        onClick={() => {
                          openPresentationModal();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-extrabold text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 flex items-center gap-2.5 transition-colors"
                      >
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <span>Valor do Projeto Elisio</span>
                      </button>

                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                          setActiveTab('inicio');
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-extrabold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center gap-2.5 transition-colors mt-2 border-t border-zinc-100 dark:border-zinc-800 pt-2"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sair da Conta</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 sm:p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 cursor-pointer shrink-0"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 p-4 space-y-3 animate-in slide-in-from-top-2 duration-200 shadow-2xl">
          {currentUser && (
            <div className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-2 mb-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-black text-zinc-900 dark:text-white">{currentUser.name}</p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">{currentUser.email}</p>
                </div>
                {getRoleBadge()}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-mono text-zinc-400">
                  Matrícula: #{currentUser.matriculaNumber || 'VIP-001'}
                </span>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                    setActiveTab('inicio');
                  }}
                  className="text-red-600 font-extrabold text-xs flex items-center gap-1 hover:underline"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sair
                </button>
              </div>
            </div>
          )}

          <div className="space-y-1">
            <button
              onClick={() => {
                setActiveTab('inicio');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl font-extrabold text-xs uppercase flex items-center justify-between ${
                activeTab === 'inicio'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200'
              }`}
            >
              Início
            </button>

            <button
              onClick={() => {
                setActiveTab('galeria');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl font-extrabold text-xs uppercase flex items-center justify-between ${
                activeTab === 'galeria'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200'
              }`}
            >
              Estrutura
            </button>

            <button
              onClick={() => {
                setActiveTab('vitrine');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl font-extrabold text-xs uppercase flex items-center justify-between ${
                activeTab === 'vitrine'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200'
              }`}
            >
              Vitrine & Loja
            </button>

            {/* Restricted Tabs for Logged Users */}
            {currentUser && userRole !== 'admin' && (
              <button
                onClick={() => {
                  setActiveTab('treinos');
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl font-extrabold text-xs uppercase flex items-center gap-2 ${
                  activeTab === 'treinos'
                    ? 'bg-red-600 text-white shadow-md'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200'
                }`}
              >
                <Dumbbell className="w-4 h-4 text-amber-500" />
                Área do Aluno
              </button>
            )}

            {currentUser && userRole === 'admin' && (
              <button
                onClick={() => {
                  setActiveTab('admin');
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl font-extrabold text-xs uppercase flex items-center gap-2 ${
                  activeTab === 'admin'
                    ? 'bg-red-600 text-white shadow-md'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                Painel Admin
              </button>
            )}
          </div>

          <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
            {!currentUser && (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    openLoginModal('login');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 text-zinc-900 dark:text-white py-3 rounded-xl font-extrabold uppercase text-xs flex items-center justify-center gap-1.5 border border-zinc-200 dark:border-zinc-800"
                >
                  <LogIn className="w-4 h-4" />
                  Entrar
                </button>
                <button
                  onClick={() => {
                    openLoginModal('register');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-extrabold uppercase text-xs flex items-center justify-center gap-1.5 shadow-md"
                >
                  <UserPlus className="w-4 h-4" />
                  Cadastrar
                </button>
              </div>
            )}

            <button
              onClick={() => {
                openPresentationModal();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-black py-3 rounded-xl font-black uppercase text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-black" />
              Apresentação & Valor do Projeto
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
