import React, { useState, useEffect } from 'react';
import { EsportsMatch, Lobby, ForumPost, UserProfile } from '../types';
import { ASSET_IMAGES } from '../data/games';
import { Trophy, Users, MessageSquare, Flame, Shield, Radio, Send, Plus, ThumbsUp, CheckCircle, Gamepad2 } from 'lucide-react';

interface CommunityViewProps {
  user: UserProfile;
}

export const CommunityView: React.FC<CommunityViewProps> = ({ user }) => {
  const [activeSubTab, setActiveSubTab] = useState<'MATCHES' | 'LOBBIES' | 'LEADERBOARD' | 'FORUM'>('MATCHES');
  
  // Live Chat state in Esports Stream
  const [chatMessages, setChatMessages] = useState<{ id: string; user: string; text: string; time: string }[]>([
    { id: 'm1', user: 'ViperPrime', text: 'A Razor virou o jogo no round 3!! VAMOS!', time: '16:42' },
    { id: 'm2', user: 'CyberGamer_99', text: 'Nemesis precisa trocar de composição rápido.', time: '16:43' },
    { id: 'm3', user: 'LeonFanatic', text: 'Leon Games eSports transmissão impecável 4K 60fps!', time: '16:44' }
  ]);
  const [inputMsg, setInputMsg] = useState('');

  // Auto add simulated fan messages into live match chat
  useEffect(() => {
    const interval = setInterval(() => {
      const simulatedUsers = ['Kratos_BR', 'Neo_Tóquio', 'PixelQueen', 'RazerFrenzy', 'ShadowNinja'];
      const simulatedTexts = [
        'GG!! Que partida insana!',
        'A arma cibernética dele tá muito forte!',
        'Leon eSports cup tá demais este ano!',
        'Quem aí tá torcendo pra Nemesis?',
        'Mandem o clipe da jogada de 5 kills!!'
      ];
      const randomUser = simulatedUsers[Math.floor(Math.random() * simulatedUsers.length)];
      const randomText = simulatedTexts[Math.floor(Math.random() * simulatedTexts.length)];
      
      setChatMessages(prev => [
        ...prev.slice(-15),
        { id: `sim-${Date.now()}`, user: randomUser, text: randomText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ]);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    setChatMessages(prev => [
      ...prev,
      { id: `msg-${Date.now()}`, user: user.username, text: inputMsg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
    setInputMsg('');
  };

  const matches: EsportsMatch[] = [
    {
      id: 'm-1',
      tournamentName: 'CYBERNETIC FURY - GRAND FINALS 2024',
      gameTitle: 'Cybernetic Fury',
      team1: { name: 'RAZOR ESPORTS', tag: 'RZR', score: 2, logo: '⚡' },
      team2: { name: 'NEMESIS GAMING', tag: 'NMS', score: 1, logo: '🦅' },
      viewers: '1.8M espectadores',
      status: 'LIVE',
      time: '44:21 em andamento'
    }
  ];

  const lobbies: Lobby[] = [
    { id: 'l1', name: '[BR/SA] Ranked Diamond 5v5 - Competitivo', game: 'Cybernetic Fury', host: 'ViperPrime', hostAvatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&h=100&fit=crop', players: 8, maxPlayers: 10, mode: 'Ranked Arena', ping: 12, isPrivate: false },
    { id: 'l2', name: 'Crimson Citadel Raid Clan Alpha', game: 'Crimson Citadel', host: 'Aethelgard', hostAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', players: 4, maxPlayers: 4, mode: 'Raid Co-op', ping: 15, isPrivate: false },
    { id: 'l3', name: 'Apex Arena Casual Speed Drifting', game: 'Apex Arena League', host: 'SpeedKing', hostAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop', players: 12, maxPlayers: 16, mode: 'Circuito', ping: 8, isPrivate: false },
  ];

  const leaderboards = [
    { rank: 1, name: 'ViperPrime', xp: '458,900 XP', winRate: '78.4%', badge: '👑 MESTRE SUPREMO', avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&h=100&fit=crop' },
    { rank: 2, name: 'ShadowStrike_BR', xp: '412,300 XP', winRate: '74.1%', badge: '⚡ DIAMANTE I', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop' },
    { rank: 3, name: 'CyberGamer_99', xp: '390,500 XP', winRate: '71.0%', badge: '🔥 ELITE PRO', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop' },
    { rank: 4, name: user.username, xp: `${user.xp} XP (Você)`, winRate: '68.5%', badge: `VIP ${user.vipTier}`, avatar: user.avatar },
  ];

  return (
    <div className="py-8 px-4 md:px-12 max-w-7xl mx-auto space-y-8">
      
      {/* Navigation Sub-Tabs */}
      <div className="flex justify-between items-center border-b border-[#353535] pb-3">
        <h2 className="font-headline text-3xl font-extrabold text-white uppercase border-l-4 border-[#e60000] pl-3">
          COMUNIDADE & ESPORTS
        </h2>
        
        <div className="flex gap-2">
          {(['MATCHES', 'LOBBIES', 'LEADERBOARD', 'FORUM'] as const).map(sub => (
            <button
              key={sub}
              onClick={() => setActiveSubTab(sub)}
              className={`font-label text-xs uppercase tracking-wider px-3 py-1.5 rounded transition ${
                activeSubTab === sub
                  ? 'bg-[#e60000] text-white font-bold'
                  : 'bg-[#202020] text-[#e9bcb5] hover:text-white'
              }`}
            >
              {sub === 'MATCHES' ? 'Partidas Ao Vivo' : sub === 'LOBBIES' ? 'Salas de Jogo' : sub === 'LEADERBOARD' ? 'Ranking' : 'Fórum'}
            </button>
          ))}
        </div>
      </div>

      {/* MATCHES SUB-TAB (Live Stream & Esports) */}
      {activeSubTab === 'MATCHES' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Esports Broadcast View */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative rounded-lg overflow-hidden bg-[#0e0e0e] border border-[#e60000]/40 shadow-2xl">
              
              {/* Stream Title Bar */}
              <div className="bg-[#1b1b1c] p-3 flex justify-between items-center border-b border-[#353535]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#e60000] rounded-full animate-ping"></span>
                  <span className="font-headline text-xs font-bold text-white uppercase tracking-wider">
                    {matches[0].tournamentName}
                  </span>
                </div>
                <span className="text-xs text-[#e9bcb5] font-mono">{matches[0].viewers}</span>
              </div>

              {/* Simulated Esports Video Canvas */}
              <div className="relative h-80 sm:h-96 bg-cover bg-center flex flex-col justify-between p-6" style={{ backgroundImage: `url('${ASSET_IMAGES.heroBg}')` }}>
                <div className="absolute inset-0 bg-black/50"></div>
                
                {/* Live Score overlay */}
                <div className="relative z-10 flex justify-around items-center bg-black/75 backdrop-blur-md p-4 rounded-lg border border-[#e60000]/50 max-w-xl mx-auto w-full">
                  <div className="text-center">
                    <div className="text-3xl font-display font-extrabold text-white">{matches[0].team1.name}</div>
                    <div className="text-xs text-[#e60000] font-bold">[{matches[0].team1.tag}]</div>
                  </div>

                  <div className="text-center px-4">
                    <div className="text-4xl font-display font-extrabold text-[#e60000] glow-red-sm">
                      {matches[0].team1.score} - {matches[0].team2.score}
                    </div>
                    <div className="text-[10px] text-emerald-400 font-mono mt-1">MAPA 3 DE 5</div>
                  </div>

                  <div className="text-center">
                    <div className="text-3xl font-display font-extrabold text-white">{matches[0].team2.name}</div>
                    <div className="text-xs text-[#e60000] font-bold">[{matches[0].team2.tag}]</div>
                  </div>
                </div>

                {/* Bottom ticker */}
                <div className="relative z-10 text-center text-xs text-white bg-black/60 p-2 rounded">
                  TRANSMISSÃO OFICIAL EM 4K | LEON GAMES STREAMING ENGINE
                </div>
              </div>

            </div>
          </div>

          {/* Live Chat Drawer */}
          <div className="bg-[#1b1b1c] border border-[#353535] rounded-lg p-4 flex flex-col h-[480px]">
            <div className="font-headline text-xs font-bold text-white uppercase pb-2 border-b border-[#353535] flex items-center justify-between">
              <span className="flex items-center gap-1.5"><Radio className="w-3.5 h-3.5 text-[#e60000]" /> Chat da Partida</span>
              <span className="text-[10px] text-[#00c853]">Ao Vivo</span>
            </div>

            <div className="flex-grow overflow-y-auto space-y-2 py-3 pr-1 text-xs">
              {chatMessages.map(m => (
                <div key={m.id} className="bg-[#202020] p-2 rounded border border-[#2a2a2a]">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#e60000]">{m.user}:</span>
                    <span className="text-[9px] text-[#e9bcb5]/50">{m.time}</span>
                  </div>
                  <p className="text-[#e5e2e1] mt-0.5">{m.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendChat} className="flex gap-2 pt-2 border-t border-[#353535]">
              <input
                type="text"
                placeholder="Comentar ao vivo..."
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                className="flex-grow bg-[#131313] border border-[#353535] rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#e60000]"
              />
              <button type="submit" className="btn-primary-leon px-3 py-1.5 rounded">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>
      )}

      {/* LOBBIES SUB-TAB */}
      {activeSubTab === 'LOBBIES' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-xs text-[#e9bcb5]">Junte-se a salas multiplayer ativas ou crie a sua própria sala de jogo.</p>
            <button className="btn-primary-leon text-xs px-4 py-2 rounded flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Criar Nova Sala
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {lobbies.map(l => (
              <div key={l.id} className="bg-[#1b1b1c] border border-[#353535] p-4 rounded-lg flex flex-col justify-between card-hover">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold bg-[#e60000]/20 text-[#e60000] px-2 py-0.5 rounded border border-[#e60000]/40">
                      {l.game}
                    </span>
                    <span className="text-xs text-[#00c853] font-mono">{l.ping} ms</span>
                  </div>
                  <h4 className="font-headline text-base font-bold text-white uppercase">{l.name}</h4>
                  <div className="flex items-center gap-2 mt-2 text-xs text-[#e9bcb5]">
                    <img src={l.hostAvatar} alt="Host" className="w-5 h-5 rounded-full" />
                    <span>Host: {l.host}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#353535] flex justify-between items-center text-xs">
                  <span className="text-white font-mono">{l.players} / {l.maxPlayers} Jogadores</span>
                  <button className="btn-primary-leon text-[11px] px-3 py-1.5 rounded">
                    Entrar na Sala
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LEADERBOARD SUB-TAB */}
      {activeSubTab === 'LEADERBOARD' && (
        <div className="bg-[#1b1b1c] border border-[#353535] rounded-lg p-6 space-y-4">
          <h3 className="font-headline text-lg font-bold text-white uppercase">Ranking Global de Jogadores</h3>
          
          <div className="space-y-2">
            {leaderboards.map(user => (
              <div 
                key={user.rank} 
                className={`flex justify-between items-center p-3 rounded border transition ${
                  user.rank === 1 ? 'bg-[#e60000]/15 border-[#e60000]' : 'bg-[#202020] border-[#353535]'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-extrabold text-sm ${
                    user.rank === 1 ? 'bg-[#e60000] text-white shadow' : 'bg-[#131313] text-[#e9bcb5]'
                  }`}>
                    #{user.rank}
                  </span>
                  <img src={user.avatar} alt="Avatar" className="w-9 h-9 rounded-full border border-[#e60000]" />
                  <div>
                    <div className="font-bold text-white text-sm flex items-center gap-2">
                      {user.name}
                      <span className="text-[10px] bg-[#131313] px-2 py-0.5 rounded text-[#e60000] font-mono">{user.badge}</span>
                    </div>
                    <div className="text-xs text-[#e9bcb5]">{user.xp}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-bold text-[#00c853]">Win Rate: {user.winRate}</div>
                  <div className="text-[10px] text-[#e9bcb5]/60">Leon eSports Verified</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FORUM SUB-TAB */}
      {activeSubTab === 'FORUM' && (
        <div className="space-y-4">
          <div className="bg-[#1b1b1c] border border-[#353535] p-4 rounded-lg">
            <h4 className="font-headline text-sm font-bold text-white uppercase mb-2">Top Tópicos da Comunidade</h4>
            <div className="space-y-3">
              <div className="bg-[#202020] p-3 rounded border border-[#353535] hover:border-[#e60000] transition cursor-pointer">
                <div className="flex justify-between text-xs">
                  <span className="text-[#e60000] font-bold">[FIX] Guia de Otimização de FPS para Cybernetic Fury</span>
                  <span className="text-[#e9bcb5]/60">Fixado pelo Admin</span>
                </div>
                <p className="text-xs text-[#e9bcb5] mt-1">Passo a passo para rodar a 144 FPS em placas de entrada e intermediárias.</p>
              </div>

              <div className="bg-[#202020] p-3 rounded border border-[#353535] hover:border-[#e60000] transition cursor-pointer">
                <div className="flex justify-between text-xs">
                  <span className="text-white font-bold">Qual o seu jogo favorito na Leon Games este ano?</span>
                  <span className="text-[#e9bcb5]/60">142 Respostas</span>
                </div>
                <p className="text-xs text-[#e9bcb5] mt-1">Vote na enquete oficial para a premiação Leon GOTY 2024.</p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
