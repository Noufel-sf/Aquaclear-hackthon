import { Clock, MapPin, Navigation } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { Mission } from '../../types';
import { Badge, BadgeVariant } from '../ui/Badge';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';

interface MissionCardProps {
  mission: Mission;
  onPress?: () => void;
}

const STATUS_BADGE: Record<Mission['status'], { label: string; variant: BadgeVariant }> = {
  active: { label: 'Active', variant: 'success' },
  scheduled: { label: 'Scheduled', variant: 'primary' },
  completed: { label: 'Completed', variant: 'neutral' },
};

export function MissionCard({ mission, onPress }: MissionCardProps) {
  const theme = useTheme();
  const badge = STATUS_BADGE[mission.status];

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleBlock}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>{mission.name}</Text>
          <View style={styles.metaRow}>
            <MapPin size={13} color={theme.textSecondary} />
            <Text style={[styles.metaText, { color: theme.textSecondary }]}>
              {mission.locationName}
            </Text>
          </View>
        </View>
        <Badge label={badge.label} variant={badge.variant} dot={mission.status === 'active'} />
      </View>

      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={[styles.progressLabel, { color: theme.textSecondary }]}>
            {mission.assignedDroneNames.join(', ')}
          </Text>
          <Text style={[styles.progressValue, { color: theme.textPrimary }]}>
            {mission.progressPct}%
          </Text>
        </View>
        <ProgressBar
          progress={mission.progressPct}
          color={mission.status === 'completed' ? theme.success : theme.primary}
        />
      </View>

      <View style={[styles.footer, { borderTopColor: theme.border }]}>
        <View style={styles.metaRow}>
          <Clock size={13} color={theme.textSecondary} />
          <Text style={[styles.metaText, { color: theme.textSecondary }]}>
            {mission.startTime}
          </Text>
        </View>
        <View style={styles.metaRow}>
          <Navigation size={13} color={theme.primary} />
          <Text style={[styles.wasteText, { color: theme.textPrimary }]}>
            {mission.wasteCollectedKg} kg collected
          </Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  titleBlock: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    fontSize: 12,
  },
  progressSection: {
    gap: 6,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: '500',
    flex: 1,
    paddingEnd: 8,
  },
  progressValue: {
    fontSize: 13,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
  },
  wasteText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
