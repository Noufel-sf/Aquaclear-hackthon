import { useColorScheme } from 'react-native';
import { DARK_THEME, LIGHT_THEME, ThemeColors } from '../constants/colors';
import { useAppStore } from '../store/useAppStore';

export function useTheme(): ThemeColors {
  const systemScheme = useColorScheme();
  const themePreference = useAppStore((state) => state.themePreference);

  const isDark =
    themePreference === 'dark' || (themePreference === 'system' && systemScheme === 'dark');

  return isDark ? DARK_THEME : LIGHT_THEME;
}
