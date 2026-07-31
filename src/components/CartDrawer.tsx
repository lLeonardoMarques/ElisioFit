import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, CheckCircle2, QrCode, CreditCard, Store } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal, currentUser } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card' | 'balcao'>('pix');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const pixDiscount = paymentMethod === 'pix' ? cartTotal * 0.10 : 0;
  const finalTotal = cartTotal - pixDiscount;

  const handleFinishPurchase = () => {
    setIsSuccess(true);
    setTimeout(() => {
      clearCart();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end animate-in fade-in duration-200">
      <div className="bg-white dark:bg-zinc-900 border-l border-zinc-200 dark:border-zinc-800 w-full max-w-md h-full flex flex-col justify-between p-6 text-zinc-900 dark:text-zinc-100 shadow-2xl overflow-y-auto">
        {/* Drawer Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800 mb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-red-600 dark:text-red-500" />
              <h2 className="text-lg font-black uppercase tracking-tight">Carrinho ElisioFit</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          {cart.length === 0 && !isSuccess ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
              <p className="font-extrabold uppercase text-sm">Seu carrinho está vazio</p>
              <p className="text-xs text-zinc-500 mt-1">Explore os suplementos, camisetas e acessórios da nossa Vitrine!</p>
            </div>
          ) : isSuccess ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-xl animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black uppercase">Pedido Confirmado!</h3>
              <p className="text-xs text-zinc-500">
                Obrigado, {currentUser?.name || 'Aluno'}! Seu pedido foi registrado no balcão e no seu perfil da ElisioFitness.
              </p>
              <button
                onClick={() => { setIsSuccess(false); onClose(); }}
                className="mt-4 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-extrabold px-6 py-2.5 rounded-xl text-xs uppercase"
              >
                Voltar à Loja
              </button>
            </div>
          ) : (
            <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-black truncate">{item.product.name}</p>
                    <p className="text-xs text-red-600 dark:text-red-400 font-extrabold mt-0.5">
                      R$ {item.product.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, -1)}
                        className="p-1 rounded bg-zinc-200 dark:bg-zinc-700 hover:bg-red-600 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold px-1">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, 1)}
                        className="p-1 rounded bg-zinc-200 dark:bg-zinc-700 hover:bg-red-600 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2 text-zinc-400 hover:text-red-600 transition-colors"
                    title="Remover Item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout Controls */}
        {cart.length > 0 && !isSuccess && (
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-4">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-2">Forma de Pagamento</p>
              <div className="grid grid-cols-3 gap-1.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('pix')}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 ${
                    paymentMethod === 'pix' ? 'border-red-600 bg-red-600/10 text-red-600' : 'border-zinc-200 dark:border-zinc-700'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  PIX (-10%)
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 ${
                    paymentMethod === 'card' ? 'border-red-600 bg-red-600/10 text-red-600' : 'border-zinc-200 dark:border-zinc-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  Cartão
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('balcao')}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 ${
                    paymentMethod === 'balcao' ? 'border-red-600 bg-red-600/10 text-red-600' : 'border-zinc-200 dark:border-zinc-700'
                  }`}
                >
                  <Store className="w-4 h-4" />
                  No Balcão
                </button>
              </div>
            </div>

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-500">
                <span>Subtotal</span>
                <span>R$ {cartTotal.toFixed(2)}</span>
              </div>
              {pixDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                  <span>Desconto PIX (10%)</span>
                  <span>- R$ {pixDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-black pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <span>Total Final</span>
                <span className="text-red-600 dark:text-red-500">R$ {finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleFinishPurchase}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-3.5 rounded-2xl uppercase text-xs tracking-wider shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-transform active:scale-95"
            >
              Finalizar Pedido <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
