import { Battery, BatteryCharging, BatteryLow, BatteryWarning } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';

interface BatteryIndicatorProps {
  level: number;
  charging?: boolean;
  compact?: boolean;
}

export function BatteryIndicator({
  level,
  charging = false,
  compact = false,
}: BatteryIndicatorProps) {
  const theme = useTheme();
  const color =
    charging
      ? theme.accent
      : level <= 20
        ? theme.danger
        : level <= 45
          ? theme.warning
          : theme.success;

  const Icon = charging
    ? BatteryCharging
    : level <= 20
      ? BatteryWarning
      : level <= 45
        ? BatteryLow
        : Battery;

  return (
    <View style={styles.row}>
      <Icon size={compact ? 15 : 17} color={color} />
      <Text style={[styles.text, { color, fontSize: compact ? 12 : 13 }]}>{level}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  text: {
    fontWeight: '700',
  },
});
