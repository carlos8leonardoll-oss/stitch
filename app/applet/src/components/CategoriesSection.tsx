import React from 'react';
import { CategoryType } from '../types';
import { ASSET_IMAGES } from '../data/games';
import { Shield, Sparkles, Sword, Trophy, Cpu, Ghost, Flame } from 'lucide-react';

interface CategoriesSectionProps {
  selectedCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const categoriesList = [
    {
      id: 'AÇÃO' as CategoryType,
      title: 'AÇÃO',
      subtitle: 'Adrenalina pura e combate intenso.',
      image: ASSET_IMAGES.actionImg,
      isHot: true,
      icon: Sword,
    },
    {
      id: 'RPG' as CategoryType,
      title: 'RPG',
      subtitle: 'Mundos imersivos e histórias épicas.',
      image: ASSET_IMAGES.rpgImg,
      isHot: false,
      icon: Shield,
    },
    {
      id: 'ESPORTES' as CategoryType,
      title: 'ESPORTES',
      subtitle: 'Competição de alto nível e realismo.',
      image: ASSET_IMAGES.esportsImg,
      isHot: false,
      icon: Trophy,
    },
    {
      id: 'CYBERPUNK' as CategoryType,
      title: 'CYBERPUNK',
      subtitle: 'Futurismo distópico e alta tecnologia.',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&fit=crop',
      isHot: true,
      icon: Cpu,
    },
    {
      id: 'ESTRATÉGIA' as CategoryType,
      title: 'ESTRATÉGIA',
      subtitle: 'Táticas em tempo real e comando militar.',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&fit=crop',
      isHot: false,
      icon: Sparkles,
    },
    {
      id: 'TERROR' as CategoryType,
      title: 'TERROR',
      subtitle: 'Suspense psicológico e horror no espaço.',
      image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&fit=crop',
      isHot: false,
      icon: Ghost,
    },
  ];

  return (
    <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
      
      {/* Category Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h2 className="font-headline text-3xl md:text-4xl font-extrabold text-white uppercase border-l-4 border-[#e60000] pl-4 tracking-tight flex items-center gap-2">
          CATEGORIAS
        </h2>
        
        {/* Quick Filter Pill Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onSelectCategory('TODOS')}
            className={`font-label text-xs uppercase tracking-wider px-4 py-1.5 rounded transition ${
              selectedCategory === 'TODOS'
                ? 'bg-[#e60000] text-white font-bold shadow-[0_0_10px_rgba(230,0,0,0.5)]'
                : 'bg-[#202020] text-[#e9bcb5] hover:bg-[#2a2a2a] hover:text-white'
            }`}
          >
            Todos os Jogos
          </button>
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`font-label text-xs uppercase tracking-wider px-3 py-1.5 rounded transition ${
                selectedCategory === cat.id
                  ? 'bg-[#e60000] text-white font-bold shadow-[0_0_10px_rgba(230,0,0,0.5)]'
                  : 'bg-[#202020] text-[#e9bcb5] hover:bg-[#2a2a2a] hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Categories Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categoriesList.slice(0, 3).map((cat) => {
          const IconComponent = cat.icon;
          const isSelected = selectedCategory === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`bg-[#2a2a2a] rounded border border-transparent p-6 flex flex-col gap-3 card-hover cursor-pointer relative group overflow-hidden ${
                isSelected ? 'border-t-2 border-t-[#e60000] bg-[#353535]' : ''
              }`}
            >
              {cat.isHot && (
                <div className="absolute top-0 right-0 bg-[#e60000] text-white font-label text-[11px] font-extrabold px-3 py-1 rounded-bl z-10 tracking-widest uppercase">
                  HOT
                </div>
              )}

              <div
                className="bg-cover bg-center w-full h-48 rounded mb-2 group-hover:scale-105 transition-transform duration-500 relative"
                style={{ backgroundImage: `url('${cat.image}')` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a2a2a] via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-3 left-3 bg-[#131313]/80 p-2 rounded text-[#e60000]">
                  <IconComponent className="w-5 h-5" />
                </div>
              </div>

              <h3 className="font-headline text-2xl font-bold text-white uppercase group-hover:text-[#e60000] transition-colors">
                {cat.title}
              </h3>
              <p className="font-body text-sm text-[#e9bcb5]">{cat.subtitle}</p>
            </div>
          );
        })}
      </div>

    </section>
  );
};
