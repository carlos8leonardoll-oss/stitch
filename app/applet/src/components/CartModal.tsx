import React, { useState } from 'react';
import { Game, CartItem, UserProfile } from '../types';
import { X, Trash2, ShoppingBag, CheckCircle, Key, CreditCard, Sparkles } from 'lucide-react';

interface CartModalProps {
  cart: CartItem[];
  onClose: () => void;
  onRemoveFromCart: (index: number) => void;
  onClearCart: () => void;
  user: UserProfile;
  onCheckoutSuccess: (purchasedGames: Game[], totalSpent: number) => void;
}

export const CartModal: React.FC<CartModalProps> = ({
  cart,
  onClose,
  onRemoveFromCart,
  onClearCart,
  user,
  onCheckoutSuccess,
}) => {
  const [coupon, setCoupon] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [purchaseComplete, setPurchaseComplete] = useState(false);
  const [generatedKeys, setGeneratedKeys] = useState<{ gameTitle: string; key: string }[]>([]);

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.toUpperCase() === 'LEON10') {
      setDiscountPercent(10);
      setCouponApplied(true);
    } else if (coupon.toUpperCase() === 'LEON20') {
      setDiscountPercent(20);
      setCouponApplied(true);
    }
  };

  const handleCheckout = () => {
    if (user.walletBalance < finalTotal) {
      alert(`Saldo insuficiente na Carteira Leon! Você possui R$ ${user.walletBalance.toFixed(2)} e o total é R$ ${finalTotal.toFixed(2)}. Resgate uma chave na Store ou adicione saldo.`);
      return;
    }

    // Generate keys
    const keys = cart.map(item => ({
      gameTitle: item.game.title,
      key: `LEON-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-2024`
    }));

    setGeneratedKeys(keys);
    setPurchaseComplete(true);
    onCheckoutSuccess(cart.map(i => i.game), finalTotal);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-[#1b1b1c] border border-[#353535] rounded-lg shadow-2xl p-6 flex flex-col max-h-[85vh]">
        
        {/* Close Modal */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-[#131313] hover:bg-[#e60000] text-white rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-headline text-2xl font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <ShoppingBag className="w-6 h-6 text-[#e60000]" /> Carrinho de Compras
        </h3>

        {purchaseComplete ? (
          <div className="bg-[#131313] border border-[#00c853] p-6 rounded-lg text-center space-y-4 my-auto">
            <CheckCircle className="w-12 h-12 text-[#00c853] mx-auto animate-bounce" />
            <h4 className="font-display text-2xl font-bold text-white uppercase">COMPRA REALIZADA COM SUCESSO!</h4>
            <p className="text-xs text-[#e9bcb5]">Seus jogos foram adicionados à sua biblioteca Leon Games.</p>
            
            {/* Generated Keys Box */}
            <div className="bg-[#202020] border border-[#353535] p-4 rounded text-left space-y-2">
              <span className="font-label text-xs uppercase text-[#e60000] font-bold">Chaves de Ativação Geradas:</span>
              {generatedKeys.map((k, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs bg-[#131313] p-2 rounded border border-[#353535]">
                  <span className="font-bold text-white">{k.gameTitle}:</span>
                  <span className="font-mono text-[#00c853] font-bold">{k.key}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                onClearCart();
                onClose();
              }}
              className="btn-primary-leon text-xs px-6 py-2.5 rounded uppercase font-bold w-full"
            >
              FECHAR E APROVEITAR JOGOS
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="text-center py-12 text-[#e9bcb5] space-y-3">
            <ShoppingBag className="w-12 h-12 text-[#353535] mx-auto" />
            <p className="text-sm">Seu carrinho está vazio.</p>
            <button onClick={onClose} className="btn-secondary-leon text-xs px-4 py-2 rounded">
              Explorar Jogos
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto space-y-3 my-2 pr-1">
              {cart.map((item, index) => (
                <div key={index} className="bg-[#202020] border border-[#353535] p-3 rounded flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={item.game.image} alt={item.game.title} className="w-12 h-12 object-cover rounded border border-[#353535]" />
                    <div>
                      <h4 className="font-bold text-xs text-white uppercase">{item.game.title}</h4>
                      <span className="text-[10px] text-[#e60000]">{item.edition}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-display font-bold text-sm text-white">R$ {item.price.toFixed(2)}</span>
                    <button
                      onClick={() => onRemoveFromCart(index)}
                      className="text-[#e9bcb5]/60 hover:text-[#e60000] transition p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Coupon input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2 my-3">
              <input
                type="text"
                placeholder="Cupom de desconto (ex: LEON10)"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="flex-grow bg-[#131313] border border-[#353535] rounded p-2 text-xs text-white uppercase focus:outline-none focus:border-[#e60000]"
              />
              <button type="submit" className="btn-secondary-leon text-xs px-4 py-2 rounded">
                Aplicar
              </button>
            </form>

            {couponApplied && (
              <div className="text-[11px] text-[#00c853] mb-2 font-bold">
                ✓ Cupom {coupon.toUpperCase()} aplicado (-{discountPercent}%)
              </div>
            )}

            {/* Price Summary Footer */}
            <div className="pt-3 border-t border-[#353535] space-y-2 text-xs">
              <div className="flex justify-between text-[#e9bcb5]">
                <span>Subtotal:</span>
                <span>R$ {subtotal.toFixed(2)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-[#00c853]">
                  <span>Desconto:</span>
                  <span>-R$ {discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-display font-extrabold text-white pt-1 border-t border-[#353535]">
                <span>Total Final:</span>
                <span className="text-[#e60000]">R$ {finalTotal.toFixed(2)}</span>
              </div>
              <div className="text-[10px] text-[#e9bcb5]/70 flex justify-between">
                <span>Saldo na Carteira Leon:</span>
                <span className={user.walletBalance < finalTotal ? 'text-[#e60000] font-bold' : 'text-[#00c853] font-bold'}>
                  R$ {user.walletBalance.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="mt-4 btn-primary-leon text-xs py-3 rounded uppercase font-bold w-full flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(230,0,0,0.5)]"
            >
              <CreditCard className="w-4 h-4" />
              FINALIZAR COMPRA COM SALDO
            </button>
          </>
        )}

      </div>
    </div>
  );
};
