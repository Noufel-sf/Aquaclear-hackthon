import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { Card } from '../ui/Card';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon: React.ReactNode;
  accentColor?: string;
  trendLabel?: string;
  onPress?: () => void;
  style?: ViewStyle;
}

export function StatCard({
  label,
  value,
  unit,
  icon,
  accentColor,
  trendLabel,
  onPress,
  style,
}: StatCardProps) {
  const theme = useTheme();
  const iconBg = accentColor ? `${accentColor}1A` : theme.primarySoft;

  return (
    <Card onPress={onPress} style={[styles.card, style]}>
      <View style={styles.topRow}>
        <View style={[styles.iconBox, { backgroundColor: iconBg }]}>{icon}</View>
        {trendLabel ? (
          <Text style={[styles.trend, { color: theme.success }]}>{trendLabel}</Text>
        ) : null}
      </View>
      <View style={styles.valueRow}>
        <Text style={[styles.value, { color: theme.textPrimary }]}>{value}</Text>
        {unit ? (
          <Text style={[styles.unit, { color: theme.textSecondary }]}>{unit}</Text>
        ) : null}
      </View>
      <Text style={[styles.label, { color: theme.textSecondary }]} numberOfLines={2}>
        {label}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: '46%',
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trend: {
    fontSize: 11,
    fontWeight: '700',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginTop: 2,
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  unit: {
    fontSize: 12,
    fontWeight: '600',
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
});
