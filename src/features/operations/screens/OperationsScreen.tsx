import { router } from 'expo-router';
import { Navigation, Plus } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MissionCard } from '../../../components/domain/MissionCard';
import { EmptyState } from '../../../components/feedback/EmptyState';
import { LoadingState } from '../../../components/feedback/LoadingState';
import { ScreenContainer } from '../../../components/layout/ScreenContainer';
import { Button } from '../../../components/ui/Button';
import { SearchBar } from '../../../components/ui/SearchBar';
import { Tabs } from '../../../components/ui/Tabs';
import { PALETTE } from '../../../constants/colors';
import { useMissions } from '../../../hooks/useAquaclearQueries';
import { useTranslation } from '../../../i18n';
import { useTheme } from '../../../theme/useTheme';
import { MissionStatus } from '../../../types';

type MissionFilter = 'all' | MissionStatus;

export function OperationsScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const missionsQuery = useMissions();

  const [tab, setTab] = useState<MissionFilter>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const list = missionsQuery.data ?? [];
    return list.filter((m) => {
      const matchesTab = tab === 'all' || m.status === tab;
      const matchesSearch =
        !search.trim() ||
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.locationName.toLowerCase().includes(search.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [missionsQuery.data, tab, search]);

  const counts = useMemo(() => {
    const list = missionsQuery.data ?? [];
    return {
      all: list.length,
      active: list.filter((m) => m.status === 'active').length,
      scheduled: list.filter((m) => m.status === 'scheduled').length,
      completed: list.filter((m) => m.status === 'completed').length,
    };
  }, [missionsQuery.data]);

  return (
    <ScreenContainer
      refreshing={missionsQuery.isRefetching}
      onRefresh={() => missionsQuery.refetch()}
    >
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            {t.operations.title}
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Fleet coordination & mission tracking
          </Text>
        </View>
        <Button
          title={t.operations.newMission}
          size="sm"
          leftIcon={<Plus size={16} color={PALETTE.white} />}
          onPress={() => router.push('/missions/create')}
        />
      </View>

      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search missions or harbors..."
      />

      <Tabs
        scrollable
        value={tab}
        onChange={setTab}
        options={[
          { key: 'all', label: t.common.all, count: counts.all },
          { key: 'active', label: t.operations.active, count: counts.active },
          { key: 'scheduled', label: t.operations.scheduled, count: counts.scheduled },
          { key: 'completed', label: t.operations.completed, count: counts.completed },
        ]}
      />

      {missionsQuery.isLoading ? (
        <LoadingState message={t.common.loading} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Navigation size={24} color={theme.primary} />}
          title={t.common.noResults}
          description="Try another filter or plan a new cleaning mission."
          actionLabel={t.operations.newMission}
          onAction={() => router.push('/missions/create')}
        />
      ) : (
        <View style={styles.list}>
          {filtered.map((mission) => (
            <MissionCard
              key={mission.id}
              mission={mission}
              onPress={() => router.push(`/missions/${mission.id}`)}
            />
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  list: {
    gap: 12,
  },
});
