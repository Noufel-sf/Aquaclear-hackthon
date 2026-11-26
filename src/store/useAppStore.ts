import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18nManager } from 'react-native';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { MOCK_USER } from '../services/mock/mockData';
import { LanguageCode, ThemePreference, User } from '../types';

interface AppState {
  hasCompletedOnboarding: boolean;
  isAuthenticated: boolean;
  user: User | null;
  language: LanguageCode;
  themePreference: ThemePreference;
  notificationsEnabled: boolean;
  telemetryAlertsEnabled: boolean;
  setOnboardingCompleted: (completed: boolean) => void;
  login: (user?: Partial<User>) => void;
  logout: () => void;
  setLanguage: (language: LanguageCode) => void;
  setThemePreference: (theme: ThemePreference) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setTelemetryAlertsEnabled: (enabled: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      hasCompletedOnboarding: false,
      isAuthenticated: false,
      user: null,
      language: 'en',
      themePreference: 'light',
      notificationsEnabled: true,
      telemetryAlertsEnabled: true,

      setOnboardingCompleted: (completed) => set({ hasCompletedOnboarding: completed }),

      login: (overrides) =>
        set({
          isAuthenticated: true,
          user: {
            ...MOCK_USER,
            ...overrides,
          },
        }),

      logout: () =>
        set({
          isAuthenticated: false,
          user: null,
        }),

      setLanguage: (language) => {
        const shouldBeRTL = language === 'ar';
        if (I18nManager.isRTL !== shouldBeRTL) {
          I18nManager.allowRTL(shouldBeRTL);
          I18nManager.forceRTL(shouldBeRTL);
        }
        set({ language });
      },

      setThemePreference: (themePreference) => set({ themePreference }),
      setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
      setTelemetryAlertsEnabled: (telemetryAlertsEnabled) => set({ telemetryAlertsEnabled }),
    }),
    {
      name: 'aquaclear-app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        language: state.language,
        themePreference: state.themePreference,
        notificationsEnabled: state.notificationsEnabled,
        telemetryAlertsEnabled: state.telemetryAlertsEnabled,
      }),
    }
  )
);
