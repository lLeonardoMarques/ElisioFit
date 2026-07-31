import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Search, Filter, Star, Plus, Check, Code, HelpCircle, Tag, Zap } from 'lucide-react';

interface ProductVitrineProps {
  openCartDrawer: () => void;
  openGuideModal: () => void;
}

export const ProductVitrine: React.FC<ProductVitrineProps> = ({ openCartDrawer, openGuideModal }) => {
  const { addToCart } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [addedItemMap, setAddedItemMap] = useState<Record<string, boolean>>({});

  const categories = [
    { id: 'todos', label: 'Todos os Produtos' },
    { id: 'suplementos', label: 'Suplementos' },
    { id: 'vestuario', label: 'Vestuário' },
    { id: 'acessorios', label: 'Acessórios' },
    { id: 'planos', label: 'Planos & Diárias' }
  ];

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = selectedCategory === 'todos' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setAddedItemMap((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemMap((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <div id="vitrine-loja" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Vitrine Banner */}
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-zinc-950 text-white rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 z-10 max-w-xl text-center md:text-left">
          <span className="bg-black/40 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-amber-300 inline-flex items-center gap-1.5 border border-white/10">
            <Zap className="w-3.5 h-3.5" /> Vitrine Oficial ElisioFitness
          </span>
          <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tight">
            Suplementação & Moda Fitness de Alta Performance
          </h1>
          <p className="text-xs md:text-sm opacity-90 leading-relaxed">
            Produtos selecionados para otimizar seus treinos. Compre online e retire diretamente no balcão da academia ou receba em casa.
          </p>
        </div>

        {/* Developer / Admin Guide Button Trigger */}
        <button
          onClick={openGuideModal}
          className="z-10 bg-black/60 hover:bg-black text-white px-5 py-3 rounded-2xl border border-white/20 text-xs font-black uppercase flex items-center gap-2 backdrop-blur-md transition-all shadow-xl hover:scale-105 shrink-0"
        >
          <Code className="w-4 h-4 text-red-400" />
          <span>Guia: Como Alterar Imagens</span>
        </button>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Buscar suplementos, regatas, galões..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-red-600 transition-colors"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase shrink-0 transition-all ${
                selectedCategory === cat.id
                  ? 'bg-red-600 text-white shadow-md'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400 border border-zinc-200 dark:border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => {
          const isAdded = addedItemMap[product.id];

          return (
            <div
              key={product.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image Frame with Badge */}
                <div className="relative h-56 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60"></div>

                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                      {product.badge}
                    </span>
                  )}

                  <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded-lg text-white text-[10px] font-bold">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span>{product.rating}</span>
                    <span className="text-zinc-400">({product.reviewsCount})</span>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-5 space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-red-600 dark:text-red-400">
                    {product.category}
                  </span>
                  <h3 className="font-black text-sm md:text-base text-zinc-900 dark:text-white line-clamp-2 leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Details highlights */}
                  {product.details && (
                    <div className="pt-2 flex flex-wrap gap-1">
                      {product.details.slice(0, 2).map((det, idx) => (
                        <span key={idx} className="text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded-md">
                          ✓ {det}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Price & Action Footer */}
              <div className="p-5 pt-0 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80 mt-2">
                <div>
                  {product.originalPrice && (
                    <span className="text-[11px] text-zinc-400 line-through block -mb-1 font-bold">
                      R$ {product.originalPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="text-lg font-black text-zinc-900 dark:text-white">
                    R$ {product.price.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={() => handleAddToCart(product)}
                  className={`px-4 py-2.5 rounded-xl font-black text-xs uppercase flex items-center gap-1.5 transition-all shadow-md ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-red-600 hover:bg-red-700 text-white shadow-red-600/20'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" /> Adicionado
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" /> Comprar
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
