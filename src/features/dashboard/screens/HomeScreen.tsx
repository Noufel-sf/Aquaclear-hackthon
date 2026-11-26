import { router } from 'expo-router';
import {
  Anchor,
  Bell,
  CheckCircle2,
  MapPin,
  Radar,
  Recycle,
  Sparkles,
  Wrench,
} from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ActivityItem } from '../../../components/domain/ActivityItem';
import { AIInsightCard } from '../../../components/domain/AIInsightCard';
import { DroneCard } from '../../../components/domain/DroneCard';
import { StatCard } from '../../../components/domain/StatCard';
import { SkeletonLoader } from '../../../components/feedback/SkeletonLoader';
import { ScreenContainer } from '../../../components/layout/ScreenContainer';
import { Avatar } from '../../../components/ui/Avatar';
import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';
import { IconButton } from '../../../components/ui/IconButton';
import { SectionHeader } from '../../../components/ui/SectionHeader';
import { APP_CONFIG } from '../../../constants/config';
import {
  useAIInsights,
  useDashboardKPIs,
  useDrones,
  useNotifications,
  usePollutionZones,
  useRecentActivity,
} from '../../../hooks/useAquaclearQueries';
import { useTranslation } from '../../../i18n';
import { useAppStore } from '../../../store/useAppStore';
import { useTheme } from '../../../theme/useTheme';
import { AquaclearMap } from '../../map/components/AquaclearMap';

