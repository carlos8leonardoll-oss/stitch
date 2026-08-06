import { Game } from '../types';

export const ASSET_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1ynudb4Ih0e3VKQDsKmQCyAvkiuvznqIPAFVNLnFts3OC5XTafUBpsVP1V_00MrRfOPzNxPnabi8kEORrh9o8qf2Kqz7im2DpqGRNj-2GXA-1zQtWcGKpb1rzag_s9oqKKxpMw8-NgRItITPumWN7ZE0O6TJVUtj4ar9gtLzTV9ZfIDrCC0y96O_umMh9YallV3KHGElR1IF1hoh7qfQAHPhL-Xb7RhIwjGpwnfz6h3g2Th8z714S',
  heroBg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaQtP1oB7_k-yyB1B3SRvljJ-2Uusuw553mJIMxyhdIDy7JPsGLfCIBmWxp2DsdGHikSjfh9K1TckDCggvtl6UT6izSlD8opG7RUE5iCKZHg3C-dIKLG0IjFmGbWM-cF-mEHKjW7UKw1WwkEfm8LDJU4kwrUX1Lr-cdPOd2dmHBqp5qUOmh1ouJfYgeqLJVPJwZ7914fSgBo7wFoynXqbADOEqEj1nNz12CQn784SiE4uaAHbdkJaL',
  actionImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgN2lxFnbs5swQwdg2tHuT6mR6GzqQ7cYxA79KeQj0x-zhoT2qiEJA1d_0KA8_3TJi7ugQjiBU39VhF9A_6UwDWt9PXv43ZXq_CqQcAzzNNwrXnlW-KSnT2MOtE57PtYspfOxnV1_hdUwUHVhVeFee9J3R2N9IszOx928im5wiMmBgmzZRR5MJDO-zV9yqptUpZ__Ih-OMCB5pMqTkrhN-IB2mJXzD6so1PehsEThqccAt05iyMfPF',
  rpgImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqOYcMY0kdtnXY9C56GcxmgfzDTgZ-AA6t8v_gPJnb-ziHYKrLX5l1ud8sxe3asEqgxtIdJHSNzpq1Op0Lu8J1X5gVY_u1h1gw-t8L13fBF-PqrkzyhNlb1pzpAVtG1tCHkFIbMjLeDppPOLPohQ-L5rQqUpRVhwoURgDlJq7CuohTPDfkEiOZlqq7aQLEkszrZF-ewNT2fN_oDx6_2gD_Lr_Wt1t2RCG-g5uljo-1U7MfJEXXT5hZ',
  esportsImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2yY3dAXWD7SyvQA05jgjXdhkMNmbYSSRdnNUQrju6KSrxa4nlc6HL9exOBT6UZHD6LbtNvZYH1SLlcXSpKSxRrv6-beJtyTpDTJD4STl5TXPHJbzRg683-De3ko95fLMsJQB9kCh2PzOrB9NgeYlKYeCW9t5uyljEnNyczupb8F7prbAKUx-2F6qexo4pLWniEZBPz98ucO4dmPyVVVVM9Mtqzbe6wYlS9BeX7w0iS3iDvSAM_vA5'
};

