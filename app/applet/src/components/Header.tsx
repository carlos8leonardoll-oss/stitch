import React, { useState } from 'react';
import { ShoppingBag, Bell, User, Flame, Search, Gamepad2, Sparkles, Check, ChevronDown } from 'lucide-react';
import { UserProfile, CartItem, UserNotification } from '../types';
import { ASSET_IMAGES } from '../data/games';

interface HeaderProps {
  currentTab: 'GAMES' | 'STORE' | 'COMMUNITY' | 'SUPPORT';
  onSelectTab: (tab: 'GAMES' | 'STORE' | 'COMMUNITY' | 'SUPPORT') => void;
  cart: CartItem[];
  user: UserProfile;
  onOpenCart: () => void;
  onOpenLauncher: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  notifications: UserNotification[];
  onMarkNotificationsRead: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  cart,
  user,
  onOpenCart,
  onOpenLauncher,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkNotificationsRead
}) => {
  const [showNotifs, setShowNotifs] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="fixed top-0 left-0 w-full bg-[#131313]/90 backdrop-blur-md border-b border-[#5f3f3a]/40 z-50">
      <div className="flex justify-between items-center w-full px-4 md:px-12 py-3 max-w-7xl mx-auto">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onSelectTab('GAMES')}
          className="cursor-pointer flex items-center gap-3 group"
        >
          <img 
            src={ASSET_IMAGES.logo} 
            alt="Leon Games Logo" 
            className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(230,0,0,0.5)] group-hover:scale-105 transition-transform" 
          />
          <div className="flex flex-col">
            <span className="font-headline text-2xl md:text-3xl font-extrabold text-[#e60000] italic tracking-tight group-hover:glow-red-sm transition-all">
              LEON GAMES
            </span>
            <span className="text-[10px] font-label text-[#e9bcb5] tracking-widest uppercase -mt-1 hidden sm:inline-block">
              E JOGOS DIGITAIS
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => onSelectTab('GAMES')}
            className={`font-label text-xs uppercase tracking-widest transition-all duration-200 py-1 ${
              currentTab === 'GAMES'
                ? 'text-[#e60000] font-bold border-b-2 border-[#e60000] glow-red-sm'
                : 'text-[#e9bcb5] hover:text-[#e60000]'
            }`}
          >
            Games
          </button>
          <button
            onClick={() => onSelectTab('STORE')}
            className={`font-label text-xs uppercase tracking-widest transition-all duration-200 py-1 ${
              currentTab === 'STORE'
                ? 'text-[#e60000] font-bold border-b-2 border-[#e60000] glow-red-sm'
                : 'text-[#e9bcb5] hover:text-[#e60000]'
            }`}
          >
            Store
          </button>
          <button
            onClick={() => onSelectTab('COMMUNITY')}
            className={`font-label text-xs uppercase tracking-widest transition-all duration-200 py-1 ${
              currentTab === 'COMMUNITY'
                ? 'text-[#e60000] font-bold border-b-2 border-[#e60000] glow-red-sm'
                : 'text-[#e9bcb5] hover:text-[#e60000]'
            }`}
          >
            Community
          </button>
          <button
            onClick={() => onSelectTab('SUPPORT')}
            className={`font-label text-xs uppercase tracking-widest transition-all duration-200 py-1 ${
              currentTab === 'SUPPORT'
                ? 'text-[#e60000] font-bold border-b-2 border-[#e60000] glow-red-sm'
                : 'text-[#e9bcb5] hover:text-[#e60000]'
            }`}
          >
            Support
          </button>
        </nav>

        {/* Right Action Icons & Start Button */}
        <div className="flex items-center gap-3">
          
          {/* Search Trigger */}
          <div className="relative hidden lg:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#e9bcb5]/60" />
            <input
              type="text"
              placeholder="Buscar jogos..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="bg-[#1b1b1c] text-xs text-[#e5e2e1] pl-9 pr-3 py-1.5 rounded border border-[#353535] focus:outline-none focus:border-[#e60000] w-44 focus:w-56 transition-all"
            />
          </div>

          {/* Cart Icon */}
          <button 
            onClick={onOpenCart}
            className="relative p-2 text-[#e5e2e1] hover:text-[#e60000] transition-colors bg-[#202020] rounded border border-[#353535]"
            title="Carrinho de Compras"
          >
            <ShoppingBag className="w-4 h-4" />
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#e60000] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {cart.length}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifs(!showNotifs);
                if (!showNotifs) onMarkNotificationsRead();
              }}
              className="relative p-2 text-[#e5e2e1] hover:text-[#e60000] transition-colors bg-[#202020] rounded border border-[#353535]"
              title="Notificações"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#e60000] w-2 h-2 rounded-full animate-ping" />
              )}
            </button>

            {showNotifs && (
              <div className="absolute right-0 mt-2 w-80 bg-[#1b1b1c] border border-[#353535] rounded-lg shadow-2xl p-3 z-50">
                <div className="flex justify-between items-center mb-2 pb-2 border-b border-[#353535]">
                  <span className="font-label text-xs font-bold uppercase text-[#e5e2e1]">Notificações</span>
                  <span className="text-[10px] text-[#e60000] cursor-pointer" onClick={() => setShowNotifs(false)}>Fechar</span>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {notifications.map(n => (
                    <div key={n.id} className="p-2 bg-[#202020] rounded text-xs border border-[#2a2a2a] hover:border-[#e60000]/40 transition">
                      <div className="font-semibold text-white flex justify-between">
                        <span>{n.title}</span>
                        <span className="text-[10px] text-[#e9bcb5]/60">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-[#e9bcb5] mt-1">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Mini Card */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 bg-[#1b1b1c] hover:bg-[#202020] px-2.5 py-1 rounded border border-[#353535] transition"
            >
              <img src={user.avatar} alt="Avatar" className="w-6 h-6 rounded-full border border-[#e60000]" />
              <div className="text-left hidden lg:block">
                <div className="text-xs font-bold text-white flex items-center gap-1">
                  {user.username}
                  <span className="text-[9px] bg-[#e60000] px-1 rounded font-normal text-white">LVL {user.level}</span>
                </div>
                <div className="text-[10px] text-[#e60000] font-semibold">R$ {user.walletBalance.toFixed(2)}</div>
              </div>
              <ChevronDown className="w-3 h-3 text-[#e9bcb5]" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-[#1b1b1c] border border-[#353535] rounded-lg shadow-2xl p-3 z-50 text-xs">
                <div className="flex items-center gap-3 pb-3 border-b border-[#353535]">
                  <img src={user.avatar} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-[#e60000]" />
                  <div>
                    <div className="font-bold text-white">{user.username}</div>
                    <div className="text-[10px] text-[#e9bcb5]">{user.tag}</div>
                    <div className="mt-1 text-[10px] bg-[#e60000]/20 text-[#e60000] px-1.5 py-0.5 rounded inline-block font-semibold">
                      VIP PASS: {user.vipTier}
                    </div>
                  </div>
                </div>

                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-[11px] text-[#e9bcb5]">
                    <span>XP da Conta</span>
                    <span>{user.xp} / {user.maxXp} XP</span>
                  </div>
                  <div className="w-full bg-[#0e0e0e] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#e60000] h-full transition-all duration-500" style={{ width: `${(user.xp / user.maxXp) * 100}%` }}></div>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-[#353535] space-y-1">
                  <button onClick={() => { onSelectTab('STORE'); setShowProfileMenu(false); }} className="w-full text-left py-1 hover:text-[#e60000] text-[#e5e2e1]">
                    💳 Adicionar Saldo (R$)
                  </button>
                  <button onClick={() => { onSelectTab('GAMES'); setShowProfileMenu(false); }} className="w-full text-left py-1 hover:text-[#e60000] text-[#e5e2e1]">
                    🎮 Meus Jogos Adquiridos ({user.ownedGameIds.length})
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Primary START Button */}
          <button
            onClick={onOpenLauncher}
            className="btn-primary-leon text-xs px-5 py-2 flex items-center gap-1.5 rounded font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(230,0,0,0.4)]"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>START</span>
          </button>

        </div>
      </div>

      {/* Mobile Navigation bar */}
      <div className="flex md:hidden justify-around border-t border-[#353535] bg-[#131313] py-2">
        {(['GAMES', 'STORE', 'COMMUNITY', 'SUPPORT'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => onSelectTab(tab)}
            className={`font-label text-[11px] uppercase tracking-wider py-1 ${
              currentTab === tab ? 'text-[#e60000] font-bold border-b-2 border-[#e60000]' : 'text-[#e9bcb5]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </header>
  );
};
