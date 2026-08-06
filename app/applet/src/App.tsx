import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { GameCard } from './components/GameCard';
import { GameDetailsModal } from './components/GameDetailsModal';
import { StoreView } from './components/StoreView';
import { CommunityView } from './components/CommunityView';
import { SupportView } from './components/SupportView';
import { PlayableGameModal } from './components/PlayableGameModal';
import { CartModal } from './components/CartModal';
import { Footer } from './components/Footer';

import { INITIAL_GAMES } from './data/games';
import { Game, CategoryType, CartItem, UserProfile, UserNotification, Review } from './types';
import { Gamepad2, Sparkles } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'GAMES' | 'STORE' | 'COMMUNITY' | 'SUPPORT'>('GAMES');
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('TODOS');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals state
  const [selectedGameForModal, setSelectedGameForModal] = useState<Game | null>(null);
  const [playableModalOpen, setPlayableModalOpen] = useState(false);
  const [activePlayableGame, setActivePlayableGame] = useState<Game | null>(null);
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  // User Profile
  const [user, setUser] = useState<UserProfile>({
    username: 'ViperPrime',
    tag: '#LEON-8892',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&h=100&fit=crop',
    level: 12,
    xp: 2450,
    maxXp: 3000,
    walletBalance: 150.00,
    isVip: true,
    vipTier: 'GOLD VIP',
    ownedGameIds: [],
    wishlistGameIds: ['cybernetic-fury']
  });

  // Notifications
  const [notifications, setNotifications] = useState<UserNotification[]>([
    {
      id: 'n1',
      title: 'Patch Cybernetic Fury v2.4',
      message: 'Novos mapas e modo arena multiplayer liberados!',
      time: 'Há 10 min',
      read: false,
      type: 'update'
    },
    {
      id: 'n2',
      title: 'Bônus de Carteira Leon',
      message: 'Resgate o código LEONVIP na loja para ganhar R$ 100,00!',
      time: 'Há 1 hora',
      read: false,
      type: 'sale'
    }
  ]);

  // Handlers
  const handleSelectCategory = (category: CategoryType) => {
    setSelectedCategory(category);
    setCurrentTab('GAMES');
  };

  const handleAddToCart = (game: Game) => {
    setCart(prev => [
      ...prev,
      { game, edition: 'Standard', price: game.price }
    ]);
    setCartModalOpen(true);
  };

  const handleRemoveFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleWishlist = (gameId: string) => {
    setUser(prev => {
      const exists = prev.wishlistGameIds.includes(gameId);
      return {
        ...prev,
        wishlistGameIds: exists
          ? prev.wishlistGameIds.filter(id => id !== gameId)
          : [...prev.wishlistGameIds, gameId]
      };
    });
  };

  const handleOpenPlayableDemo = (game: Game) => {
    setActivePlayableGame(game);
    setPlayableModalOpen(true);
  };

  const handleOpenGeneralLauncher = () => {
    setActivePlayableGame(games[0]);
    setPlayableModalOpen(true);
  };

  const handleAddXp = (xpAmount: number) => {
    setUser(prev => {
      let newXp = prev.xp + xpAmount;
      let newLevel = prev.level;
      let newMaxXp = prev.maxXp;

      if (newXp >= newMaxXp) {
        newLevel += 1;
        newXp = newXp - newMaxXp;
        newMaxXp = Math.round(newMaxXp * 1.25);
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        maxXp: newMaxXp
      };
    });
  };

  const handleRedeemKey = (code: string) => {
    setUser(prev => ({
      ...prev,
      walletBalance: prev.walletBalance + 100.00
    }));

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Código Resgatado!',
        message: 'R$ 100,00 adicionados com sucesso ao seu Saldo Leon.',
        time: 'Agora mesmo',
        read: false,
        type: 'event'
      },
      ...prev
    ]);
  };

  const handleCheckoutSuccess = (purchasedGames: Game[], totalSpent: number) => {
    setUser(prev => ({
      ...prev,
      walletBalance: Math.max(0, prev.walletBalance - totalSpent),
      ownedGameIds: [...new Set([...prev.ownedGameIds, ...purchasedGames.map(g => g.id)])]
    }));

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Compra Confirmada!',
        message: `${purchasedGames.length} jogo(s) adicionados à sua biblioteca.`,
        time: 'Agora mesmo',
        read: false,
        type: 'sale'
      },
      ...prev
    ]);
  };

  const handleAddReview = (gameId: string, review: Review) => {
    setGames(prev =>
      prev.map(g => {
        if (g.id === gameId) {
          const list = g.reviewsList || [];
          return {
            ...g,
            reviewsCount: g.reviewsCount + 1,
            reviewsList: [review, ...list]
          };
        }
        return g;
      })
    );
  };

  const handleMarkNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Filtered games for games tab
  const filteredGames = games.filter(game => {
    const matchesCategory = selectedCategory === 'TODOS' || game.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      game.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#131313] text-[#e5e2e1] min-h-screen flex flex-col font-sans">
      
      {/* Fixed Top Bar Navigation */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        cart={cart}
        user={user}
        onOpenCart={() => setCartModalOpen(true)}
        onOpenLauncher={handleOpenGeneralLauncher}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        notifications={notifications}
        onMarkNotificationsRead={handleMarkNotificationsRead}
      />

      {/* Main Page Content */}
      <main className="flex-grow pt-20">
        
        {currentTab === 'GAMES' && (
          <>
            {/* Hero Section */}
            <HeroSection
              onStartClick={handleOpenGeneralLauncher}
              onExploreClick={() => {
                const el = document.getElementById('catalog-grid');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* Categories Section (Action, RPG, Esports) */}
            <CategoriesSection
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
            />

            {/* Games Catalog Grid Section */}
            <section id="catalog-grid" className="py-12 px-4 md:px-12 max-w-7xl mx-auto space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-white uppercase border-l-4 border-[#e60000] pl-3">
                  CATÁLOGO DE JOGOS {selectedCategory !== 'TODOS' && `- ${selectedCategory}`}
                </h2>
                <div className="text-xs text-[#e9bcb5]">
                  Exibindo {filteredGames.length} jogos disponíveis
                </div>
              </div>

              {filteredGames.length === 0 ? (
                <div className="bg-[#1b1b1c] p-12 rounded-lg text-center border border-[#353535] text-[#e9bcb5]">
                  Nenhum jogo encontrado para este filtro de busca.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredGames.map(game => (
                    <GameCard
                      key={game.id}
                      game={game}
                      onSelectGame={setSelectedGameForModal}
                      onAddToCart={handleAddToCart}
                      onToggleWishlist={handleToggleWishlist}
                      isWishlisted={user.wishlistGameIds.includes(game.id)}
                      onPlayDemo={handleOpenPlayableDemo}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {currentTab === 'STORE' && (
          <StoreView
            games={games}
            onAddToCart={handleAddToCart}
            onSelectGame={setSelectedGameForModal}
            user={user}
            onRedeemKey={handleRedeemKey}
          />
        )}

        {currentTab === 'COMMUNITY' && (
          <CommunityView user={user} />
        )}

        {currentTab === 'SUPPORT' && (
          <SupportView />
        )}

      </main>

      {/* Modals */}
      {selectedGameForModal && (
        <GameDetailsModal
          game={selectedGameForModal}
          onClose={() => setSelectedGameForModal(null)}
          onAddToCart={handleAddToCart}
          onPlayDemo={handleOpenPlayableDemo}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={user.wishlistGameIds.includes(selectedGameForModal.id)}
          onAddReview={handleAddReview}
        />
      )}

      {playableModalOpen && (
        <PlayableGameModal
          game={activePlayableGame}
          onClose={() => setPlayableModalOpen(false)}
          onAddXp={handleAddXp}
        />
      )}

      {cartModalOpen && (
        <CartModal
          cart={cart}
          onClose={() => setCartModalOpen(false)}
          onRemoveFromCart={handleRemoveFromCart}
          onClearCart={handleClearCart}
          user={user}
          onCheckoutSuccess={handleCheckoutSuccess}
        />
      )}

      {/* Footer */}
      <Footer />

    </div>
  );
}
