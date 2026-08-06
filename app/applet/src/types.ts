export type CategoryType = 'TODOS' | 'AÇÃO' | 'RPG' | 'ESPORTES' | 'ESTRATÉGIA' | 'CYBERPUNK' | 'TERROR';

export interface SystemRequirements {
  os: string;
  processor: string;
  memory: string;
  graphics: string;
  storage: string;
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  likes: number;
}

export interface Game {
  id: string;
  title: string;
  category: CategoryType;
  description: string;
  fullDescription: string;
  image: string;
  heroImage?: string;
  price: number; // 0 for Free
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  isHot?: boolean;
  isNew?: boolean;
  platforms: ('PC' | 'PS5' | 'XBOX' | 'CLOUD')[];
  developer: string;
  releaseDate: string;
  size: string;
  requirements: {
    minimum: SystemRequirements;
    recommended: SystemRequirements;
  };
  reviewsList?: Review[];
  gameplayVideoUrl?: string;
  hasPlayableDemo?: boolean;
}

export interface CartItem {
  game: Game;
  edition: 'Standard' | 'Deluxe Edition' | 'Ultimate Pass';
  price: number;
}

export interface UserNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'update' | 'event' | 'sale' | 'community';
}

export interface UserProfile {
  username: string;
  tag: string;
  avatar: string;
  level: number;
  xp: number;
  maxXp: number;
  walletBalance: number; // in BRL R$
  isVip: boolean;
  vipTier: string;
  ownedGameIds: string[];
  wishlistGameIds: string[];
}

export interface EsportsMatch {
  id: string;
  tournamentName: string;
  gameTitle: string;
  team1: { name: string; tag: string; score: number; logo: string };
  team2: { name: string; tag: string; score: number; logo: string };
  viewers: string;
  status: 'LIVE' | 'EM BREVE' | 'FINALIZADO';
  time: string;
}

export interface Lobby {
  id: string;
  name: string;
  game: string;
  host: string;
  hostAvatar: string;
  players: number;
  maxPlayers: number;
  mode: string;
  ping: number;
  isPrivate: boolean;
}

export interface ForumPost {
  id: string;
  title: string;
  author: string;
  avatar: string;
  category: string;
  likes: number;
  replies: number;
  time: string;
  isPinned?: boolean;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  status: 'Aberto' | 'Em Análise' | 'Resolvido';
  date: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  isAi?: boolean;
}
