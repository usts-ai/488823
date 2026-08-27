export type LevelStatus = 'completed' | 'current' | 'locked';

export interface Level {
  id: number;
  title: string;
  subtitle: string;
  xp: number;
  status: LevelStatus;
  reward: string;
  color: string;
  x: number;
  y: number;
}

export interface Reward {
  id: number;
  name: string;
  description: string;
  image: string;
  unlocked: boolean;
}

export interface Stat {
  label: string;
  value: string;
  accent: string;
}

export const player = {
  name: 'Léa',
  level: 7,
  xp: 1840,
  xpMax: 2200,
  streak: 12,
  stars: 48,
  avatar:
    'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=200&h=200&fit=crop&q=80',
};

export const levels: Level[] = [
  {
    id: 1,
    title: 'Premiers pas',
    subtitle: 'Alphabet magique',
    xp: 100,
    status: 'completed',
    reward: 'Étoile bronze',
    color: '#66BB6A',
    x: 18,
    y: 82,
  },
  {
    id: 2,
    title: 'Forêt des mots',
    subtitle: 'Vocabulaire',
    xp: 150,
    status: 'completed',
    reward: 'Badge lecteur',
    color: '#66BB6A',
    x: 42,
    y: 70,
  },
  {
    id: 3,
    title: 'Pont des chiffres',
    subtitle: 'Calculs ludiques',
    xp: 180,
    status: 'completed',
    reward: 'Cristal XP',
    color: '#66BB6A',
    x: 68,
    y: 78,
  },
  {
    id: 4,
    title: 'Île des défis',
    subtitle: 'Quiz éclair',
    xp: 220,
    status: 'completed',
    reward: 'Médaille or',
    color: '#66BB6A',
    x: 82,
    y: 58,
  },
  {
    id: 5,
    title: 'Sommet logique',
    subtitle: 'Raisonnement',
    xp: 260,
    status: 'current',
    reward: 'Couronne',
    color: '#FFD700',
    x: 58,
    y: 46,
  },
  {
    id: 6,
    title: 'Temple secrets',
    subtitle: 'Sciences',
    xp: 300,
    status: 'locked',
    reward: 'Clé dorée',
    color: '#87CEFA',
    x: 32,
    y: 34,
  },
  {
    id: 7,
    title: 'Ciel créatif',
    subtitle: 'Expression',
    xp: 350,
    status: 'locked',
    reward: 'Ailes XP',
    color: '#87CEFA',
    x: 52,
    y: 18,
  },
  {
    id: 8,
    title: 'Royaume final',
    subtitle: 'Boss ultime',
    xp: 500,
    status: 'locked',
    reward: 'Trophée légende',
    color: '#87CEFA',
    x: 78,
    y: 12,
  },
];

export const rewards: Reward[] = [
  {
    id: 1,
    name: 'Étoile bronze',
    description: 'Premier parcours terminé',
    image:
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=300&fit=crop&q=80',
    unlocked: true,
  },
  {
    id: 2,
    name: 'Badge lecteur',
    description: '50 mots maîtrisés',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop&q=80',
    unlocked: true,
  },
  {
    id: 3,
    name: 'Médaille or',
    description: 'Série de 10 réussites',
    image:
      'https://images.unsplash.com/photo-1588072432836-e10032774350?w=400&h=300&fit=crop&q=80',
    unlocked: true,
  },
  {
    id: 4,
    name: 'Couronne',
    description: 'Niveau 7 atteint',
    image:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop&q=80',
    unlocked: false,
  },
];

export const stats: Stat[] = [
  { label: 'Niveaux', value: '4/8', accent: '#66BB6A' },
  { label: 'Série', value: '12 j', accent: '#FFD700' },
  { label: 'Étoiles', value: '48', accent: '#87CEFA' },
  { label: 'Rang', value: 'Or', accent: '#FFD700' },
];

export const navLinks = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'plateau', label: 'Plateau' },
  { id: 'progression', label: 'Progression' },
  { id: 'recompenses', label: 'Récompenses' },
];
