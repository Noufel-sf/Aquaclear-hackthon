import { router, useLocalSearchParams } from 'expo-router';
import {
  Anchor,
  ArrowLeft,
  Compass,
  Plane,
  Radio,
  Thermometer,
  Wrench,
} from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BatteryIndicator } from '../../components/domain/BatteryIndicator';
import { DroneStatusBadge } from '../../components/domain/DroneStatusBadge';
import { MaintenanceAlertCard } from '../../components/domain/MaintenanceAlertCard';
import { ErrorState } from '../../components/feedback/ErrorState';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { IconButton } from '../../components/ui/IconButton';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { SectionHeader } from '../../components/ui/SectionHeader';
import {
  useDrone,
  useDroneTelemetry,
  useMaintenanceRecords,
} from '../../hooks/useAquaclearQueries';
import { useTranslation } from '../../i18n';
import { useTheme } from '../../theme/useTheme';

export default function DroneDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const theme = useTheme();

  const droneQuery = useDrone(id ?? '');
  const telemetryQuery = useDroneTelemetry(id ?? '');
  const maintenanceQuery = useMaintenanceRecords();

  if (droneQuery.isLoading) {
    return (
      <ScreenContainer>
        <LoadingState />
      </ScreenContainer>
    );
  }

  const drone = droneQuery.data;
  if (!drone) {
    return (
      <ScreenContainer>
        <IconButton
          icon={<ArrowLeft size={20} color={theme.textPrimary} />}
          onPress={() => router.back()}
          accessibilityLabel="Back"
        />
        <ErrorState title="Drone not found" message="Unable to find this vehicle." />
      </ScreenContainer>
    );
  }

  const telemetry = telemetryQuery.data;
  const droneAlerts = (maintenanceQuery.data ?? []).filter((m) => m.droneId === drone.id);
  const isMarine = drone.type === 'marine';

  return (
    <ScreenContainer>
      <View style={styles.topRow}>
        <IconButton
          icon={<ArrowLeft size={20} color={theme.textPrimary} />}
          onPress={() => router.back()}
          accessibilityLabel="Back"
        />
        <Badge label={t.common.simulatedTelemetry} variant="neutral" dot />
      </View>

      <Card style={styles.heroCard}>
        <View style={styles.heroHeader}>
          <View style={[styles.iconBox, { backgroundColor: theme.primarySoft }]}>
            {isMarine ? (
              <Anchor size={24} color={theme.primary} />
            ) : (
              <Plane size={24} color={theme.primary} />
            )}
          </View>
          <View style={styles.heroText}>
            <Text style={[styles.name, { color: theme.textPrimary }]}>{drone.name}</Text>
            <Text style={[styles.code, { color: theme.textSecondary }]}>
              {drone.code} • {isMarine ? t.fleet.marineDrones : t.fleet.aerialDrones}
            </Text>
          </View>
          <DroneStatusBadge status={drone.status} />
        </View>

        <View style={styles.batteryBlock}>
          <View style={styles.batteryTop}>
            <Text style={[styles.subLabel, { color: theme.textSecondary }]}>
              {t.fleet.battery}
            </Text>
            <BatteryIndicator level={drone.battery} charging={drone.status === 'charging'} />
          </View>
          <ProgressBar
            progress={drone.battery}
            color={drone.battery <= 25 ? theme.danger : drone.battery <= 45 ? theme.warning : theme.success}
          />
        </View>
      </Card>

      {telemetry ? (
        <View>
          <SectionHeader title="Connection & Telemetry (Simulated)" />
          <View style={styles.telemetryGrid}>
            <Card style={styles.teleCard}>
              <Radio size={18} color={theme.primary} />
              <Text style={[styles.teleVal, { color: theme.textPrimary }]}>
                {telemetry.signalStrengthPct}%
              </Text>
              <Text style={[styles.teleLabel, { color: theme.textSecondary }]}>Signal Link</Text>
            </Card>
            <Card style={styles.teleCard}>
              <Compass size={18} color={theme.accent} />
              <Text style={[styles.teleVal, { color: theme.textPrimary }]}>
                {telemetry.speedLabel}
              </Text>
              <Text style={[styles.teleLabel, { color: theme.textSecondary }]}>Speed</Text>
            </Card>
            <Card style={styles.teleCard}>
              <Thermometer size={18} color={theme.warning} />
              <Text style={[styles.teleVal, { color: theme.textPrimary }]}>
                {telemetry.temperatureC}°C
              </Text>
              <Text style={[styles.teleLabel, { color: theme.textSecondary }]}>Core Temp</Text>
            </Card>
          </View>
        </View>
      ) : null}

      <View>
        <SectionHeader title={t.fleet.operationalStats} />
        <Card style={styles.statsCard}>
          <View style={styles.statRow}>
            <Text style={[styles.statKey, { color: theme.textSecondary }]}>Missions Completed</Text>
            <Text style={[styles.statVal, { color: theme.textPrimary }]}>
              {drone.missionsCompleted}
            </Text>
          </View>
          <View style={styles.statRow}>
            <Text style={[styles.statKey, { color: theme.textSecondary }]}>Operating Hours</Text>
            <Text style={[styles.statVal, { color: theme.textPrimary }]}>
              {drone.flightOrCruiseHours} hrs
            </Text>
          </View>
          {isMarine ? (
            <View style={styles.statRow}>
              <Text style={[styles.statKey, { color: theme.textSecondary }]}>Waste Collected</Text>
              <Text style={[styles.statVal, { color: theme.success }]}>
                {drone.wasteCollectedKg} kg
              </Text>
            </View>
          ) : null}
          <View style={styles.statRow}>
            <Text style={[styles.statKey, { color: theme.textSecondary }]}>Current Location</Text>
            <Text style={[styles.statVal, { color: theme.textPrimary }]}>{drone.locationName}</Text>
          </View>
        </Card>
      </View>

      <View>
        <SectionHeader
          title={t.fleet.maintenanceAlerts}
          actionLabel="All Maintenance"
          onActionPress={() => router.push('/maintenance')}
        />
        {droneAlerts.length === 0 ? (
          <Card style={styles.healthyCard}>
            <Wrench size={18} color={theme.success} />
            <Text style={[styles.healthyText, { color: theme.textSecondary }]}>
              No open maintenance alerts for this vehicle.
            </Text>
          </Card>
        ) : (
          <View style={styles.alertList}>
            {droneAlerts.map((rec) => (
              <MaintenanceAlertCard key={rec.id} record={rec} />
            ))}
          </View>
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroCard: { gap: 16 },
  heroHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: { flex: 1 },
  name: { fontSize: 19, fontWeight: '800' },
  code: { fontSize: 13, marginTop: 2 },
  batteryBlock: { gap: 8 },
  batteryTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  subLabel: { fontSize: 13, fontWeight: '600' },
  telemetryGrid: { flexDirection: 'row', gap: 10 },
  teleCard: { flex: 1, alignItems: 'center', gap: 6, paddingVertical: 14 },
  teleVal: { fontSize: 16, fontWeight: '700' },
  teleLabel: { fontSize: 11.5 },
  statsCard: { gap: 12 },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statKey: { fontSize: 13.5 },
  statVal: { fontSize: 14, fontWeight: '700' },
  healthyCard: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  healthyText: { fontSize: 13.5, flex: 1 },
  alertList: { gap: 12 },
});
