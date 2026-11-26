import { router } from 'expo-router';
import { FileText, Plus } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ReportCard } from '../../../components/domain/ReportCard';
import { EmptyState } from '../../../components/feedback/EmptyState';
import { LoadingState } from '../../../components/feedback/LoadingState';
import { ScreenContainer } from '../../../components/layout/ScreenContainer';
import { Button } from '../../../components/ui/Button';
import { SearchBar } from '../../../components/ui/SearchBar';
import { Tabs } from '../../../components/ui/Tabs';
import { PALETTE } from '../../../constants/colors';
import { useReports } from '../../../hooks/useAquaclearQueries';
import { useTranslation } from '../../../i18n';
import { useTheme } from '../../../theme/useTheme';
import { ReportStatus } from '../../../types';

type ReportFilter = 'all' | ReportStatus;

export function ReportsScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const reportsQuery = useReports();
  const [tab, setTab] = useState<ReportFilter>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const list = reportsQuery.data ?? [];
    return list.filter((r) => {
      const matchesTab = tab === 'all' || r.status === tab;
      const matchesSearch =
        !search.trim() ||
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.locationName.toLowerCase().includes(search.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [reportsQuery.data, tab, search]);

  return (
    <ScreenContainer
      refreshing={reportsQuery.isRefetching}
      onRefresh={() => reportsQuery.refetch()}
    >
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.textPrimary }]}>{t.reports.title}</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Citizen & operator pollution sightings
          </Text>
        </View>
        <Button
          title={t.reports.createReport}
          size="sm"
          leftIcon={<Plus size={16} color={PALETTE.white} />}
          onPress={() => router.push('/reports/create')}
        />
      </View>

      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search reports or locations..."
      />

      <Tabs
        scrollable
        value={tab}
        onChange={setTab}
        options={[
          { key: 'all', label: t.common.all },
          { key: 'pending', label: t.reports.pending },
          { key: 'under_review', label: t.reports.underReview },
          { key: 'confirmed', label: t.reports.confirmed },
          { key: 'resolved', label: t.reports.resolved },
        ]}
      />

      {reportsQuery.isLoading ? (
        <LoadingState />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<FileText size={24} color={theme.primary} />}
          title={t.common.noResults}
          description="No environmental reports match this filter yet."
          actionLabel={t.reports.createReport}
          onAction={() => router.push('/reports/create')}
        />
      ) : (
        <View style={styles.list}>
          {filtered.map((report) => (
            <ReportCard
              key={report.id}
              report={report}
              onPress={() => router.push(`/reports/${report.id}`)}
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
