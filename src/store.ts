import { create } from 'zustand';

type Screen = 'splash' | 'profile' | 'home' | 'english_menu' | 'english' | 'hindi_menu' | 'hindi' | 'math_menu' | 'math' | 'parent_gateway' | 'parent_dashboard';
type Grade = 'LKG' | 'UKG';
type EnglishMode = 'simple' | 'phonics' | 'words' | 'spelling' | 'quiz' | 'tracing' | 'missing' | 'matching' | 'sounds' | 'song';
type HindiMode = 'swar' | 'vyanjan' | 'words' | 'varnamala' | 'quiz' | 'tracing' | 'missing' | 'matching' | 'sounds' | 'rhymes';
type MathMode = 'counting' | 'recognition' | 'writing' | 'comparison' | 'addition' | 'subtraction' | 'shapes' | 'missing' | 'pattern' | 'quiz';

interface AppState {
  currentScreen: Screen;
  englishMode: EnglishMode | null;
  hindiMode: HindiMode | null;
  mathMode: MathMode | null;
  coins: number;
  stars: number;
  childName: string;
  avatarId: number;
  grade: Grade | null;
  setScreen: (screen: Screen) => void;
  setEnglishMode: (mode: EnglishMode) => void;
  setHindiMode: (mode: HindiMode) => void;
  setMathMode: (mode: MathMode) => void;
  addCoins: (amount: number) => void;
  addStars: (amount: number) => void;
  setProfile: (name: string, avatarId: number, grade: Grade) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentScreen: 'splash',
  englishMode: null,
  hindiMode: null,
  mathMode: null,
  coins: 10,
  stars: 0,
  childName: 'Kiddo',
  avatarId: 1,
  grade: null,
  setScreen: (screen) => set({ currentScreen: screen }),
  setEnglishMode: (mode) => set({ englishMode: mode, currentScreen: 'english' }),
  setHindiMode: (mode) => set({ hindiMode: mode, currentScreen: 'hindi' }),
  setMathMode: (mode) => set({ mathMode: mode, currentScreen: 'math' }),
  addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
  addStars: (amount) => set((state) => ({ stars: state.stars + amount })),
  setProfile: (name, avatarId, grade) => set({ childName: name, avatarId, grade, currentScreen: 'home' }),
}));