export function HomeScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const user = useAppStore((s) => s.user);

  const kpisQuery = useDashboardKPIs();
  const dronesQuery = useDrones();
  const zonesQuery = usePollutionZones();
  const insightsQuery = useAIInsights();
  const activityQuery = useRecentActivity();
  const notificationsQuery = useNotifications();

  const refreshing =
    kpisQuery.isRefetching ||
    dronesQuery.isRefetching ||
    insightsQuery.isRefetching;

  const onRefresh = () => {
    kpisQuery.refetch();
    dronesQuery.refetch();
    zonesQuery.refetch();
    insightsQuery.refetch();
    activityQuery.refetch();
    notificationsQuery.refetch();
  };

  const unreadCount =
    notificationsQuery.data?.filter((n) => !n.read).length ?? 0;

  const topInsight = insightsQuery.data?.[0];
  const featuredDrones = dronesQuery.data?.slice(0, 3) ?? [];
  const recentEvents = activityQuery.data?.slice(0, 4) ?? [];

  return (
    <ScreenContainer refreshing={refreshing} onRefresh={onRefresh}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Avatar initials={user?.avatarInitials ?? 'AB'} size="md" />
          <View style={styles.greetingWrap}>
            <View style={styles.brandRow}>
              <Text style={[styles.brand, { color: theme.primary }]}>AQUACLEAR</Text>
              <Badge label={t.common.demoBadge} variant="accent" />
            </View>
            <Text style={[styles.greeting, { color: theme.textPrimary }]} numberOfLines={1}>
              {t.home.greeting}, {user?.name?.split(' ')[0] ?? 'Operator'}
            </Text>
          </View>
        </View>
        <View style={styles.notifWrap}>
          <IconButton
            icon={<Bell size={20} color={theme.textPrimary} />}
            onPress={() => router.push('/notifications')}
            accessibilityLabel="Notifications"
          />
          {unreadCount > 0 ? (
            <View style={[styles.unreadDot, { backgroundColor: theme.danger }]} />
          ) : null}
        </View>
      </View>

      {/* Quick Module Shortcuts */}
      <View style={styles.shortcutRow}>
        <Pressable
          onPress={() => router.push('/fleet')}
          style={[styles.shortcutPill, { backgroundColor: theme.surface, borderColor: theme.border }]}
        >
          <Anchor size={15} color={theme.primary} />
          <Text style={[styles.shortcutText, { color: theme.textPrimary }]}>
            {t.fleet.title}
          </Text>
        </Pressable>
        <Pressable
          onPress={() => router.push('/intelligence')}
          style={[styles.shortcutPill, { backgroundColor: theme.surface, borderColor: theme.border }]}
        >
          <Sparkles size={15} color={theme.isDark ? theme.accent : '#0C8E8C'} />
          <Text style={[styles.shortcutText, { color: theme.textPrimary }]}>
            {t.intelligence.title}
          </Text>
        </Pressable>
        <Pressable
          onPress={() => router.push('/maintenance')}
          style={[styles.shortcutPill, { backgroundColor: theme.surface, borderColor: theme.border }]}
        >
          <Wrench size={15} color={theme.warning} />
          <Text style={[styles.shortcutText, { color: theme.textPrimary }]}>
            {t.home.smartMaintenance}
          </Text>
        </Pressable>
      </View>

      {/* Environmental Overview KPIs */}
      <View>
        <SectionHeader title={t.home.overviewTitle} />
        {kpisQuery.isLoading ? (
          <View style={styles.kpiGrid}>
            <SkeletonLoader height={110} style={styles.kpiSkeleton} />
            <SkeletonLoader height={110} style={styles.kpiSkeleton} />
          </View>
        ) : (
          <View style={styles.kpiGrid}>
            <StatCard
              label={t.home.wasteCollected}
              value={kpisQuery.data?.totalWasteCollectedKg ?? 0}
              unit="kg"
              trendLabel="+14% wk"
              accentColor={theme.success}
              icon={<Recycle size={18} color={theme.success} />}
            />
            <StatCard
              label={t.home.activeDrones}
              value={kpisQuery.data?.activeCleaningDrones ?? 0}
              unit={`/ ${dronesQuery.data?.length ?? 6}`}
              accentColor={theme.primary}
              icon={<Radar size={18} color={theme.primary} />}
              onPress={() => router.push('/fleet')}
            />
            <StatCard
              label={t.home.pollutedAreas}
              value={kpisQuery.data?.monitoredPollutedAreas ?? 0}
              accentColor={theme.warning}
              icon={<MapPin size={18} color={theme.warning} />}
              onPress={() => router.push('/(tabs)/map')}
            />
            <StatCard
              label={t.home.completedMissions}
              value={kpisQuery.data?.completedCleaningMissions ?? 0}
              accentColor={theme.accent}
              icon={<CheckCircle2 size={18} color={theme.isDark ? theme.accent : '#0C8E8C'} />}
              onPress={() => router.push('/(tabs)/operations')}
            />
          </View>
        )}
      </View>

      {/* Live Monitoring Preview */}
      <View>
        <SectionHeader
          title={t.home.liveMonitoring}
          actionLabel={t.home.openFullMap}
          onActionPress={() => router.push('/(tabs)/map')}
        />
        <Card padded={false} onPress={() => router.push('/(tabs)/map')} style={styles.mapCard}>
          <View style={styles.mapPreview}>
            <AquaclearMap
              region={APP_CONFIG.defaultMapRegion}
              drones={dronesQuery.data ?? []}
              zones={zonesQuery.data ?? []}
              interactive={false}
            />
            <View style={[styles.mapOverlayBadge, { backgroundColor: 'rgba(11, 31, 51, 0.82)' }]}>
              <Text style={styles.mapOverlayText}>{t.common.simulatedTelemetry}</Text>
            </View>
          </View>
        </Card>
      </View>

      {/* AI Environmental Intelligence */}
      {topInsight ? (
        <View>
          <SectionHeader
            title={t.home.aiInsights}
            actionLabel={t.home.viewAllInsights}
            onActionPress={() => router.push('/intelligence')}
          />
          <AIInsightCard
            insight={topInsight}
            onPress={() => router.push('/intelligence')}
          />
        </View>
      ) : null}

      {/* Fleet Overview */}
      <View>
        <SectionHeader
          title={t.home.fleetOverview}
          actionLabel={t.home.manageFleet}
          onActionPress={() => router.push('/fleet')}
        />
        <View style={styles.listGap}>
          {featuredDrones.map((drone) => (
            <DroneCard
              key={drone.id}
              drone={drone}
              onPress={() => router.push(`/fleet/${drone.id}`)}
            />
          ))}
        </View>
      </View>

      {/* Recent Activity */}
      <View>
        <SectionHeader title={t.home.recentActivity} />
        <Card>
          {recentEvents.map((event, idx) => (
            <ActivityItem
              key={event.id}
              event={event}
              isLast={idx === recentEvents.length - 1}
              onPress={() => {
                if (event.type === 'maintenance_alert') router.push('/maintenance');
                else if (event.type === 'pollution_report' && event.relatedId)
                  router.push(`/reports/${event.relatedId}`);
                else if (event.type === 'mission_completed' && event.relatedId)
                  router.push(`/missions/${event.relatedId}`);
                else router.push('/intelligence');
              }}
            />
          ))}
        </Card>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  greetingWrap: {
    flex: 1,
    gap: 2,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brand: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '800',
  },
  notifWrap: {
    position: 'relative',
  },
  unreadDot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 9,
    height: 9,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  shortcutRow: {
    flexDirection: 'row',
    gap: 8,
  },
  shortcutPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  shortcutText: {
    fontSize: 12,
    fontWeight: '600',
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  kpiSkeleton: {
    flex: 1,
    minWidth: '46%',
  },
  mapCard: {
    overflow: 'hidden',
  },
  mapPreview: {
    height: 185,
    width: '100%',
    position: 'relative',
  },
  mapOverlayBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  mapOverlayText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  listGap: {
    gap: 12,
  },
});
