import { MD3LightTheme } from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6366f1', // Indigo
    secondary: '#ec4899', // Pink
    tertiary: '#10b981', // Emerald
    surface: '#ffffff',
    background: '#f8fafc',
    error: '#ef4444',
    onPrimary: '#ffffff',
    onSecondary: '#ffffff',
    onSurface: '#1f2937',
    onBackground: '#1f2937',
  },
  roundness: 12,
};

