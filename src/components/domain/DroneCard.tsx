import { Anchor, MapPin, Plane } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { Drone } from '../../types';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { BatteryIndicator } from './BatteryIndicator';
import { DroneStatusBadge } from './DroneStatusBadge';

interface DroneCardProps {
  drone: Drone;
  onPress?: () => void;
}

export function DroneCard({ drone, onPress }: DroneCardProps) {
  const theme = useTheme();
  const isMarine = drone.type === 'marine';

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <View style={styles.identity}>
          <View
            style={[
              styles.typeIcon,
              { backgroundColor: isMarine ? theme.primarySoft : theme.accentSoft },
            ]}
          >
            {isMarine ? (
              <Anchor size={18} color={theme.primary} />
            ) : (
              <Plane size={18} color={theme.isDark ? theme.accent : '#0C8E8C'} />
            )}
          </View>
          <View style={styles.nameWrap}>
            <View style={styles.titleRow}>
              <Text style={[styles.name, { color: theme.textPrimary }]}>{drone.name}</Text>
              <Text style={[styles.code, { color: theme.textMuted }]}>{drone.code}</Text>
            </View>
            <View style={styles.locationRow}>
              <MapPin size={12} color={theme.textSecondary} />
              <Text style={[styles.location, { color: theme.textSecondary }]} numberOfLines={1}>
                {drone.locationName}
              </Text>
            </View>
          </View>
        </View>
        <DroneStatusBadge status={drone.status} />
      </View>

      <View style={[styles.footer, { borderTopColor: theme.border }]}>
        <BatteryIndicator level={drone.battery} charging={drone.status === 'charging'} />
        <Text style={[styles.missionText, { color: theme.textSecondary }]} numberOfLines={1}>
          {drone.currentMissionName ?? 'No active mission'}
        </Text>
        <Badge
          label={drone.healthStatus === 'healthy' ? 'Healthy' : drone.healthStatus === 'attention' ? 'Attention' : 'Critical'}
          variant={
            drone.healthStatus === 'healthy'
              ? 'success'
              : drone.healthStatus === 'attention'
                ? 'warning'
                : 'danger'
          }
        />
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
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameWrap: {
    flex: 1,
    gap: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
  },
  code: {
    fontSize: 12,
    fontWeight: '600',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  location: {
    fontSize: 12,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    gap: 8,
  },
  missionText: {
    flex: 1,
    fontSize: 12,
    marginHorizontal: 4,
  },
});
