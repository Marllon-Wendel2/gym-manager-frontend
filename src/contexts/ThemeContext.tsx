import React, { createContext, useContext, ReactNode } from 'react';

export const Colors = {
  primary: '#1A1A1A',
  accent: '#F97316',
  accentDark: '#EA580C',
  background: '#F5F5F5',
  surface: '#FFFFFF',
  border: '#E5E5E5',
  text: '#1A1A1A',
  textSecondary: '#6B7280',
  textLight: '#FFFFFF',
  error: '#EF4444',
  success: '#22C55E',
};

export type ThemeColors = typeof Colors;

const ThemeContext = createContext<ThemeColors>(Colors);

export const useTheme = () => useContext(ThemeContext);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  return (
    <ThemeContext.Provider value={Colors}>
      {children}
    </ThemeContext.Provider>
  );
};
