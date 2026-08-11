import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { X, User, Lock, Mail, CheckCircle, UserPlus, LogIn, AlertCircle, Phone } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, initialMode = 'login' }) => {
  const { currentUser, loginUser, registerUser, logout, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(initialMode);

  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialMode);
      setMessage(null);
    }
  }, [isOpen, initialMode]);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regPhone, setRegPhone] = useState(''); // 🔥 NOVO: Telefone
  const [regRole, setRegRole] = useState<UserRole>('student_direct');
  const [regPlan, setRegPlan] = useState('Plano VIP Anual');

  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) {
      setMessage({ type: 'error', text: 'Informe seu e-mail para entrar.' });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    const result = await loginUser(loginEmail, loginPassword);
    setIsSubmitting(false);

    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      setTimeout(() => {
        setMessage(null);
        onClose();
      }, 700);
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) {
      setMessage({ type: 'error', text: 'Preencha nome, e-mail e senha para criar o usuário.' });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    // 🔥 PASSA O TELEFONE NO REGISTRO
    const result = await registerUser(regName, regEmail, regPassword, regRole, regPlan, regPhone);
    setIsSubmitting(false);

    if (result.success) {
      setMessage({ type: 'success', text: 'Novo usuário criado com sucesso!' });
      setTimeout(() => {
        setMessage(null);
        onClose();
      }, 800);
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-md w-full p-6 md:p-8 shadow-2xl relative text-zinc-900 dark:text-zinc-100">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-red-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg shadow-red-600/30">
            <User className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black uppercase tracking-tight">Portal ElisioFitness</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Acesse sua conta ou cadastre um novo perfil de usuário.
          </p>
          {loading && (
            <p className="text-xs text-amber-500 mt-2">🔄 Sincronizando com servidor...</p>
          )}
        </div>

        {/* Current User Logged In Banner */}
        {currentUser && (
          <div className="mb-6 p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-zinc-400 uppercase">Sessão Ativa</p>
              <p className="font-black text-xs text-zinc-900 dark:text-white">{currentUser.name}</p>
              <p className="text-[10px] text-red-600 font-mono font-bold">ID: {currentUser.id}</p>
            </div>
            <button
              onClick={() => { logout(); setMessage({ type: 'success', text: 'Sessão encerrada.' }); }}
              className="px-3 py-1.5 rounded-lg bg-red-600/10 hover:bg-red-600 text-red-600 hover:text-white font-bold text-xs transition-colors"
            >
              Sair
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => { setActiveTab('login'); setMessage(null); }}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase transition-all flex items-center justify-center gap-2 ${
              activeTab === 'login'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <LogIn className="w-4 h-4" /> Entrar
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('register'); setMessage(null); }}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase transition-all flex items-center justify-center gap-2 ${
              activeTab === 'register'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <UserPlus className="w-4 h-4" /> Criar Usuário
          </button>
        </div>

        {/* Status Messages */}
        {message && (
          <div
            className={`mb-4 p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
              message.type === 'success'
                ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-500'
                : 'bg-red-500/10 border border-red-500/30 text-red-500'
            }`}
          >
            {message.type === 'success' ? <CheckCircle className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
            <span>{message.text}</span>
          </div>
        )}

        {/* FORM 1: LOGIN */}
        {activeTab === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase text-zinc-500 block mb-1">E-mail de Acesso</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="email"
                  placeholder="admin@elisiofitness.com.br"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-zinc-500 block mb-1">Senha</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-3 rounded-xl uppercase text-xs tracking-wider shadow-lg shadow-red-600/30 transition-transform active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? 'Autenticando...' : loading ? 'Sincronizando...' : 'Entrar no Sistema'}
            </button>
          </form>
        )}

        {/* FORM 2: REGISTER */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-3">
            <div>
              <label className="text-xs font-bold uppercase text-zinc-500 block mb-1">Nome Completo</label>
              <input
                type="text"
                placeholder="Ex: Gabriel Monteiro"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-zinc-500 block mb-1">E-mail</label>
              <input
                type="email"
                placeholder="gabriel@exemplo.com"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-zinc-500 block mb-1">Senha</label>
              <input
                type="password"
                placeholder="Defina sua senha"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold focus:outline-none focus:border-red-500"
              />
            </div>

            {/* 🔥 NOVO CAMPO: TELEFONE */}
            <div>
              <label className="text-xs font-bold uppercase text-zinc-500 block mb-1">Telefone</label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="tel"
                  placeholder="(11) 99999-9999"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-zinc-500 block mb-1">Tipo de Perfil</label>
              <select
                value={regRole}
                onChange={(e) => setRegRole(e.target.value as UserRole)}
                className="w-full px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold"
              >
                <option value="student_direct">Aluno Direto ElisioFitness</option>
                <option value="student_gympass">Aluno Wellhub / Gympass</option>
                <option value="admin">Administrador / Personal Trainer</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-zinc-500 block mb-1">Plano ou Categoria</label>
              <input
                type="text"
                placeholder="Ex: Plano VIP Anual, Wellhub Gold, etc."
                value={regPlan}
                onChange={(e) => setRegPlan(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-3 rounded-xl uppercase text-xs tracking-wider shadow-lg shadow-red-600/30 transition-transform active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? 'Cadastrando...' : loading ? 'Sincronizando...' : 'Finalizar Cadastro & Entrar'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};