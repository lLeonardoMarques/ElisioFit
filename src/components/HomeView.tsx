import React from 'react';
import { GymGallerySlider } from './GymGallerySlider';
import { Dumbbell, ShieldCheck, QrCode, ShoppingBag, Flame, Check, Star, ArrowRight, Award, Zap, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HomeViewProps {
  setActiveTab: (tab: 'inicio' | 'galeria' | 'vitrine' | 'treinos' | 'admin') => void;
  openLoginModal: (mode?: 'login' | 'register') => void;
  openPresentationModal: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setActiveTab, openLoginModal, openPresentationModal }) => {
  const { currentUser } = useAuth();

  const handleAccessWorkout = () => {
    if (!currentUser) {
      openLoginModal('login');
    } else {
      setActiveTab('treinos');
    }
  };
  return (
    <div className="space-y-16 py-6">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-zinc-950 text-white border border-zinc-800 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-600/20 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 md:py-24 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/30 text-red-500 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
              <Flame className="w-4 h-4 fill-red-500 animate-pulse" />
              A Melhor Estrutura Fitness da Região
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-none">
              ELEVE SEU TREINO AO <span className="text-red-600 dark:text-red-500">MÁXIMO NÍVEL</span>
            </h1>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              Na <strong>ElisioFitness</strong> você encontra equipamentos profissionais de alta tecnologia, ambiente climatizado, suporte especializado e a comodidade do <strong>Wellhub / Gympass</strong>.
            </p>

            {/* Main Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={openPresentationModal}
                className="w-full sm:w-auto bg-gradient-to-r from-amber-500 via-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-black px-7 py-4 rounded-2xl uppercase text-xs tracking-wider shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer border border-amber-400"
              >
                <Sparkles className="w-4 h-4 text-black" />
                Valor do Projeto (Academia Elisio)
              </button>

              <button
                onClick={handleAccessWorkout}
                className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-black px-7 py-4 rounded-2xl uppercase text-xs tracking-wider shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
              >
                <Dumbbell className="w-4 h-4" /> Meus Treinos
              </button>

              <button
                onClick={() => setActiveTab('vitrine')}
                className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 text-white font-black px-6 py-4 rounded-2xl uppercase text-xs tracking-wider border border-zinc-700 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-red-500" /> Vitrine
              </button>
            </div>

            {/* Wellhub Banner Badge */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-3">
              <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-2">
                <QrCode className="w-4 h-4" /> Aceitamos Gympass / Wellhub (Todas as categorias)
              </span>
            </div>
          </div>

          {/* Hero Feature Visual Card */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl group">
              <img
                src="https://images.totalpass.com/public/1280x720/czM6Ly90cC1pbWFnZS1hZG1pbi1wcm9kL2d5bXMvZzhpMjAzcHB5NzJtOG54M25tZGg1M2s1dWoydDNhYmhzaGhvemlrcGY2eXlibW5vcWN1MHJ0bTFhZ21u"
                alt="Estrutura ElisioFitness"
                className="w-full h-[360px] md:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 text-white flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-red-500 uppercase">Ambiente Climatizado</p>
                  <p className="font-black text-sm md:text-base">Musculação • Cardio • Cross</p>
                </div>
                <button
                  onClick={() => setActiveTab('galeria')}
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-black px-3.5 py-2 rounded-xl uppercase flex items-center gap-1 cursor-pointer"
                >
                  Ver Fotos <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Feature: Replicated 13-Image Gallery Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GymGallerySlider />
      </section>

      {/* Differentials & Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
            Por que escolher a <span className="text-red-600 dark:text-red-500">ElisioFitness</span>?
          </h2>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400">
            Trabalhamos para entregar a melhor experiência em saúde e bem-estar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl space-y-3 shadow-sm hover:border-red-500 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-red-600/10 text-red-600 dark:text-red-500 flex items-center justify-center font-bold">
              <Dumbbell className="w-6 h-6" />
            </div>
            <h3 className="font-black text-base uppercase">Maquinário Importado</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Equipamentos biomecanicamente perfeitos para evitar lesões e focar na hipertrofia real.
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl space-y-3 shadow-sm hover:border-red-500 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <QrCode className="w-6 h-6" />
            </div>
            <h3 className="font-black text-base uppercase">Wellhub / Gympass</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Catraca digital integrada com validação por token em tempo real sem complicações.
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl space-y-3 shadow-sm hover:border-red-500 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-amber-600/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="font-black text-base uppercase">Vitrine de Suplementos</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Loja interna com Whey Isolate, Creatina Creapure, pré-treinos e vestuário de alta tecnologia.
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl space-y-3 shadow-sm hover:border-red-500 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-red-600/10 text-red-600 dark:text-red-500 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-black text-base uppercase">Acompanhamento do Aluno</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Fichas de treino divididas em A, B, C, cronômetro de descanso e controle de cargas no app.
            </p>
          </div>
        </div>
      </section>

      {/* Plans Pricing Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
            Planos & Opções de Acesso
          </h2>
          <p className="text-xs md:text-sm text-zinc-500">
            Escolha a modalidade ideal para o seu perfil ou treine via Gympass / Wellhub.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Direct Monthly */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-3xl space-y-6 shadow-sm relative flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-black uppercase text-zinc-400">Plano Mensal Direto</span>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-zinc-900 dark:text-white">R$ 139</span>
                <span className="text-xs font-bold text-zinc-500">/mês</span>
              </div>
              <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300 font-bold pt-2">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Acesso Musculação e Cardio</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Sem fidelidade de cancelamento</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Aplicativo de Treinos Incluso</li>
              </ul>
            </div>
            <button
              onClick={() => openLoginModal('register')}
              className="w-full bg-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 text-white font-black py-3 rounded-xl uppercase text-xs"
            >
              Matricular-se
            </button>
          </div>

          {/* Annual VIP (Featured) */}
          <div className="bg-gradient-to-b from-zinc-900 to-black text-white p-8 rounded-3xl space-y-6 shadow-2xl relative border-2 border-red-600 flex flex-col justify-between">
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">
              Mais Recomendado
            </span>
            <div className="space-y-4 pt-2">
              <span className="text-xs font-black uppercase text-red-500">Plano VIP Anual</span>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black">R$ 119</span>
                <span className="text-xs font-bold text-zinc-400">/mês</span>
              </div>
              <ul className="space-y-2 text-xs text-zinc-300 font-bold pt-2">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-red-500" /> Acesso ilimitado 7 dias por semana</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-red-500" /> Avaliação Física Bimestral Grátis</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-red-500" /> 10% Desconto na Vitrine de Suplementos</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-red-500" /> Direito a Levar 1 Convidado no Mês</li>
              </ul>
            </div>
            <button
              onClick={() => openLoginModal('register')}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-3.5 rounded-xl uppercase text-xs shadow-lg shadow-red-600/30"
            >
              Quero o Plano VIP
            </button>
          </div>

          {/* Gympass / Wellhub */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-3xl space-y-6 shadow-sm relative flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-black uppercase text-emerald-500">Parceiro Wellhub / Gympass</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-zinc-900 dark:text-white">Todas as Categorias</span>
              </div>
              <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300 font-bold pt-2">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Validação instantânea por Token</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Aceito em todos os horários</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Acesso ao aplicativo ElisioFit</li>
              </ul>
            </div>
            <button
              onClick={() => openLoginModal('register')}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3 rounded-xl uppercase text-xs shadow-lg shadow-emerald-600/20"
            >
              Validar Check-in
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
