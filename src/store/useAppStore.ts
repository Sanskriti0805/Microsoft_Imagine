import { create } from 'zustand';

export type Language = 'ASL' | 'ISL' | 'BSL' | 'LSF' | 'DGS';

export interface AppState {
  // Microphone & Connection
  isListening: boolean;
  isConnected: boolean;
  
  // Transcript & Processing
  transcript: string;
  gloss: string;
  subtitles: string;
  
  // Settings
  signingSpeed: number; // 0.5 to 2.0
  selectedLanguage: Language;
  captionsEnabled: boolean;
  demoMode: boolean;
  
  // UI State
  darkMode: boolean;
  highContrast: boolean;
  glossVisible: boolean;
  
  // Actions
  setIsListening: (listening: boolean) => void;
  setTranscript: (text: string) => void;
  setGloss: (text: string) => void;
  setSubtitles: (text: string) => void;
  setSigningSpeed: (speed: number) => void;
  setSelectedLanguage: (lang: Language) => void;
  setCaptionsEnabled: (enabled: boolean) => void;
  setDemoMode: (enabled: boolean) => void;
  toggleDarkMode: () => void;
  toggleHighContrast: () => void;
  toggleGlossVisible: () => void;
  reset: () => void;
}

const initialState = {
  isListening: false,
  isConnected: false,
  transcript: '',
  gloss: '',
  subtitles: '',
  signingSpeed: 1.0,
  selectedLanguage: 'ASL' as Language,
  captionsEnabled: true,
  demoMode: false,
  darkMode: false,
  highContrast: false,
  glossVisible: true,
};

export const useAppStore = create<AppState>((set) => ({
  ...initialState,
  
  setIsListening: (listening) => set({ isListening: listening }),
  setTranscript: (text) => set({ transcript: text }),
  setGloss: (text) => set({ gloss: text }),
  setSubtitles: (text) => set({ subtitles: text }),
  setSigningSpeed: (speed) => set({ signingSpeed: Math.max(0.5, Math.min(2.0, speed)) }),
  setSelectedLanguage: (lang) => set({ selectedLanguage: lang }),
  setCaptionsEnabled: (enabled) => set({ captionsEnabled: enabled }),
  setDemoMode: (enabled) => set({ demoMode: enabled }),
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  toggleHighContrast: () => set((state) => ({ highContrast: !state.highContrast })),
  toggleGlossVisible: () => set((state) => ({ glossVisible: !state.glossVisible })),
  reset: () => set(initialState),
}));

