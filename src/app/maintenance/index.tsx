import { router } from 'expo-router';
import { ArrowLeft, CheckCircle2 } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaintenanceAlertCard } from '../../components/domain/MaintenanceAlertCard';
import { EmptyState } from '../../components/feedback/EmptyState';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Card } from '../../components/ui/Card';
import { IconButton } from '../../components/ui/IconButton';
import { Tabs } from '../../components/ui/Tabs';
import {
  useDrones,
  useMaintenanceRecords,
  useUpdateMaintenanceStatus,
} from '../../hooks/useAquaclearQueries';
import { useTranslation } from '../../i18n';
import { useToastStore } from '../../store/useToastStore';
import { useTheme } from '../../theme/useTheme';
import { MaintenanceSeverity } from '../../types';

type MaintenanceFilter = 'all' | MaintenanceSeverity;

export default function MaintenanceScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const showToast = useToastStore((s) => s.showToast);

  const dronesQuery = useDrones();
  const maintenanceQuery = useMaintenanceRecords();
  const updateStatus = useUpdateMaintenanceStatus();
  const [tab, setTab] = useState<MaintenanceFilter>('all');

  const healthCounts = useMemo(() => {
    const drones = dronesQuery.data ?? [];
    return {
      healthy: drones.filter((d) => d.healthStatus === 'healthy').length,
      attention: drones.filter((d) => d.healthStatus === 'attention').length,
      critical: drones.filter((d) => d.healthStatus === 'critical').length,
    };
  }, [dronesQuery.data]);

  const filtered = useMemo(() => {
    const list = maintenanceQuery.data ?? [];
    if (tab === 'all') return list;
    return list.filter((m) => m.severity === tab);
  }, [maintenanceQuery.data, tab]);

  return (
    <ScreenContainer
      refreshing={maintenanceQuery.isRefetching}
      onRefresh={() => maintenanceQuery.refetch()}
    >
      <View style={styles.topRow}>
        <IconButton
          icon={<ArrowLeft size={20} color={theme.textPrimary} />}
          onPress={() => router.back()}
          accessibilityLabel="Back"
        />
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          {t.maintenance.title}
        </Text>
      </View>

      <View style={styles.summaryRow}>
        <Card style={styles.sumCard}>
          <Text style={[styles.sumVal, { color: theme.success }]}>{healthCounts.healthy}</Text>
          <Text style={[styles.sumLabel, { color: theme.textSecondary }]}>
            {t.maintenance.healthy}
          </Text>
        </Card>
        <Card style={styles.sumCard}>
          <Text style={[styles.sumVal, { color: theme.warning }]}>{healthCounts.attention}</Text>
          <Text style={[styles.sumLabel, { color: theme.textSecondary }]}>
            {t.maintenance.attention}
          </Text>
        </Card>
        <Card style={styles.sumCard}>
          <Text style={[styles.sumVal, { color: theme.danger }]}>{healthCounts.critical}</Text>
          <Text style={[styles.sumLabel, { color: theme.textSecondary }]}>
            {t.maintenance.critical}
          </Text>
        </Card>
      </View>

      <Tabs
        value={tab}
        onChange={setTab}
        options={[
          { key: 'all', label: t.common.all },
          { key: 'critical', label: t.maintenance.critical },
          { key: 'warning', label: t.maintenance.attention },
          { key: 'routine', label: t.maintenance.upcoming },
        ]}
      />

      {maintenanceQuery.isLoading ? (
        <LoadingState />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<CheckCircle2 size={24} color={theme.success} />}
          title="All clear"
          description="No maintenance items in this category."
        />
      ) : (
        <View style={styles.list}>
          {filtered.map((rec) => (
            <MaintenanceAlertCard
              key={rec.id}
              record={rec}
              updating={updateStatus.isPending}
              onSchedule={async () => {
                await updateStatus.mutateAsync({ id: rec.id, status: 'scheduled' });
                showToast('Service scheduled', {
                  message: `${rec.droneCode} queued for Tomorrow, 09:00`,
                  variant: 'success',
                });
              }}
            />
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { fontSize: 22, fontWeight: '800' },
  summaryRow: { flexDirection: 'row', gap: 10 },
  sumCard: { flex: 1, alignItems: 'center', gap: 4, paddingVertical: 14 },
  sumVal: { fontSize: 22, fontWeight: '800' },
  sumLabel: { fontSize: 12, fontWeight: '600' },
  list: { gap: 12 },
});
