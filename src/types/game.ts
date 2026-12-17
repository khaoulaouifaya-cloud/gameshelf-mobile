export type GameGenre =
  | 'Action-Aventure'
  | 'RPG'
  | 'Plateforme'
  | 'Course'
  | 'Stratégie'
  | 'Indépendant';

export interface GameItem {
  id: string;
  title: string;
  rating: number;
  genre: GameGenre;
  notes: string;
  completed: boolean;
}

export interface GameFormValues {
  title: string;
  rating: string;
  genre: GameGenre | '';
  notes: string;
  completed: boolean;
}
