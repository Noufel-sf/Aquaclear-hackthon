import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { ArrowLeft, Mail } from 'lucide-react-native';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { IconButton } from '../../components/ui/IconButton';
import { Input } from '../../components/ui/Input';
import { useTranslation } from '../../i18n';
import { useToastStore } from '../../store/useToastStore';
import { useTheme } from '../../theme/useTheme';
import { ForgotPasswordFormValues, forgotPasswordSchema } from '../../utils/validation';

export default function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const showToast = useToastStore((s) => s.showToast);
  const [submitting, setSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = (data: ForgotPasswordFormValues) => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      showToast('Reset link queued', {
        message: `Recovery instructions simulated for ${data.email}`,
        variant: 'success',
      });
      router.back();
    }, 450);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.topRow}>
            <IconButton
              icon={<ArrowLeft size={20} color={theme.textPrimary} />}
              onPress={() => router.back()}
              accessibilityLabel="Back"
            />
          </View>

          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              {t.auth.forgotPasswordTitle}
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              {t.auth.forgotPasswordSubtitle}
            </Text>
          </View>

          <Card style={styles.card}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label={t.auth.email}
                  placeholder="operator@aquaclear.org"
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
            <Button
              title={t.auth.sendResetLink}
              size="lg"
              fullWidth
              loading={submitting}
              onPress={() => handleSubmit(onSubmit)()}
            />
          </Card>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  scroll: {
    padding: 20,
    gap: 18,
  },
  topRow: { flexDirection: 'row' },
  header: { gap: 6 },
  title: { fontSize: 25, fontWeight: '800' },
  subtitle: { fontSize: 14, lineHeight: 20 },
  card: { gap: 16 },
});
