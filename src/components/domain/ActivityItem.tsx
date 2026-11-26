import { CheckCircle2, FileWarning, Sparkles, Wrench } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { ActivityEvent } from '../../types';

interface ActivityItemProps {
  event: ActivityEvent;
  onPress?: () => void;
  isLast?: boolean;
}

export function ActivityItem({ event, onPress, isLast = false }: ActivityItemProps) {
  const theme = useTheme();

  const config = (() => {
    switch (event.type) {
      case 'mission_completed':
        return { bg: theme.successSoft, color: theme.success, Icon: CheckCircle2 };
      case 'pollution_report':
        return { bg: theme.primarySoft, color: theme.primary, Icon: FileWarning };
      case 'maintenance_alert':
        return { bg: theme.warningSoft, color: theme.warning, Icon: Wrench };
      case 'priority_zone':
        return { bg: theme.accentSoft, color: theme.isDark ? theme.accent : '#0C8E8C', Icon: Sparkles };
    }
  })();

  const Icon = config.Icon;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.row,
        !isLast && { borderBottomWidth: 1, borderBottomColor: theme.border },
        pressed && onPress ? { opacity: 0.75 } : undefined,
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: config.bg }]}>
        <Icon size={17} color={config.color} />
      </View>
      <View style={styles.textWrap}>
        <Text style={[styles.title, { color: theme.textPrimary }]} numberOfLines={1}>
          {event.title}
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]} numberOfLines={1}>
          {event.subtitle}
        </Text>
      </View>
      <Text style={[styles.time, { color: theme.textMuted }]}>{event.timestamp}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 12,
  },
  time: {
    fontSize: 11.5,
  },
});
