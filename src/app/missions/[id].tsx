import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, CheckCircle2, Circle, MapPin, Recycle } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ErrorState } from '../../components/feedback/ErrorState';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { IconButton } from '../../components/ui/IconButton';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { useMission } from '../../hooks/useAquaclearQueries';
import { useTranslation } from '../../i18n';
import { useTheme } from '../../theme/useTheme';

export default function MissionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const theme = useTheme();
  const missionQuery = useMission(id ?? '');

  if (missionQuery.isLoading) {
    return (
      <ScreenContainer>
        <LoadingState />
      </ScreenContainer>
    );
  }

  const mission = missionQuery.data;
  if (!mission) {
    return (
      <ScreenContainer>
        <IconButton
          icon={<ArrowLeft size={20} color={theme.textPrimary} />}
          onPress={() => router.back()}
          accessibilityLabel="Back"
        />
        <ErrorState title="Mission not found" message="This mission record is unavailable." />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.topBar}>
        <IconButton
          icon={<ArrowLeft size={20} color={theme.textPrimary} />}
          onPress={() => router.back()}
          accessibilityLabel="Back"
        />
        <Badge
          label={mission.status.toUpperCase()}
          variant={mission.status === 'active' ? 'success' : mission.status === 'scheduled' ? 'primary' : 'neutral'}
          dot={mission.status === 'active'}
        />
      </View>

      <View style={styles.headerBlock}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>{mission.name}</Text>
        <View style={styles.locRow}>
          <MapPin size={14} color={theme.textSecondary} />
          <Text style={[styles.locText, { color: theme.textSecondary }]}>
            {mission.locationName} • {mission.targetAreaSqM.toLocaleString()} m²
          </Text>
        </View>
      </View>

      <Card style={styles.card}>
        <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>Overview</Text>
        <Text style={[styles.overview, { color: theme.textPrimary }]}>{mission.overview}</Text>
        <View style={styles.progressWrap}>
          <View style={styles.progressTop}>
            <Text style={[styles.progressText, { color: theme.textSecondary }]}>
              {t.operations.progress}
            </Text>
            <Text style={[styles.progressPct, { color: theme.textPrimary }]}>
              {mission.progressPct}%
            </Text>
          </View>
          <ProgressBar progress={mission.progressPct} />
        </View>
        <View style={[styles.statRow, { borderTopColor: theme.border }]}>
          <View style={styles.statItem}>
            <Recycle size={16} color={theme.success} />
            <Text style={[styles.statValue, { color: theme.textPrimary }]}>
              {mission.wasteCollectedKg} kg
            </Text>
            <Text style={[styles.statCaption, { color: theme.textSecondary }]}>
              {t.operations.collectedWaste}
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: theme.textPrimary }]}>
              {mission.startTime}
            </Text>
            <Text style={[styles.statCaption, { color: theme.textSecondary }]}>Start Time</Text>
          </View>
        </View>
      </Card>

      <View>
        <SectionHeader title="Assigned Vehicles" />
        <Card style={styles.vehiclesCard}>
          {mission.assignedDroneIds.map((droneId, idx) => (
            <Pressable
              key={droneId}
              onPress={() => router.push(`/fleet/${droneId}`)}
              style={[
                styles.vehicleRow,
                idx < mission.assignedDroneIds.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.vehicleName, { color: theme.textPrimary }]}>
                {mission.assignedDroneNames[idx] ?? droneId}
              </Text>
              <Text style={[styles.vehicleLink, { color: theme.primary }]}>View Profile</Text>
            </Pressable>
          ))}
        </Card>
      </View>

      <View>
        <SectionHeader title={t.operations.missionTimeline} />
        <Card style={styles.timelineCard}>
          {mission.timeline.map((step) => (
            <View key={step.id} style={styles.timelineRow}>
              {step.completed ? (
                <CheckCircle2 size={18} color={theme.success} />
              ) : (
                <Circle size={18} color={theme.textMuted} />
              )}
              <View style={styles.timelineText}>
                <Text style={[styles.timelineLabel, { color: theme.textPrimary }]}>
                  {step.label}
                </Text>
                <Text style={[styles.timelineTime, { color: theme.textSecondary }]}>
                  {step.time}
                </Text>
              </View>
            </View>
          ))}
        </Card>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerBlock: { gap: 6 },
  title: { fontSize: 23, fontWeight: '800' },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  locText: { fontSize: 13 },
  card: { gap: 14 },
  sectionLabel: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase' },
  overview: { fontSize: 14, lineHeight: 21 },
  progressWrap: { gap: 6 },
  progressTop: { flexDirection: 'row', justifyContent: 'space-between' },
  progressText: { fontSize: 13 },
  progressPct: { fontSize: 14, fontWeight: '700' },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
  },
  statItem: { gap: 3 },
  statValue: { fontSize: 16, fontWeight: '700' },
  statCaption: { fontSize: 12 },
  vehiclesCard: { paddingVertical: 4 },
  vehicleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  vehicleName: { fontSize: 15, fontWeight: '600' },
  vehicleLink: { fontSize: 13, fontWeight: '600' },
  timelineCard: { gap: 14 },
  timelineRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  timelineText: { flex: 1, gap: 2 },
  timelineLabel: { fontSize: 14, fontWeight: '600' },
  timelineTime: { fontSize: 12 },
});
