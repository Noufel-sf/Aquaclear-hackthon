import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PALETTE } from '../../constants/colors';
import { RADIUS } from '../../constants/spacing';
import { useToastStore } from '../../store/useToastStore';
import { useTheme } from '../../theme/useTheme';

export function ToastContainer() {
  const toast = useToastStore((state) => state.toast);
  const hideToast = useToastStore((state) => state.hideToast);
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  if (!toast) return null;

  const accent =
    toast.variant === 'success'
      ? theme.success
      : toast.variant === 'error'
        ? theme.danger
        : toast.variant === 'warning'
          ? theme.warning
          : theme.primary;

  const IconComponent =
    toast.variant === 'success'
      ? CheckCircle2
      : toast.variant === 'error' || toast.variant === 'warning'
        ? AlertCircle
        : Info;

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrapper, { top: Math.max(insets.top + 8, 20) }]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: PALETTE.deepNavy,
            borderColor: accent,
          },
        ]}
      >
        <IconComponent size={20} color={accent} />
        <View style={styles.textWrap}>
          <Text style={styles.title}>{toast.title}</Text>
          {toast.message ? <Text style={styles.message}>{toast.message}</Text> : null}
        </View>
        <Pressable onPress={hideToast} hitSlop={8} accessibilityLabel="Dismiss notification">
          <X size={16} color="#94A3B8" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 999,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 460,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    color: PALETTE.white,
    fontSize: 14,
    fontWeight: '700',
  },
  message: {
    color: '#CBD5E1',
    fontSize: 12,
    marginTop: 2,
  },
});
