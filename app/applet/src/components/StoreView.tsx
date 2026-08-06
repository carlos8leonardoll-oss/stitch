import React, { useState } from 'react';
import { Game, CartItem, UserProfile } from '../types';
import { ShoppingBag, Key, Tag, Filter, CheckCircle2, Search, Zap, Gift } from 'lucide-react';

interface StoreViewProps {
  games: Game[];
  onAddToCart: (game: Game) => void;
  onSelectGame: (game: Game) => void;
  user: UserProfile;
  onRedeemKey: (key: string) => void;
}

export const StoreView: React.FC<StoreViewProps> = ({
  games,
  onAddToCart,
  onSelectGame,
  user,
  onRedeemKey
}) => {
  const [redeemInput, setRedeemInput] = useState('');
  const [redeemMessage, setRedeemMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [platformFilter, setPlatformFilter] = useState<string>('ALL');
  const [maxPrice, setMaxPrice] = useState<number>(300);

  const filteredGames = games.filter(game => {
    const matchesPlatform = platformFilter === 'ALL' || game.platforms.includes(platformFilter as any);
    const matchesPrice = game.price <= maxPrice;
    return matchesPlatform && matchesPrice;
  });

  const handleRedeemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!redeemInput.trim()) return;

    if (redeemInput.toUpperCase() === 'LEONVIP' || redeemInput.toUpperCase() === 'LEON100') {
      onRedeemKey(redeemInput.toUpperCase());
      setRedeemMessage({ type: 'success', text: 'Código resgatado com sucesso! R$ 100,00 adicionados ao seu Saldo Leon.' });
      setRedeemInput('');
    } else {
      setRedeemMessage({ type: 'error', text: 'Código inválido ou já utilizado.' });
    }
  };

  return (
    <div className="py-8 px-4 md:px-12 max-w-7xl mx-auto space-y-10">
      
      {/* Store Banner Hero */}
      <div className="relative rounded-lg bg-gradient-to-r from-[#e60000] to-[#2a2a2a] p-8 overflow-hidden shadow-2xl border border-[#e60000]/40 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="z-10 max-w-xl">
          <div className="bg-black/60 text-[#e60000] text-xs font-label font-bold px-3 py-1 rounded inline-block uppercase tracking-widest mb-2 border border-[#e60000]/40">
            OFERTAS DA SEMANA LEON
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
            ATÉ 70% DE DESCONTO EM CHAVES DE JOGOS
          </h2>
          <p className="text-sm text-[#e5e2e1] mt-2">
            Compre keys oficiais com entrega instantânea no seu painel. Saldo promocional disponível!
          </p>
        </div>

        {/* Redeem Key Form Box */}
        <div className="z-10 bg-[#131313]/90 border border-[#353535] p-5 rounded-lg w-full md:w-80 shadow-2xl backdrop-blur-md">
          <h3 className="font-headline text-sm font-bold text-white uppercase flex items-center gap-2 mb-2">
            <Key className="w-4 h-4 text-[#e60000]" /> RESGATAR CÓDIGO
          </h3>
          <p className="text-[11px] text-[#e9bcb5] mb-3">
            Insira o código promocional ou Key de jogo (ex: LEONVIP).
          </p>
          <form onSubmit={handleRedeemSubmit} className="space-y-2">
            <input
              type="text"
              placeholder="EX: LEONVIP"
              value={redeemInput}
              onChange={(e) => setRedeemInput(e.target.value)}
              className="w-full bg-[#1b1b1c] border border-[#353535] rounded p-2 text-xs text-white uppercase font-mono tracking-wider focus:outline-none focus:border-[#e60000]"
            />
            <button
              type="submit"
              className="w-full btn-primary-leon text-xs py-2 rounded font-bold uppercase"
            >
              RESGATAR
            </button>
          </form>

          {redeemMessage && (
            <div className={`mt-2 text-[11px] p-2 rounded ${redeemMessage.type === 'success' ? 'bg-[#00c853]/20 text-[#00c853]' : 'bg-[#e60000]/20 text-[#e60000]'}`}>
              {redeemMessage.text}
            </div>
          )}
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-[#1b1b1c] border border-[#353535] p-4 rounded-lg flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#e60000]" />
          <span className="font-bold text-white uppercase">Plataforma:</span>
          {['ALL', 'PC', 'PS5', 'XBOX', 'CLOUD'].map(platform => (
            <button
              key={platform}
              onClick={() => setPlatformFilter(platform)}
              className={`px-3 py-1 rounded font-label uppercase ${
                platformFilter === platform
                  ? 'bg-[#e60000] text-white font-bold'
                  : 'bg-[#202020] text-[#e9bcb5] hover:text-white'
              }`}
            >
              {platform}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <span className="font-bold text-white uppercase">Preço Máximo:</span>
          <input
            type="range"
            min="0"
            max="300"
            step="10"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="accent-[#e60000] cursor-pointer"
          />
          <span className="font-display font-bold text-[#e60000] min-w-16">
            {maxPrice === 300 ? 'Todos' : `R$ ${maxPrice}`}
          </span>
        </div>
      </div>

      {/* Store Catalog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGames.map(game => (
          <div key={game.id} className="bg-[#1b1b1c] border border-[#353535] rounded-lg overflow-hidden flex flex-col justify-between p-4 card-hover">
            <div>
              <div 
                onClick={() => onSelectGame(game)}
                className="w-full h-44 bg-cover bg-center rounded cursor-pointer relative"
                style={{ backgroundImage: `url('${game.image}')` }}
              >
                <div className="absolute top-2 left-2 bg-black/80 text-[#e60000] text-[10px] font-bold px-2 py-0.5 rounded border border-[#e60000]/40">
                  KEY OFICIAL LEON
                </div>
              </div>

              <div className="mt-3">
                <div className="text-[10px] text-[#e60000] font-bold uppercase">{game.category}</div>
                <h4 className="font-headline text-lg font-bold text-white uppercase mt-0.5 line-clamp-1">{game.title}</h4>
                <p className="text-xs text-[#e9bcb5] line-clamp-2 mt-1">{game.description}</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#353535] flex justify-between items-center">
              <div>
                {game.price === 0 ? (
                  <span className="text-sm font-bold text-[#00c853]">GRÁTIS</span>
                ) : (
                  <span className="text-lg font-display font-bold text-white">R$ {game.price.toFixed(2)}</span>
                )}
              </div>

              <button
                onClick={() => onAddToCart(game)}
                className="btn-primary-leon text-xs px-4 py-2 rounded flex items-center gap-1.5"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                ADICIONAR
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
