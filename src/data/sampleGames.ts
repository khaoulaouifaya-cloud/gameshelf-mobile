import type { GameGenre, GameItem } from '../types/game';

export const GAME_GENRES: GameGenre[] = [
  'Action-Aventure',
  'RPG',
  'Plateforme',
  'Course',
  'Stratégie',
  'Indépendant',
];

export const INITIAL_GAMES: GameItem[] = [
  {
    id: 'game-zelda-totk',
    title: 'The Legend of Zelda: Tears of the Kingdom',
    rating: 19,
    genre: 'Action-Aventure',
    notes:
      'Une aventure immense et inventive. La liberté de construire et de résoudre les énigmes renouvelle constamment l’exploration.',
    completed: true,
  },
  {
    id: 'game-hades',
    title: 'Hades',
    rating: 18.5,
    genre: 'Indépendant',
    notes:
      'Un roguelite nerveux porté par une excellente direction artistique et des personnages particulièrement attachants.',
    completed: true,
  },
  {
    id: 'game-persona-5',
    title: 'Persona 5 Royal',
    rating: 18,
    genre: 'RPG',
    notes:
      'Un jeu de rôle généreux au style visuel marquant, avec un système de combat tactique et une histoire très prenante.',
    completed: false,
  },
  {
    id: 'game-mario-kart',
    title: 'Mario Kart 8 Deluxe',
    rating: 17,
    genre: 'Course',
    notes:
      'Des courses accessibles et très amusantes à plusieurs. Le grand choix de circuits donne envie d’y revenir.',
    completed: false,
  },
];
