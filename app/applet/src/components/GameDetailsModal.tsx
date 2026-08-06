import React, { useState } from 'react';
import { Game, Review } from '../types';
import { X, Star, ShoppingCart, Play, Monitor, Shield, Cpu, HardDrive, Check, Heart, MessageSquare, ThumbsUp } from 'lucide-react';

interface GameDetailsModalProps {
  game: Game | null;
  onClose: () => void;
  onAddToCart: (game: Game) => void;
  onPlayDemo: (game: Game) => void;
  onToggleWishlist: (gameId: string) => void;
  isWishlisted: boolean;
  onAddReview: (gameId: string, review: Review) => void;
}

export const GameDetailsModal: React.FC<GameDetailsModalProps> = ({
  game,
  onClose,
  onAddToCart,
  onPlayDemo,
  onToggleWishlist,
  isWishlisted,
  onAddReview
}) => {
  if (!game) return null;

  const [activeTab, setActiveTab] = useState<'VISÃO GERAL' | 'REQUISITOS' | 'AVALIAÇÕES'>('VISÃO GERAL');
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      user: 'ViperPrime (Você)',
      avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&h=100&fit=crop',
      rating: newRating,
      date: 'Agora mesmo',
      comment: newComment,
      likes: 1
    };

    onAddReview(game.id, newRev);
    setNewComment('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#1b1b1c] border border-[#353535] rounded-lg shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Close Modal Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-[#131313]/80 hover:bg-[#e60000] text-white rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Media Banner / Gameplay Trailer Simulator */}
        <div className="relative h-64 md:h-80 w-full bg-[#0e0e0e] overflow-hidden group">
          {isPlayingTrailer ? (
            <div className="w-full h-full bg-black flex flex-col items-center justify-center relative p-6">
              {/* Simulated Gameplay Video Player Canvas */}
              <div className="w-full h-full bg-[#131313] rounded flex flex-col items-center justify-center relative border border-[#e60000]/40 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#e60000_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
                <div className="animate-pulse text-[#e60000] font-display text-2xl font-bold uppercase tracking-widest">
                  [ SIMULAÇÃO DE GAMEPLAY EM 4K 60FPS ]
                </div>
                <p className="text-xs text-[#e9bcb5] mt-2">Leon Game Engine v4.2 Running...</p>
                <button 
                  onClick={() => onPlayDemo(game)}
                  className="mt-4 btn-primary-leon text-xs px-6 py-2 flex items-center gap-2 rounded shadow-lg"
                >
                  <Play className="w-4 h-4 fill-current" />
                  JOGAR DEMO INTERATIVO AGORA
                </button>
              </div>
              <button 
                onClick={() => setIsPlayingTrailer(false)}
                className="absolute top-3 left-3 bg-black/70 text-xs text-white px-3 py-1 rounded"
              >
                Voltar à Imagem
              </button>
            </div>
          ) : (
            <>
              <img
                src={game.heroImage || game.image}
                alt={game.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b1b1c] via-[#1b1b1c]/40 to-transparent"></div>
              
              {/* Play Trailer Trigger */}
              <button
                onClick={() => setIsPlayingTrailer(true)}
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 group-hover:bg-black/20 transition cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-[#e60000] text-white flex items-center justify-center shadow-[0_0_20px_rgba(230,0,0,0.8)] group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
                <span className="font-label text-xs uppercase text-white font-bold tracking-widest mt-3 bg-black/60 px-3 py-1 rounded border border-[#353535]">
                  VER TRAILER DE GAMEPLAY
                </span>
              </button>
            </>
          )}
        </div>

        {/* Header Title & Basic Details */}
        <div className="p-6 pb-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#353535]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-label uppercase text-[#e60000] font-bold tracking-wider">
                {game.category}
              </span>
              <span className="text-xs text-[#e9bcb5]/60">•</span>
              <span className="text-xs text-[#e9bcb5]">{game.developer}</span>
            </div>
            <h2 className="font-headline text-3xl font-extrabold text-white uppercase tracking-tight">
              {game.title}
            </h2>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="text-right">
              {game.price === 0 ? (
                <span className="text-xl font-display font-bold text-[#00c853]">GRÁTIS</span>
              ) : (
                <span className="text-2xl font-display font-extrabold text-white">
                  R$ {game.price.toFixed(2)}
                </span>
              )}
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => onToggleWishlist(game.id)}
                className={`p-2.5 rounded border transition ${
                  isWishlisted ? 'bg-[#e60000] text-white border-[#e60000]' : 'bg-[#202020] text-[#e9bcb5] border-[#353535] hover:text-white'
                }`}
                title="Favoritos"
              >
                <Heart className="w-4 h-4 fill-current" />
              </button>

              {game.price > 0 ? (
                <button
                  onClick={() => {
                    onAddToCart(game);
                    onClose();
                  }}
                  className="btn-primary-leon text-xs px-6 py-2.5 rounded flex items-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  ADICIONAR AO CARRINHO
                </button>
              ) : (
                <button
                  onClick={() => {
                    onPlayDemo(game);
                    onClose();
                  }}
                  className="btn-primary-leon text-xs px-6 py-2.5 rounded flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-current" />
                  JOGAR AGORA
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-[#353535] px-6 bg-[#131313]/50">
          {(['VISÃO GERAL', 'REQUISITOS', 'AVALIAÇÕES'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-label text-xs uppercase tracking-widest py-3 px-4 border-b-2 transition ${
                activeTab === tab
                  ? 'border-[#e60000] text-[#e60000] font-bold'
                  : 'border-transparent text-[#e9bcb5] hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content Body */}
        <div className="p-6 overflow-y-auto flex-grow space-y-6">
          
          {/* VISÃO GERAL TAB */}
          {activeTab === 'VISÃO GERAL' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-headline text-sm font-bold text-white uppercase mb-2">Sobre o Jogo</h4>
                <p className="text-sm text-[#e5e2e1] leading-relaxed">
                  {game.fullDescription}
                </p>
              </div>

              {/* Platform Badges & Game Info */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#202020] p-4 rounded border border-[#353535] text-xs">
                <div>
                  <span className="text-[#e9bcb5]/60 block">Plataformas</span>
                  <span className="font-bold text-white">{game.platforms.join(', ')}</span>
                </div>
                <div>
                  <span className="text-[#e9bcb5]/60 block">Lançamento</span>
                  <span className="font-bold text-white">{game.releaseDate}</span>
                </div>
                <div>
                  <span className="text-[#e9bcb5]/60 block">Tamanho no Disco</span>
                  <span className="font-bold text-white">{game.size}</span>
                </div>
                <div>
                  <span className="text-[#e9bcb5]/60 block">Avaliação</span>
                  <span className="font-bold text-amber-400 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {game.rating} / 5.0
                  </span>
                </div>
              </div>

              {/* Interactive Demo Launcher Banner */}
              {game.hasPlayableDemo && (
                <div className="bg-gradient-to-r from-[#e60000]/20 to-transparent p-4 rounded border border-[#e60000]/40 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div>
                    <div className="font-headline text-base font-bold text-white uppercase">Demo Interativo Disponível!</div>
                    <div className="text-xs text-[#e9bcb5]">Jogue direto no seu navegador sem precisar baixar nada.</div>
                  </div>
                  <button
                    onClick={() => {
                      onPlayDemo(game);
                      onClose();
                    }}
                    className="btn-primary-leon text-xs px-5 py-2 rounded flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    INICIAR DEMO
                  </button>
                </div>
              )}
            </div>
          )}

          {/* REQUISITOS TAB */}
          {activeTab === 'REQUISITOS' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-[#202020] p-4 rounded border border-[#353535]">
                <h5 className="font-headline text-xs font-bold text-[#e60000] uppercase mb-3 flex items-center gap-2">
                  <Monitor className="w-4 h-4" /> MÍNIMOS
                </h5>
                <ul className="space-y-2 text-xs text-[#e9bcb5]">
                  <li><strong className="text-white">SO:</strong> {game.requirements.minimum.os}</li>
                  <li><strong className="text-white">Processador:</strong> {game.requirements.minimum.processor}</li>
                  <li><strong className="text-white">Memória:</strong> {game.requirements.minimum.memory}</li>
                  <li><strong className="text-white">Placa de Vídeo:</strong> {game.requirements.minimum.graphics}</li>
                  <li><strong className="text-white">Armazenamento:</strong> {game.requirements.minimum.storage}</li>
                </ul>
              </div>

              <div className="bg-[#202020] p-4 rounded border border-[#e60000]/40">
                <h5 className="font-headline text-xs font-bold text-[#00c853] uppercase mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4" /> RECOMENDADOS
                </h5>
                <ul className="space-y-2 text-xs text-[#e9bcb5]">
                  <li><strong className="text-white">SO:</strong> {game.requirements.recommended.os}</li>
                  <li><strong className="text-white">Processador:</strong> {game.requirements.recommended.processor}</li>
                  <li><strong className="text-white">Memória:</strong> {game.requirements.recommended.memory}</li>
                  <li><strong className="text-white">Placa de Vídeo:</strong> {game.requirements.recommended.graphics}</li>
                  <li><strong className="text-white">Armazenamento:</strong> {game.requirements.recommended.storage}</li>
                </ul>
              </div>

            </div>
          )}

          {/* AVALIAÇÕES TAB */}
          {activeTab === 'AVALIAÇÕES' && (
            <div className="space-y-6">
              
              {/* Add Review Form */}
              <form onSubmit={handleReviewSubmit} className="bg-[#202020] p-4 rounded border border-[#353535]">
                <h5 className="font-headline text-xs font-bold text-white uppercase mb-2">Escrever uma Avaliação</h5>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-[#e9bcb5]">Sua nota:</span>
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewRating(star)}
                      className="text-amber-400 hover:scale-110 transition"
                    >
                      <Star className={`w-4 h-4 ${star <= newRating ? 'fill-amber-400' : 'text-[#353535]'}`} />
                    </button>
                  ))}
                </div>
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Conte para a comunidade da Leon Games o que você achou deste jogo..."
                  className="w-full bg-[#131313] border border-[#353535] rounded p-2 text-xs text-white focus:outline-none focus:border-[#e60000] h-20"
                ></textarea>
                <div className="flex justify-end mt-2">
                  <button type="submit" className="btn-primary-leon text-xs px-4 py-1.5 rounded">
                    Enviar Avaliação
                  </button>
                </div>
              </form>

              {/* Reviews List */}
              <div className="space-y-3">
                {game.reviewsList && game.reviewsList.length > 0 ? (
                  game.reviewsList.map(rev => (
                    <div key={rev.id} className="bg-[#202020] p-3 rounded border border-[#353535]">
                      <div className="flex justify-between items-center mb-1">
                        <div className="flex items-center gap-2">
                          <img src={rev.avatar} alt={rev.user} className="w-6 h-6 rounded-full" />
                          <span className="font-bold text-xs text-white">{rev.user}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-amber-400">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{rev.rating}.0</span>
                        </div>
                      </div>
                      <p className="text-xs text-[#e9bcb5] mt-1">{rev.comment}</p>
                      <div className="text-[10px] text-[#e9bcb5]/60 mt-2 flex items-center justify-between">
                        <span>{rev.date}</span>
                        <span className="flex items-center gap-1 text-[#e9bcb5] cursor-pointer hover:text-[#e60000]">
                          <ThumbsUp className="w-3 h-3" /> {rev.likes}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-[#e9bcb5] text-center py-4">Nenhuma avaliação escrita ainda. Seja o primeiro!</p>
                )}
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
