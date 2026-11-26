import { router } from 'expo-router';
import {
  Building2,
  Globe,
  Info,
  LogOut,
  Moon,
  ShieldCheck,
} from 'lucide-react-native';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { ScreenContainer } from '../../../components/layout/ScreenContainer';
import { Avatar } from '../../../components/ui/Avatar';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { ConfirmModal } from '../../../components/ui/ConfirmModal';
import { SectionHeader } from '../../../components/ui/SectionHeader';
import { APP_CONFIG } from '../../../constants/config';
import { useTranslation } from '../../../i18n';
import { MOCK_ORGANIZATION } from '../../../services/mock/mockData';
import { useAppStore } from '../../../store/useAppStore';
import { useToastStore } from '../../../store/useToastStore';
import { useTheme } from '../../../theme/useTheme';
import { LanguageCode, ThemePreference } from '../../../types';

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'ar', label: 'العربية' },
];

export function ProfileScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const showToast = useToastStore((s) => s.showToast);

  const user = useAppStore((s) => s.user);
  const language = useAppStore((s) => s.language);
  const themePreference = useAppStore((s) => s.themePreference);
  const notificationsEnabled = useAppStore((s) => s.notificationsEnabled);
  const telemetryAlertsEnabled = useAppStore((s) => s.telemetryAlertsEnabled);

  const setLanguage = useAppStore((s) => s.setLanguage);
  const setThemePreference = useAppStore((s) => s.setThemePreference);
  const setNotificationsEnabled = useAppStore((s) => s.setNotificationsEnabled);
  const setTelemetryAlertsEnabled = useAppStore((s) => s.setTelemetryAlertsEnabled);
  const logout = useAppStore((s) => s.logout);

  const [logoutConfirm, setLogoutConfirm] = useState(false);

  const handleLanguageChange = (code: LanguageCode) => {
    setLanguage(code);
    showToast('Language updated', {
      message:
        code === 'ar'
          ? 'RTL layout enabled for Arabic'
          : `Interface switched to ${code.toUpperCase()}`,
      variant: 'info',
    });
  };

  const themes: { key: ThemePreference; label: string }[] = [
    { key: 'light', label: t.profile.light },
    { key: 'dark', label: t.profile.dark },
    { key: 'system', label: t.profile.system },
  ];

  return (
    <ScreenContainer>
      <Text style={[styles.screenTitle, { color: theme.textPrimary }]}>
        {t.profile.title}
      </Text>

      {/* User Card */}
      <Card style={styles.profileCard}>
        <Avatar initials={user?.avatarInitials ?? 'AB'} size="lg" />
        <View style={styles.userInfo}>
          <Text style={[styles.userName, { color: theme.textPrimary }]}>
            {user?.name ?? 'Amina Benali'}
          </Text>
          <Text style={[styles.userEmail, { color: theme.textSecondary }]}>
            {user?.email ?? 'amina.benali@aquaclear.org'}
          </Text>
          <View style={styles.badgeRow}>
            <Badge label={user?.role?.toUpperCase() ?? 'COORDINATOR'} variant="primary" />
            <Badge label={t.common.demoBadge} variant="accent" />
          </View>
        </View>
      </Card>

      {/* Organization Info */}
      <View>
        <SectionHeader title={t.profile.organization} />
        <Card style={styles.orgCard}>
          <View style={styles.orgHeader}>
            <View style={[styles.orgIcon, { backgroundColor: theme.primarySoft }]}>
              <Building2 size={20} color={theme.primary} />
            </View>
            <View style={styles.orgText}>
              <Text style={[styles.orgName, { color: theme.textPrimary }]}>
                {user?.organizationName ?? MOCK_ORGANIZATION.name}
              </Text>
              <Text style={[styles.orgRegion, { color: theme.textSecondary }]}>
                {MOCK_ORGANIZATION.region}
              </Text>
            </View>
            <Badge label="Verified" variant="success" />
          </View>
          <View style={[styles.orgStats, { borderTopColor: theme.border }]}>
            <Text style={[styles.orgStatText, { color: theme.textSecondary }]}>
              Fleet: {MOCK_ORGANIZATION.activeFleetCount} vehicles
            </Text>
            <Text style={[styles.orgStatText, { color: theme.textSecondary }]}>
              Team: {MOCK_ORGANIZATION.memberCount} operators
            </Text>
          </View>
        </Card>
      </View>

      {/* Language Selection */}
      <View>
        <SectionHeader title={t.profile.language} />
        <Card style={styles.optionCard}>
          <View style={styles.optionHeader}>
            <Globe size={17} color={theme.primary} />
            <Text style={[styles.optionLabel, { color: theme.textPrimary }]}>
              {t.profile.language} (EN / FR / AR)
            </Text>
          </View>
          <View style={styles.pillRow}>
            {LANGUAGES.map((lang) => {
              const active = language === lang.code;
              return (
                <Pressable
                  key={lang.code}
                  onPress={() => handleLanguageChange(lang.code)}
                  style={[
                    styles.pill,
                    {
                      backgroundColor: active ? theme.primary : theme.surfaceElevated,
                      borderColor: active ? theme.primary : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.pillText,
                      { color: active ? '#FFFFFF' : theme.textPrimary },
                    ]}
                  >
                    {lang.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Card>
      </View>

      {/* Theme Selection */}
      <View>
        <SectionHeader title={t.profile.theme} />
        <Card style={styles.optionCard}>
          <View style={styles.optionHeader}>
            <Moon size={17} color={theme.primary} />
            <Text style={[styles.optionLabel, { color: theme.textPrimary }]}>
              {t.profile.theme}
            </Text>
          </View>
          <View style={styles.pillRow}>
            {themes.map((item) => {
              const active = themePreference === item.key;
              return (
                <Pressable
                  key={item.key}
                  onPress={() => setThemePreference(item.key)}
                  style={[
                    styles.pill,
                    {
                      backgroundColor: active ? theme.primary : theme.surfaceElevated,
                      borderColor: active ? theme.primary : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.pillText,
                      { color: active ? '#FFFFFF' : theme.textPrimary },
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Card>
      </View>

      {/* Preferences */}
      <View>
        <SectionHeader title={t.profile.notifications} />
        <Card style={styles.switchCard}>
          <View style={styles.switchRow}>
            <View style={styles.switchText}>
              <Text style={[styles.switchTitle, { color: theme.textPrimary }]}>
                Mission & Report Alerts
              </Text>
              <Text style={[styles.switchSub, { color: theme.textSecondary }]}>
                Receive updates when reports or missions change status
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: theme.border, true: theme.primary }}
            />
          </View>
          <View style={[styles.switchRow, { borderTopWidth: 1, borderTopColor: theme.border, paddingTop: 12 }]}>
            <View style={styles.switchText}>
              <Text style={[styles.switchTitle, { color: theme.textPrimary }]}>
                Maintenance Warnings
              </Text>
              <Text style={[styles.switchSub, { color: theme.textSecondary }]}>
                Highlight simulated battery and thruster alerts
              </Text>
            </View>
            <Switch
              value={telemetryAlertsEnabled}
              onValueChange={setTelemetryAlertsEnabled}
              trackColor={{ false: theme.border, true: theme.primary }}
            />
          </View>
        </Card>
      </View>

      {/* Privacy & About */}
      <Card style={styles.aboutCard}>
        <View style={styles.aboutRow}>
          <ShieldCheck size={18} color={theme.success} />
          <Text style={[styles.aboutText, { color: theme.textSecondary }]}>
            {t.profile.privacy}: Demonstration mode stores preferences locally on your device.
          </Text>
        </View>
        <View style={styles.aboutRow}>
          <Info size={18} color={theme.primary} />
          <Text style={[styles.aboutText, { color: theme.textSecondary }]}>
            {t.profile.about} • v{APP_CONFIG.version}
          </Text>
        </View>
      </Card>

      <Button
        title={t.profile.logout}
        variant="danger"
        size="lg"
        fullWidth
        leftIcon={<LogOut size={18} color="#FFFFFF" />}
        onPress={() => setLogoutConfirm(true)}
      />

      <ConfirmModal
        visible={logoutConfirm}
        title={t.profile.logout}
        message="Are you sure you want to sign out of AQUACLEAR?"
        confirmLabel={t.profile.logout}
        cancelLabel={t.common.cancel}
        destructive
        onCancel={() => setLogoutConfirm(false)}
        onConfirm={() => {
          setLogoutConfirm(false);
          logout();
          router.replace('/(auth)/login');
        }}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screenTitle: { fontSize: 22, fontWeight: '800' },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  userInfo: { flex: 1, gap: 4 },
  userName: { fontSize: 18, fontWeight: '800' },
  userEmail: { fontSize: 13 },
  badgeRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  orgCard: { gap: 12 },
  orgHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  orgIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orgText: { flex: 1 },
  orgName: { fontSize: 15, fontWeight: '700' },
  orgRegion: { fontSize: 12, marginTop: 1 },
  orgStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
  },
  orgStatText: { fontSize: 12.5, fontWeight: '600' },
  optionCard: { gap: 12 },
  optionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  optionLabel: { fontSize: 14, fontWeight: '600' },
  pillRow: { flexDirection: 'row', gap: 8 },
  pill: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  pillText: { fontSize: 13, fontWeight: '600' },
  switchCard: { gap: 12 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  switchText: { flex: 1, gap: 2 },
  switchTitle: { fontSize: 14, fontWeight: '600' },
  switchSub: { fontSize: 12 },
  aboutCard: { gap: 10 },
  aboutRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  aboutText: { flex: 1, fontSize: 12.5, lineHeight: 18 },
});
