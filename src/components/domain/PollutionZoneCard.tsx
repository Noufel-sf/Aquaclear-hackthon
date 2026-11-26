import { AlertOctagon, MapPin } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { PollutionZone, PriorityLevel } from '../../types';
import { Badge, BadgeVariant } from '../ui/Badge';
import { Card } from '../ui/Card';

interface PollutionZoneCardProps {
  zone: PollutionZone;
  onPress?: () => void;
}

const PRIORITY_VARIANT: Record<PriorityLevel, BadgeVariant> = {
  critical: 'danger',
  high: 'warning',
  medium: 'primary',
  low: 'neutral',
};

export function PollutionZoneCard({ zone, onPress }: PollutionZoneCardProps) {
  const theme = useTheme();

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <AlertOctagon
            size={18}
            color={zone.priority === 'critical' ? theme.danger : theme.warning}
          />
          <Text style={[styles.name, { color: theme.textPrimary }]} numberOfLines={1}>
            {zone.name}
          </Text>
        </View>
        <Badge label={zone.priority.toUpperCase()} variant={PRIORITY_VARIANT[zone.priority]} />
      </View>

      <Text style={[styles.action, { color: theme.textSecondary }]} numberOfLines={2}>
        {zone.suggestedAction}
      </Text>

      <View style={[styles.footer, { borderTopColor: theme.border }]}>
        <View style={styles.meta}>
          <MapPin size={12} color={theme.textSecondary} />
          <Text style={[styles.metaText, { color: theme.textSecondary }]}>
            {zone.estimatedAreaSqM.toLocaleString()} m²
          </Text>
        </View>
        <Text style={[styles.metaText, { color: theme.textMuted }]}>{zone.detectedAt}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
  },
  action: {
    fontSize: 13,
    lineHeight: 19,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
  },
});
