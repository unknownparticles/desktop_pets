export enum PetAction {
  IDLE = 'IDLE',
  WALK = 'WALK',
  SLEEP = 'SLEEP',
  EAT = 'EAT',
  THINKING = 'THINKING',
  TALKING = 'TALKING',
  DRAGGED = 'DRAGGED'
}

export enum ThemeMode {
  MACOS = 'MACOS',
  WINDOWS = 'WINDOWS'
}

export interface Position {
  x: number;
  y: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'pet';
  text: string;
}

export interface PetConfig {
  name: string;
  color: string;
  personality: string;
}