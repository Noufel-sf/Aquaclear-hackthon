import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { RADIUS } from '../../constants/spacing';
import { useTheme } from '../../theme/useTheme';

export type BadgeVariant = 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'neutral';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  dot?: boolean;
  style?: ViewStyle;
}

export function Badge({ label, variant = 'neutral', dot = false, style }: BadgeProps) {
  const theme = useTheme();

  const getColors = () => {
    switch (variant) {
      case 'primary':
        return { bg: theme.primarySoft, text: theme.primary };
      case 'accent':
        return { bg: theme.accentSoft, text: theme.isDark ? theme.accent : '#0C8E8C' };
      case 'success':
        return { bg: theme.successSoft, text: theme.success };
      case 'warning':
        return { bg: theme.warningSoft, text: theme.isDark ? theme.warning : '#B8740E' };
      case 'danger':
        return { bg: theme.dangerSoft, text: theme.danger };
      case 'neutral':
        return { bg: theme.surfaceElevated, text: theme.textSecondary };
    }
  };

  const colors = getColors();

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }, style]}>
      {dot ? <View style={[styles.dot, { backgroundColor: colors.text }]} /> : null}
      <Text style={[styles.text, { color: colors.text }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginEnd: 6,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
