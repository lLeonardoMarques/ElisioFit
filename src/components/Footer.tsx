import React from 'react';
import { Flame, MapPin, Phone, Clock, Mail, Instagram, Facebook, ShieldCheck, QrCode } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'inicio' | 'galeria' | 'vitrine' | 'treinos' | 'admin') => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-zinc-950 text-white border-t border-zinc-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white shadow-lg">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase font-sans">
                ELISIO<span className="text-red-600">FITNESS</span>
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              O maior e mais bem equipado centro de treinamento da região. Foco total no seu desempenho, saúde e superação diária.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-black px-2.5 py-1 rounded-lg uppercase flex items-center gap-1">
                <QrCode className="w-3.5 h-3.5" /> Parceiro Oficial Wellhub / Gympass
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-red-500 tracking-wider">Navegação</h4>
            <ul className="space-y-2 text-xs font-bold text-zinc-400">
              <li>
                <button onClick={() => setActiveTab('inicio')} className="hover:text-white transition-colors">
                  Início & Destaques
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('galeria')} className="hover:text-white transition-colors">
                  Estrutura da Academia (13 Fotos)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('vitrine')} className="hover:text-white transition-colors">
                  Vitrine de Suplementos & Roupas
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('treinos')} className="hover:text-white transition-colors">
                  Área do Aluno (Fichas e Cargas)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('admin')} className="hover:text-white transition-colors">
                  Acesso Gestor / Admin
                </button>
              </li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-red-500 tracking-wider">Horário de Funcionamento</h4>
            <div className="space-y-2 text-xs text-zinc-400 font-bold">
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-500 shrink-0" />
                <span>Segunda a Sexta: 05h00 às 23h00</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-500 shrink-0" />
                <span>Sábados: 08h00 às 18h00</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-500 shrink-0" />
                <span>Domingos e Feriados: 08h00 às 14h00</span>
              </p>
            </div>
          </div>

          {/* Contact & Location */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-red-500 tracking-wider">Contato & Endereço</h4>
            <div className="space-y-2 text-xs text-zinc-400 font-bold">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                <span>Av. Principal Fitness, 1000 - Centro</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <span>(11) 99887-6655 / (11) 3344-5566</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <span>contato@elisiofitness.com.br</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-bold">
          <p>© {new Date().getFullYear()} Academia ElisioFitness. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="#instagram" className="hover:text-red-500 transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href="#facebook" className="hover:text-red-500 transition-colors"><Facebook className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};
