import { router } from 'expo-router';
import { ArrowLeft, Info } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { DroneCard } from '../../components/domain/DroneCard';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Card } from '../../components/ui/Card';
import { IconButton } from '../../components/ui/IconButton';
import { Tabs } from '../../components/ui/Tabs';
import { useDrones } from '../../hooks/useAquaclearQueries';
import { useTranslation } from '../../i18n';
import { useTheme } from '../../theme/useTheme';
import { DroneType } from '../../types';

type FleetFilter = 'all' | DroneType;

export default function FleetScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const dronesQuery = useDrones();
  const [filter, setFilter] = useState<FleetFilter>('all');

  const filtered = useMemo(() => {
    const list = dronesQuery.data ?? [];
    if (filter === 'all') return list;
    return list.filter((d) => d.type === filter);
  }, [dronesQuery.data, filter]);

  const marineCount = (dronesQuery.data ?? []).filter((d) => d.type === 'marine').length;
  const aerialCount = (dronesQuery.data ?? []).filter((d) => d.type === 'aerial').length;

  return (
    <ScreenContainer
      refreshing={dronesQuery.isRefetching}
      onRefresh={() => dronesQuery.refetch()}
    >
      <View style={styles.topRow}>
        <IconButton
          icon={<ArrowLeft size={20} color={theme.textPrimary} />}
          onPress={() => router.back()}
          accessibilityLabel="Back"
        />
        <Text style={[styles.title, { color: theme.textPrimary }]}>{t.fleet.title}</Text>
      </View>

      <Card style={[styles.noticeCard, { backgroundColor: theme.primarySoft, borderColor: 'transparent' }]}>
        <Info size={18} color={theme.primary} />
        <Text style={[styles.noticeText, { color: theme.primary }]}>
          {t.fleet.telemetryNotice}
        </Text>
      </Card>

      <Tabs
        value={filter}
        onChange={setFilter}
        options={[
          { key: 'all', label: t.common.all, count: (dronesQuery.data ?? []).length },
          { key: 'marine', label: t.fleet.marineDrones, count: marineCount },
          { key: 'aerial', label: t.fleet.aerialDrones, count: aerialCount },
        ]}
      />

      {dronesQuery.isLoading ? (
        <LoadingState />
      ) : (
        <View style={styles.list}>
          {filtered.map((drone) => (
            <DroneCard
              key={drone.id}
              drone={drone}
              onPress={() => router.push(`/fleet/${drone.id}`)}
            />
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
  },
  noticeText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '600',
  },
  list: {
    gap: 12,
  },
});
