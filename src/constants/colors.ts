export const PALETTE = {
  deepNavy: '#0B1F33',
  navySurface: '#122C46',
  navyElevated: '#183756',
  navyBorder: '#23476B',
  oceanBlue: '#087EAA',
  oceanBlueDark: '#06668A',
  oceanBlueLight: '#E6F4F9',
  aqua: '#21C7C5',
  aquaSoft: '#E4F9F8',
  freshGreen: '#27AE83',
  freshGreenSoft: '#E6F7F1',
  background: '#F5F8FA',
  white: '#FFFFFF',
  borderLight: '#E2E8F0',
  textPrimary: '#142B3B',
  textSecondary: '#718096',
  textMuted: '#94A3B8',
  warning: '#F2A93B',
  warningSoft: '#FEF5E7',
  danger: '#E45D5D',
  dangerSoft: '#FDECEC',
} as const;

export interface ThemeColors {
  isDark: boolean;
  background: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  primary: string;
  primarySoft: string;
  accent: string;
  accentSoft: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  navy: string;
  tabBar: string;
  tabBarBorder: string;
}

export const LIGHT_THEME: ThemeColors = {
  isDark: false,
  background: PALETTE.background,
  surface: PALETTE.white,
  surfaceElevated: '#F8FAFC',
  border: PALETTE.borderLight,
  textPrimary: PALETTE.textPrimary,
  textSecondary: PALETTE.textSecondary,
  textMuted: PALETTE.textMuted,
  primary: PALETTE.oceanBlue,
  primarySoft: PALETTE.oceanBlueLight,
  accent: PALETTE.aqua,
  accentSoft: PALETTE.aquaSoft,
  success: PALETTE.freshGreen,
  successSoft: PALETTE.freshGreenSoft,
  warning: PALETTE.warning,
  warningSoft: PALETTE.warningSoft,
  danger: PALETTE.danger,
  dangerSoft: PALETTE.dangerSoft,
  navy: PALETTE.deepNavy,
  tabBar: PALETTE.white,
  tabBarBorder: PALETTE.borderLight,
};

export const DARK_THEME: ThemeColors = {
  isDark: true,
  background: PALETTE.deepNavy,
  surface: PALETTE.navySurface,
  surfaceElevated: PALETTE.navyElevated,
  border: PALETTE.navyBorder,
  textPrimary: '#F1F5F9',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  primary: '#1FA2D1',
  primarySoft: 'rgba(8, 126, 170, 0.22)',
  accent: PALETTE.aqua,
  accentSoft: 'rgba(33, 199, 197, 0.18)',
  success: '#32C494',
  successSoft: 'rgba(39, 174, 131, 0.18)',
  warning: PALETTE.warning,
  warningSoft: 'rgba(242, 169, 59, 0.18)',
  danger: '#F07171',
  dangerSoft: 'rgba(228, 93, 93, 0.18)',
  navy: PALETTE.deepNavy,
  tabBar: '#0E263D',
  tabBarBorder: PALETTE.navyBorder,
};
