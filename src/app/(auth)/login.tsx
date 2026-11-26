import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { Lock, Mail, Waves } from 'lucide-react-native';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { useTranslation } from '../../i18n';
import { useAppStore } from '../../store/useAppStore';
import { useToastStore } from '../../store/useToastStore';
import { useTheme } from '../../theme/useTheme';
import { LoginFormValues, loginSchema } from '../../utils/validation';

export default function LoginScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const login = useAppStore((s) => s.login);
  const showToast = useToastStore((s) => s.showToast);
  const [submitting, setSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'amina.benali@aquaclear.org',
      password: 'password123',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setSubmitting(true);
    setTimeout(() => {
      login({ email: data.email });
      setSubmitting(false);
      showToast('Signed in', { message: 'Demonstration session active', variant: 'success' });
      router.replace('/(tabs)');
    }, 450);
  };

  const handleDemoLogin = () => {
    login();
    showToast('Demo mode active', {
      message: 'Signed in as Mediterranean Coastal Watch coordinator',
      variant: 'info',
    });
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={[styles.logoBox, { backgroundColor: theme.primarySoft }]}>
              <Waves size={28} color={theme.primary} />
            </View>
            <Text style={[styles.brand, { color: theme.primary }]}>AQUACLEAR</Text>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              {t.auth.welcomeBack}
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              {t.auth.signInSubtitle}
            </Text>
          </View>

          <Card style={styles.formCard}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label={t.auth.email}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  leftIcon={<Mail size={18} color={theme.textSecondary} />}
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label={t.auth.password}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  isPassword
                  leftIcon={<Lock size={18} color={theme.textSecondary} />}
                  error={errors.password?.message}
                />
              )}
            />

            <Link href="/(auth)/forgot-password" asChild>
              <Pressable style={styles.forgotWrap} hitSlop={8}>
                <Text style={[styles.linkText, { color: theme.primary }]}>
                  {t.auth.forgotPassword}
                </Text>
              </Pressable>
            </Link>

            <Button
              title={t.auth.signIn}
              size="lg"
              fullWidth
              loading={submitting}
              onPress={() => handleSubmit(onSubmit)()}
            />

            <Button
              title={t.auth.demoSignIn}
              variant="secondary"
              size="md"
              fullWidth
              onPress={handleDemoLogin}
            />
          </Card>

          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: theme.textSecondary }]}>
              {t.auth.noAccount}
            </Text>
            <Link href="/(auth)/register" asChild>
              <Pressable hitSlop={8}>
                <Text style={[styles.linkText, { color: theme.primary }]}>
                  {t.auth.createAccount}
                </Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 20,
  },
  header: {
    alignItems: 'center',
    gap: 6,
  },
  logoBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  brand: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 2,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    maxWidth: 290,
  },
  formCard: {
    gap: 14,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
  },
  linkText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontSize: 13.5,
  },
});
