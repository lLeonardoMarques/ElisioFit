import React from 'react';
import { X, Code, Image as ImageIcon, Folder, CheckCircle, HelpCircle } from 'lucide-react';

interface VitrineImageGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VitrineImageGuideModal: React.FC<VitrineImageGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl relative text-zinc-900 dark:text-zinc-100 my-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/30">
            <Code className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
              Como Alterar Imagens na Vitrine
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Guia passo a passo para desenvolvedores e administradores
            </p>
          </div>
        </div>

        <div className="space-y-6 text-sm">
          {/* Step 1 */}
          <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-red-600 text-white text-xs font-black flex items-center justify-center">1</span>
              <h3 className="font-extrabold uppercase text-xs text-red-600 dark:text-red-400 flex items-center gap-1.5">
                <Folder className="w-4 h-4" />
                Localização do Arquivo no Código
              </h3>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Todas as informações da vitrine de produtos estão centralizadas no arquivo:
            </p>
            <div className="mt-2 bg-zinc-900 text-emerald-400 p-3 rounded-xl font-mono text-xs overflow-x-auto border border-zinc-800">
              /src/data/products.ts
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-red-600 text-white text-xs font-black flex items-center justify-center">2</span>
              <h3 className="font-extrabold uppercase text-xs text-red-600 dark:text-red-400 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4" />
                Opção A: Fotos Hospedadas no Projeto
              </h3>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed mb-2">
              Coloque as imagens dos seus suplementos ou camisetas na pasta <code className="bg-zinc-200 dark:bg-zinc-700 px-1 py-0.5 rounded text-[11px] font-bold">/public/produtos/</code> do projeto.
            </p>
            <div className="bg-zinc-900 text-zinc-200 p-3 rounded-xl font-mono text-xs overflow-x-auto border border-zinc-800 space-y-1">
              <p className="text-zinc-500">// Exemplo no arquivo /src/data/products.ts:</p>
              <p><span className="text-purple-400">image</span>: <span className="text-amber-300">"/produtos/meu-whey-elisio.jpg"</span>,</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-red-600 text-white text-xs font-black flex items-center justify-center">3</span>
              <h3 className="font-extrabold uppercase text-xs text-red-600 dark:text-red-400 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" />
                Opção B: Links de Imagens Externas (URLs)
              </h3>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed mb-2">
              Você também pode colar links diretos de imagens hospedadas em qualquer servidor web, AWS, S3, Cloudinary ou Unsplash:
            </p>
            <div className="bg-zinc-900 text-zinc-200 p-3 rounded-xl font-mono text-xs overflow-x-auto border border-zinc-800 space-y-1">
              <p className="text-zinc-500">// Exemplo de URL externa:</p>
              <p><span className="text-purple-400">image</span>: <span className="text-amber-300">"https://sua-empresa.com/imagens/creatina-elisio.png"</span>,</p>
            </div>
          </div>

          {/* Code Structure Example */}
          <div className="bg-zinc-950 text-white p-4 rounded-2xl border border-zinc-800 font-mono text-xs">
            <div className="flex items-center justify-between text-zinc-400 mb-2 border-b border-zinc-800 pb-2 text-[11px]">
              <span>Exemplo de Objeto de Produto</span>
              <span className="text-emerald-400 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> TypeScript</span>
            </div>
            <pre className="text-emerald-300 overflow-x-auto text-[11px] leading-relaxed">
{`{
  id: 'prod-001',
  name: '100% Whey Isolate Elisio Red Label',
  category: 'suplementos',
  price: 149.90,
  image: 'INSIRA_O_LINK_DA_SUA_FOTO_AQUI',
  description: 'Whey isolado de alta absorção.',
  inStock: true
}`}
            </pre>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-6 py-2.5 rounded-xl uppercase text-xs"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
