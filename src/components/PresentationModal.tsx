import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  X,
  Award,
  Zap,
  ShieldCheck,
  Dumbbell,
  Smartphone,
  Flame,
  ArrowRight,
  ShoppingBag,
  BarChart3,
  QrCode,
  Building2,
  Check,
  MessageCircle,
} from 'lucide-react';

interface PresentationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (mode?: 'login' | 'register') => void;
}

export const PresentationModal: React.FC<PresentationModalProps> = ({
  isOpen,
  onClose,
  onSelectPlan,
}) => {
  const [contactSubmitted, setContactSubmitted] = useState(false);

  if (!isOpen) return null;

  const projectValuesForGym = [
    {
      icon: Smartphone,
      title: '1. Área do Aluno Digital (Fichas A, B, C no Celular)',
      description:
        'Opção de exibir treinos pela area de membros ou talvez substituir por dicas de alimentação e ou suplementação.',
      impact: 'Aumento direto na retenção e fidelização de alunos',
    },
    {
      icon: QrCode,
      title: '2. Automação de Check-ins Wellhub / Gympass',
      description:
        'Controle de alunos e financeiro, simplificando o controle de valores.',
      impact: 'Agilidade no atendimento e fim de perda de repasses',
    },
    {
      icon: ShoppingBag,
      title: '3. Canal de Vendas com Vitrine de Produtos',
      description:
        'Uma loja virtual de suplementos, vestuário e acessórios integrada para gerar receita recorrente adicional para a Academia Elisio.',
      impact: 'Nova fonte de faturamento mensal para a academia',
    },
    {
      icon: BarChart3,
      title: '4. Painel Exclusivo de Gestão para o Proprietário (Elísio)',
      description:
        'Controle centralizado para cadastrar alunos diretos, gerenciar modalidades, atualizar fichas de treino em segundos e visualizar métricas.',
      impact: 'Gestão 100% sob controle e sem complicação',
    },
    {
      icon: Building2,
      title: '5. Fortalecimento da Marca ElisioFitness',
      description:
        'Design profissional com foto autêntica da estrutura da academia, transmitindo modernidade, credibilidade e autoridade em relação aos concorrentes.',
      impact: 'Posicionamento premium da academia no mercado',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal - Projetado para o Cliente Academia Elisio */}
        <div className="relative p-6 md:p-8 bg-gradient-to-r from-red-600 via-red-700 to-zinc-950 text-white shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-black/30 hover:bg-black/60 text-white transition-colors cursor-pointer"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400 text-black text-xs font-black uppercase tracking-wider mb-3 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-black" /> Proposta do Sistema para a Academia Elisio
          </div>

          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight leading-tight">
            Valor do Projeto para a <span className="text-amber-300">Academia Elisio</span>
          </h2>
          <p className="text-sm md:text-base text-zinc-200 mt-2 max-w-2xl font-medium">
            Apresentação técnica e comercial do software sob medida para transformar a gestão, o atendimento e os resultados financeiros da ElisioFitness.
          </p>
        </div>

        {/* Body Content */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-1">
          {/* Executive Summary */}
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-950 dark:text-amber-200 flex items-start gap-4">
            <Award className="w-8 h-8 text-amber-500 shrink-0 mt-1" />
            <div>
              <h3 className="font-extrabold text-sm md:text-base uppercase tracking-wide">
                Por Que a Academia Elisio Deve Adquirir Este Site?
              </h3>
              <p className="text-xs md:text-sm mt-1 opacity-90 leading-relaxed">                
                Atualmente, contamos com um site institucional simples, mas que já cumpre um papel fundamental: garantir a presença digital da nossa academia e servir como porta de entrada para novas vendas online. Apesar da simplicidade, ele já nos permite estar visíveis na internet e começar a construir uma relação digital com os alunos.
                No momento, utilizamos uma plataforma de publicação gratuita, que atende bem à fase inicial, mas que possui limitações em recursos, personalização e escalabilidade. Por isso, estamos abertos a sugestões, críticas construtivas e propostas de melhoria.
              </p>
            </div>
          </div>

          {/* 5 Pillars of Value for the Gym */}
          <div className="space-y-4">
            <h3 className="text-lg font-black uppercase text-zinc-900 dark:text-white flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
              <Flame className="w-5 h-5 text-red-600" />
              5 Motivos Estratégicos Para Implementar na Academia:
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              {projectValuesForGym.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800 hover:border-red-500/50 transition-all group"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-9 h-9 rounded-xl bg-red-600/10 text-red-600 dark:text-red-400 flex items-center justify-center font-bold shrink-0 group-hover:scale-110 transition-transform">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h4 className="font-extrabold text-xs md:text-sm text-zinc-900 dark:text-white uppercase leading-tight">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3">
                      {item.description}
                    </p>
                    <span className="inline-block text-[10px] font-black text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md uppercase">
                      ✓ {item.impact}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Investment & System Specs Box */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black text-white border border-red-600/40 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="bg-red-600 text-white font-black text-[10px] uppercase px-3 py-1 rounded-full tracking-widest">
                  Projeto Exclusivo ElisioFitness
                </span>
                <span className="text-xs text-amber-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Entrega Pronta com Servidor Incluso
                </span>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
                <div>
                  <h4 className="text-xl md:text-2xl font-black uppercase text-amber-300">
                    Solução Completa Web + App + Servidor Node.js
                  </h4>
                  <p className="text-xs text-zinc-300 mt-1">
                    Desenvolvimento e implantação sob medida para o proprietário Elísio e equipe.
                  </p>
                </div>

                <div className="text-left md:text-right">
                  <span className="text-[10px] text-zinc-400 uppercase tracking-widest block">Licença Vitalícia sem Royaltys</span>
                  <div className="text-xl md:text-2xl font-black text-white mt-0.5">
                    Investimento Único <span className="text-xs font-bold text-amber-400">no Software</span>
                  </div>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-zinc-800 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Fotos autênticas da estrutura ElisioFitness
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Acesso com perfil Administrador e Aluno
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Módulo de Fichas A, B, C e biblioteca de rotinas
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Loja Virtual e catálogo de produtos
                </li>
              </ul>
            </div>
          </div>

          {/* Direct Feedback Notification */}
          {contactSubmitted && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-extrabold text-center animate-in fade-in">
              ✓ Solicitação de contratação do sistema registrada! Em breve entraremos em contato com a gestão da Academia Elisio.
            </div>
          )}
        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 md:p-6 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-3 text-xs font-extrabold uppercase text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer text-center"
          >
            Explorar Demonstração
          </button>

          <button
            onClick={() => {
              setContactSubmitted(true);
              setTimeout(() => {
                onClose();
              }, 2000);
            }}
            className="w-full sm:w-auto px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl text-xs uppercase tracking-wider shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Contratar Este Sistema Para a Academia</span>
          </button>
        </div>
      </div>
    </div>
  );
};
