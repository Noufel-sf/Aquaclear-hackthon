import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { ArrowLeft, Building2, Lock, Mail, User as UserIcon } from 'lucide-react-native';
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
import { IconButton } from '../../components/ui/IconButton';
import { Input } from '../../components/ui/Input';
import { useTranslation } from '../../i18n';
import { useAppStore } from '../../store/useAppStore';
import { useToastStore } from '../../store/useToastStore';
import { useTheme } from '../../theme/useTheme';
import { RegisterFormValues, registerSchema } from '../../utils/validation';

export default function RegisterScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const login = useAppStore((s) => s.login);
  const showToast = useToastStore((s) => s.showToast);
  const [submitting, setSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      organization: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: RegisterFormValues) => {
    setSubmitting(true);
    setTimeout(() => {
      const initials = data.fullName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      login({
        name: data.fullName,
        email: data.email,
        organizationName: data.organization,
        avatarInitials: initials || 'AQ',
      });
      setSubmitting(false);
      showToast('Account created', {
        message: 'Welcome to AQUACLEAR',
        variant: 'success',
      });
      router.replace('/(tabs)');
    }, 500);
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
          <View style={styles.topRow}>
            <IconButton
              icon={<ArrowLeft size={20} color={theme.textPrimary} />}
              onPress={() => router.back()}
              accessibilityLabel="Back to login"
            />
          </View>

          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              {t.auth.createAccount}
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              {t.auth.registerSubtitle}
            </Text>
          </View>

          <Card style={styles.formCard}>
            <Controller
              control={control}
              name="fullName"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label={t.auth.fullName}
                  placeholder="Amina Benali"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  leftIcon={<UserIcon size={18} color={theme.textSecondary} />}
                  error={errors.fullName?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="organization"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label={t.auth.organization}
                  placeholder="Mediterranean Coastal Watch"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  leftIcon={<Building2 size={18} color={theme.textSecondary} />}
                  error={errors.organization?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label={t.auth.email}
                  placeholder="operator@organization.org"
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
                  placeholder="Minimum 6 characters"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  isPassword
                  leftIcon={<Lock size={18} color={theme.textSecondary} />}
                  error={errors.password?.message}
                />
              )}
            />

            <Button
              title={t.auth.signUp}
              size="lg"
              fullWidth
              loading={submitting}
              onPress={() => handleSubmit(onSubmit)()}
            />
          </Card>

          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: theme.textSecondary }]}>
              {t.auth.haveAccount}
            </Text>
            <Link href="/(auth)/login" asChild>
              <Pressable hitSlop={8}>
                <Text style={[styles.linkText, { color: theme.primary }]}>
                  {t.auth.signIn}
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
    padding: 20,
    gap: 18,
  },
  topRow: {
    flexDirection: 'row',
  },
  header: {
    gap: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
  },
  formCard: {
    gap: 14,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingBottom: 16,
  },
  footerText: {
    fontSize: 13.5,
  },
  linkText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
});
