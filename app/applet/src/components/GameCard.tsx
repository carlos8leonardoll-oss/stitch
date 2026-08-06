import React from 'react';
import { Game } from '../types';
import { Star, Monitor, Gamepad, Play, ShoppingCart, Heart } from 'lucide-react';

interface GameCardProps {
  game: Game;
  onSelectGame: (game: Game) => void;
  onAddToCart: (game: Game) => void;
  onToggleWishlist: (gameId: string) => void;
  isWishlisted: boolean;
  onPlayDemo: (game: Game) => void;
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  onSelectGame,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onPlayDemo,
}) => {
  const discount = game.originalPrice && game.originalPrice > game.price
    ? Math.round(((game.originalPrice - game.price) / game.originalPrice) * 100)
    : 0;

  return (
    <div className="bg-[#1b1b1c] rounded border border-[#353535] p-4 flex flex-col justify-between card-hover group transition-all duration-300 relative overflow-hidden">
      
      {/* Top Badges */}
      <div className="flex justify-between items-center absolute top-6 left-6 right-6 z-10 pointer-events-none">
        <div className="flex gap-1.5 pointer-events-auto">
          {game.isHot && (
            <span className="bg-[#e60000] text-white text-[10px] font-label font-bold px-2 py-0.5 rounded shadow">
              HOT
            </span>
          )}
          {game.isNew && (
            <span className="bg-[#202020] border border-[#e60000] text-[#e60000] text-[10px] font-label font-bold px-2 py-0.5 rounded shadow">
              NOVO
            </span>
          )}
          {discount > 0 && (
            <span className="bg-[#00c853] text-black text-[10px] font-label font-extrabold px-2 py-0.5 rounded shadow">
              -{discount}%
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(game.id);
          }}
          className={`p-1.5 rounded-full backdrop-blur-md transition pointer-events-auto ${
            isWishlisted ? 'bg-[#e60000] text-white' : 'bg-black/60 text-white hover:text-[#e60000]'
          }`}
          title="Adicionar aos Favoritos"
        >
          <Heart className="w-3.5 h-3.5 fill-current" />
        </button>
      </div>

      {/* Game Image Banner */}
      <div 
        onClick={() => onSelectGame(game)}
        className="relative bg-cover bg-center w-full h-48 rounded cursor-pointer overflow-hidden group-hover:scale-102 transition-transform duration-500"
        style={{ backgroundImage: `url('${game.image}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b1b1c] via-transparent to-transparent opacity-90"></div>
        
        {/* Play Demo Quick Hover Overlay */}
        {game.hasPlayableDemo && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onPlayDemo(game);
            }}
            className="absolute bottom-3 right-3 bg-[#e60000] text-white text-xs font-label font-bold px-3 py-1.5 rounded flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            JOGAR DEMO
          </button>
        )}
      </div>

      {/* Game Info Details */}
      <div className="mt-3 flex flex-col gap-2 flex-grow">
        <div className="flex justify-between items-start">
          <span className="text-[10px] font-label uppercase text-[#e60000] font-bold tracking-wider">
            {game.category}
          </span>
          <div className="flex items-center gap-1 text-xs text-amber-400 font-bold">
            <Star className="w-3 h-3 fill-amber-400" />
            <span>{game.rating}</span>
            <span className="text-[10px] text-[#e9bcb5]/60 font-normal">({game.reviewsCount})</span>
          </div>
        </div>

        <h3 
          onClick={() => onSelectGame(game)}
          className="font-headline text-xl font-bold text-white uppercase group-hover:text-[#e60000] transition-colors cursor-pointer line-clamp-1"
        >
          {game.title}
        </h3>

        <p className="font-body text-xs text-[#e9bcb5] line-clamp-2">
          {game.description}
        </p>
      </div>

      {/* Footer Price & Action Buttons */}
      <div className="mt-4 pt-3 border-t border-[#353535] flex items-center justify-between">
        <div>
          {game.price === 0 ? (
            <span className="text-sm font-label font-extrabold text-[#00c853]">GRÁTIS</span>
          ) : (
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-display font-extrabold text-white">
                R$ {game.price.toFixed(2)}
              </span>
              {game.originalPrice && (
                <span className="text-xs text-[#e9bcb5]/60 line-through">
                  R$ {game.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onSelectGame(game)}
            className="btn-secondary-leon text-[11px] px-3 py-1.5 rounded"
          >
            Ver Mais
          </button>
          {game.price > 0 ? (
            <button
              onClick={() => onAddToCart(game)}
              className="btn-primary-leon text-[11px] px-3 py-1.5 rounded flex items-center gap-1"
              title="Adicionar ao Carrinho"
            >
              <ShoppingCart className="w-3 h-3" />
            </button>
          ) : (
            <button
              onClick={() => onPlayDemo(game)}
              className="btn-primary-leon text-[11px] px-3 py-1.5 rounded flex items-center gap-1"
            >
              <Play className="w-3 h-3 fill-current" />
              Jogar
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