export const INITIAL_GAMES: Game[] = [
  {
    id: 'cybernetic-fury',
    title: 'Cybernetic Fury',
    category: 'AÇÃO',
    description: 'Adrenalina pura e combate intenso em uma arena cibernética de alta velocidade.',
    fullDescription: 'Cybernetic Fury coloca você no centro de uma guerra futurista onde humanos aprimorados ciberneticamente lutam pelo controle de Mega-Tóquio. Com jogabilidade rápida a 144FPS, física de destruição avançada e armas energéticas personalizáveis.',
    image: ASSET_IMAGES.actionImg,
    heroImage: ASSET_IMAGES.heroBg,
    price: 189.90,
    originalPrice: 249.90,
    rating: 4.9,
    reviewsCount: 1420,
    isHot: true,
    isNew: true,
    platforms: ['PC', 'PS5', 'XBOX', 'CLOUD'],
    developer: 'Leon Interactive Studios',
    releaseDate: '2024-05-15',
    size: '65 GB',
    hasPlayableDemo: true,
    requirements: {
      minimum: {
        os: 'Windows 10/11 64-bit',
        processor: 'Intel Core i5-10400F / AMD Ryzen 5 3600',
        memory: '16 GB RAM',
        graphics: 'NVIDIA GeForce RTX 2060 6GB / AMD Radeon RX 5600 XT',
        storage: '70 GB de espaço disponível SSD'
      },
      recommended: {
        os: 'Windows 11 64-bit',
        processor: 'Intel Core i7-12700K / AMD Ryzen 7 7800X3D',
        memory: '32 GB RAM',
        graphics: 'NVIDIA GeForce RTX 4070 Ti 12GB / AMD Radeon RX 7900 XT',
        storage: '70 GB NVMe M.2 SSD'
      }
    },
    reviewsList: [
      {
        id: 'rev-1',
        user: 'ViperPrime',
        avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&h=100&fit=crop',
        rating: 5,
        date: 'Ontem',
        comment: 'Gráficos inacreditáveis e combate muito fluído! A trilha sonora synthwave dá um gás surreal nas partidas competitivas.',
        likes: 342
      },
      {
        id: 'rev-2',
        user: 'ShadowStrike_BR',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'O melhor jogo de ação de 2024. A otimização na Leon Games está impecável.',
        likes: 189
      }
    ]
  },
  {
    id: 'crimson-citadel',
    title: 'Crimson Citadel',
    category: 'RPG',
    description: 'Mundos imersivos e histórias épicas em um reino sob a sombra do Rei Dragão.',
    fullDescription: 'Explore um vasto continente de fantasia sombria, forje alianças com clãs ancestrais, domine magias proibidas e decida o destino do trono de Crimson Citadel. Mais de 120 horas de conteúdo solo e co-op.',
    image: ASSET_IMAGES.rpgImg,
    heroImage: ASSET_IMAGES.rpgImg,
    price: 219.90,
    originalPrice: 299.90,
    rating: 4.8,
    reviewsCount: 3890,
    isHot: true,
    platforms: ['PC', 'PS5', 'XBOX'],
    developer: 'Aethelgard Forge',
    releaseDate: '2024-03-10',
    size: '110 GB',
    hasPlayableDemo: false,
    requirements: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel Core i5-8400 / AMD Ryzen 5 2600',
        memory: '16 GB RAM',
        graphics: 'NVIDIA GTX 1070 8GB',
        storage: '110 GB HDD'
      },
      recommended: {
        os: 'Windows 11 64-bit',
        processor: 'Intel Core i7-11700 / AMD Ryzen 7 5800X',
        memory: '32 GB RAM',
        graphics: 'NVIDIA RTX 3080 10GB',
        storage: '110 GB SSD'
      }
    }
  },
  {
    id: 'apex-arena-league',
    title: 'Apex Arena League',
    category: 'ESPORTES',
    description: 'Competição de alto nível e realismo com física quântica e veículos de hipervelocidade.',
    fullDescription: 'O futuro dos eSports chegou. Pilotagem de precisão em arenas flutuantes, ligas oficiais com premiação semanal e customização total do seu veículo antigravidade.',
    image: ASSET_IMAGES.esportsImg,
    heroImage: ASSET_IMAGES.esportsImg,
    price: 0, // Free to play
    originalPrice: 0,
    rating: 4.7,
    reviewsCount: 8900,
    isHot: true,
    isNew: true,
    platforms: ['PC', 'PS5', 'XBOX', 'CLOUD'],
    developer: 'Leon eSports Lab',
    releaseDate: '2024-06-01',
    size: '42 GB',
    hasPlayableDemo: true,
    requirements: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel Core i3-10100',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 1050 Ti',
        storage: '45 GB SSD'
      },
      recommended: {
        os: 'Windows 11 64-bit',
        processor: 'Intel Core i5-12400',
        memory: '16 GB RAM',
        graphics: 'NVIDIA RTX 3060 12GB',
        storage: '45 GB SSD'
      }
    }
  },
  {
    id: 'quantum-siege',
    title: 'Quantum Siege',
    category: 'ESTRATÉGIA',
    description: 'Estratégia em tempo real com exércitos quânticos e controle territorial.',
    fullDescription: 'Comande exércitos com milhares de unidades em mapas globais destrutíveis. Use manobras táticas de dobra temporal para reescrever o curso da batalha.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&fit=crop',
    price: 149.90,
    originalPrice: 199.90,
    rating: 4.6,
    reviewsCount: 650,
    platforms: ['PC'],
    developer: 'Hexagon Tactics',
    releaseDate: '2024-01-20',
    size: '35 GB',
    hasPlayableDemo: true,
    requirements: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel Core i5-6600K',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 970',
        storage: '40 GB SSD'
      },
      recommended: {
        os: 'Windows 11 64-bit',
        processor: 'Intel Core i7-10700K',
        memory: '16 GB RAM',
        graphics: 'NVIDIA RTX 2070',
        storage: '40 GB SSD'
      }
    }
  },
  {
    id: 'neon-drifters',
    title: 'Neon Drifters 2077',
    category: 'CYBERPUNK',
    description: 'Perseguições alucinantes nas avenidas iluminadas por neon de Neon City.',
    fullDescription: 'Personalize carros cibernéticos com turbos plasmáticos, corra contra inteligências artificiais rebeldes e suba no ranking global da sub-rede.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&fit=crop',
    price: 129.90,
    originalPrice: 159.90,
    rating: 4.8,
    reviewsCount: 2100,
    isNew: true,
    platforms: ['PC', 'PS5', 'XBOX'],
    developer: 'Syndicate Games',
    releaseDate: '2024-04-02',
    size: '50 GB',
    hasPlayableDemo: true,
    requirements: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Ryzen 5 3600',
        memory: '12 GB RAM',
        graphics: 'GTX 1660 Super',
        storage: '55 GB SSD'
      },
      recommended: {
        os: 'Windows 11 64-bit',
        processor: 'Ryzen 7 5700X',
        memory: '16 GB RAM',
        graphics: 'RTX 3070',
        storage: '55 GB NVMe'
      }
    }
  },
  {
    id: 'shadow-protocol',
    title: 'Shadow Protocol: Horror',
    category: 'TERROR',
    description: 'Sobrevivência espacial psicológica em uma estação de pesquisa abandonada.',
    fullDescription: 'Ninguém pode ouvir você gritar no espaço profundo. Resolva enigmas macabros, racione energia de sua lanterna e escape de anomalias biológicas misteriosas.',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&fit=crop',
    price: 89.90,
    rating: 4.5,
    reviewsCount: 940,
    platforms: ['PC', 'PS5'],
    developer: 'Abyssal Studio',
    releaseDate: '2023-11-10',
    size: '28 GB',
    hasPlayableDemo: false,
    requirements: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel i5 7400',
        memory: '8 GB RAM',
        graphics: 'GTX 1060 6GB',
        storage: '30 GB SSD'
      },
      recommended: {
        os: 'Windows 10 64-bit',
        processor: 'Intel i7 9700K',
        memory: '16 GB RAM',
        graphics: 'RTX 2080',
        storage: '30 GB SSD'
      }
    }
  }
];
