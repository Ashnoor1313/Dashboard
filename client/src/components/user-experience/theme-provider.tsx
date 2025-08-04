import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface ThemeContextType {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  accentColor: string;
  setAccentColor: (value: string) => void;
  glassEffect: number;
  setGlassEffect: (value: number) => void;
  reducedMotion: boolean;
  setReducedMotion: (value: boolean) => void;
  initializeTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [accentColor, setAccentColor] = useState("blue-pink");
  const [glassEffect, setGlassEffect] = useState(100);
  const [reducedMotion, setReducedMotion] = useState(false);

  const initializeTheme = () => {
    // Initialize from localStorage or system preferences
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    
    const savedAccentColor = localStorage.getItem('accentColor') || 'blue-pink';
    const savedGlassEffect = parseInt(localStorage.getItem('glassEffect') || '100');
    const savedReducedMotion = localStorage.getItem('reducedMotion') === 'true' || 
                               window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setDarkMode(shouldUseDark);
    setAccentColor(savedAccentColor);
    setGlassEffect(savedGlassEffect);
    setReducedMotion(savedReducedMotion);

    // Apply to DOM
    applyTheme(shouldUseDark, savedAccentColor, savedGlassEffect, savedReducedMotion);
  };

  const applyTheme = (isDark: boolean, accent: string, glass: number, motion: boolean) => {
    // Apply dark mode
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Apply accent color theme
    document.documentElement.setAttribute('data-theme', accent);

    // Apply glass effect
    document.documentElement.style.setProperty('--glass-opacity', `${glass / 100 * 0.1}`);

    // Apply reduced motion
    if (motion) {
      document.documentElement.style.setProperty('--animation-duration', '0s');
    } else {
      document.documentElement.style.setProperty('--animation-duration', '0.3s');
    }
  };

  useEffect(() => {
    initializeTheme();
  }, []);

  useEffect(() => {
    applyTheme(darkMode, accentColor, glassEffect, reducedMotion);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', accentColor);
    localStorage.setItem('accentColor', accentColor);
  }, [accentColor]);

  useEffect(() => {
    document.documentElement.style.setProperty('--glass-opacity', `${glassEffect / 100 * 0.1}`);
    localStorage.setItem('glassEffect', glassEffect.toString());
  }, [glassEffect]);

  useEffect(() => {
    if (reducedMotion) {
      document.documentElement.style.setProperty('--animation-duration', '0s');
    } else {
      document.documentElement.style.setProperty('--animation-duration', '0.3s');
    }
    localStorage.setItem('reducedMotion', reducedMotion.toString());
  }, [reducedMotion]);

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        setDarkMode,
        accentColor,
        setAccentColor,
        glassEffect,
        setGlassEffect,
        reducedMotion,
        setReducedMotion,
        initializeTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}