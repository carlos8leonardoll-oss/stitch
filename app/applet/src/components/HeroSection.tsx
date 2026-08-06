import React from 'react';
import { Play, Flame, Shield, Users, Zap } from 'lucide-react';
import { ASSET_IMAGES } from '../data/games';

interface HeroSectionProps {
  onStartClick: () => void;
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartClick, onExploreClick }) => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center px-4 md:px-12 overflow-hidden border-b border-[#353535]/40">
      
      {/* Background Image & Glowing Overlays */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131313]/60 via-[#131313]/80 to-[#131313] z-10"></div>
        <div 
          className="bg-cover bg-center w-full h-full opacity-40 scale-105 transition-transform duration-1000"
          style={{ backgroundImage: `url('${ASSET_IMAGES.heroBg}')` }}
        ></div>
        {/* Neon Red Accent Blur Gradients */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#e60000]/20 rounded-full blur-[120px] pointer-events-none"></div>
      </div>

      {/* Hero Central Content */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-4xl mx-auto gap-6 pt-12">
        
        {/* Leon Games Lion Box Emblem */}
        <div className="relative group cursor-pointer" onClick={onStartClick}>
          <div className="absolute -inset-1 bg-gradient-to-r from-[#e60000] to-[#ff4d4d] rounded-2xl blur-md opacity-75 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative bg-[#1b1b1c] border border-[#353535] p-4 md:p-6 rounded-xl shadow-2xl flex items-center justify-center">
            <img 
              src={ASSET_IMAGES.logo} 
              alt="Leon Games Logo" 
              className="w-40 h-40 md:w-56 md:h-56 object-contain drop-shadow-[0_0_20px_rgba(230,0,0,0.5)] group-hover:scale-105 transition-transform duration-300" 
            />
          </div>
        </div>

        {/* Main Headline */}
        <div className="flex flex-col gap-3">
          <h1 className="font-display text-5xl md:text-7xl font-extrabold text-white uppercase tracking-tight drop-shadow-xl leading-none">
            ENTRE NO JOGO
          </h1>
          <p className="font-body text-base md:text-xl text-[#e9bcb5] max-w-2xl mx-auto font-normal">
            A melhor experiência em games e jogos digitais.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <button 
            onClick={onStartClick}
            className="btn-primary-leon font-label text-sm uppercase tracking-widest px-10 py-4 flex items-center gap-2 rounded border border-transparent shadow-[0_0_25px_rgba(230,0,0,0.5)] text-base"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>INICIAR</span>
          </button>
          
          <button 
            onClick={onExploreClick}
            className="btn-secondary-leon font-label text-sm uppercase tracking-widest px-8 py-4 flex items-center gap-2 rounded text-base"
          >
            <Zap className="w-5 h-5 text-[#e60000]" />
            <span>EXPLORAR CATÁLOGO</span>
          </button>
        </div>

        {/* Live Gamer Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-10 pt-6 border-t border-[#353535]/60 w-full max-w-3xl text-center">
          <div>
            <div className="text-xl md:text-2xl font-display font-bold text-white">1.8M+</div>
            <div className="text-xs text-[#e9bcb5] uppercase font-label">Jogadores Online</div>
          </div>
          <div>
            <div className="text-xl md:text-2xl font-display font-bold text-[#e60000]">120+</div>
            <div className="text-xs text-[#e9bcb5] uppercase font-label">Jogos Exclusivos</div>
          </div>
          <div>
            <div className="text-xl md:text-2xl font-display font-bold text-white">0.2 ms</div>
            <div className="text-xs text-[#e9bcb5] uppercase font-label">Latência Ultra-Baixa</div>
          </div>
          <div>
            <div className="text-xl md:text-2xl font-display font-bold text-[#e60000]">24/7</div>
            <div className="text-xs text-[#e9bcb5] uppercase font-label">Torneios eSports</div>
          </div>
        </div>

      </div>

    </section>
  );
};
