import { create } from 'zustand';

type Screen = 'splash' | 'profile' | 'home' | 'english' | 'hindi' | 'math' | 'parent_gateway' | 'parent_dashboard';
type Grade = 'LKG' | 'UKG';

interface AppState {
  currentScreen: Screen;
  coins: number;
  stars: number;
  childName: string;
  avatarId: number;
  grade: Grade | null;
  setScreen: (screen: Screen) => void;
  addCoins: (amount: number) => void;
  addStars: (amount: number) => void;
  setProfile: (name: string, avatarId: number, grade: Grade) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentScreen: 'splash',
  coins: 10,
  stars: 0,
  childName: 'Kiddo',
  avatarId: 1,
  grade: null,
  setScreen: (screen) => set({ currentScreen: screen }),
  addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
  addStars: (amount) => set((state) => ({ stars: state.stars + amount })),
  setProfile: (name, avatarId, grade) => set({ childName: name, avatarId, grade, currentScreen: 'home' }),
}));
