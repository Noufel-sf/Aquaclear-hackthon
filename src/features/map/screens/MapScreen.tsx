import * as Location from 'expo-location';
import { router } from 'expo-router';
import {
  Anchor,
  Compass,
  Info,
  Minus,
  Plane,
  Plus,
} from 'lucide-react-native';
import React, { useMemo, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { BatteryIndicator } from '../../../components/domain/BatteryIndicator';
import { DroneStatusBadge } from '../../../components/domain/DroneStatusBadge';
import { Badge } from '../../../components/ui/Badge';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { Button } from '../../../components/ui/Button';
import { IconButton } from '../../../components/ui/IconButton';
import { SearchBar } from '../../../components/ui/SearchBar';
import { PALETTE } from '../../../constants/colors';
import { APP_CONFIG } from '../../../constants/config';
import { useDrones, usePollutionZones } from '../../../hooks/useAquaclearQueries';
import { useTranslation } from '../../../i18n';
import { useToastStore } from '../../../store/useToastStore';
import { useTheme } from '../../../theme/useTheme';
import { Coordinates, Drone, PollutionZone } from '../../../types';
import { AquaclearMap } from '../components/AquaclearMap';

type MapFilter = 'all' | 'marine' | 'aerial' | 'pollution' | 'missions';

export function MapScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const showToast = useToastStore((s) => s.showToast);

  const mapRef = useRef<{ animateToRegion?: (region: typeof APP_CONFIG.defaultMapRegion, duration: number) => void } | null>(null);
  const [region, setRegion] = useState(APP_CONFIG.defaultMapRegion);
  const [filter, setFilter] = useState<MapFilter>('all');
  const [search, setSearch] = useState('');
  const [showLegend, setShowLegend] = useState(false);
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);

  const [selectedDrone, setSelectedDrone] = useState<Drone | null>(null);
  const [selectedZone, setSelectedZone] = useState<PollutionZone | null>(null);

  const dronesQuery = useDrones();
  const zonesQuery = usePollutionZones();

  const filteredDrones = useMemo(() => {
    const list = dronesQuery.data ?? [];
    return list.filter((d) => {
      const matchesSearch =
        !search.trim() ||
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.locationName.toLowerCase().includes(search.toLowerCase());
      if (!matchesSearch) return false;
      if (filter === 'marine') return d.type === 'marine';
      if (filter === 'aerial') return d.type === 'aerial';
      if (filter === 'pollution') return false;
      if (filter === 'missions') return Boolean(d.currentMissionId);
      return true;
    });
  }, [dronesQuery.data, filter, search]);

  const filteredZones = useMemo(() => {
    const list = zonesQuery.data ?? [];
    if (filter === 'marine' || filter === 'aerial') return [];
    return list.filter((z) => {
      const matchesSearch =
        !search.trim() ||
        z.name.toLowerCase().includes(search.toLowerCase());
      if (!matchesSearch) return false;
      if (filter === 'missions') return z.status === 'cleaning';
      return true;
    });
  }, [zonesQuery.data, filter, search]);

  const handleZoom = (factor: number) => {
    const next = {
      ...region,
      latitudeDelta: Math.max(0.006, Math.min(0.25, region.latitudeDelta * factor)),
      longitudeDelta: Math.max(0.006, Math.min(0.25, region.longitudeDelta * factor)),
    };
    setRegion(next);
    mapRef.current?.animateToRegion?.(next, 250);
  };

  const handleLocateMe = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        showToast('Location permission needed', {
          message: 'Enable location access to center on your position',
          variant: 'warning',
        });
        return;
      }
      const pos = await Location.getCurrentPositionAsync({});
      const coords = {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      };
      setUserLocation(coords);
      const next = {
        ...coords,
        latitudeDelta: 0.025,
        longitudeDelta: 0.025,
      };
      setRegion(next);
      mapRef.current?.animateToRegion?.(next, 450);
    } catch {
      showToast('Centered on Algiers Bay', {
        message: 'Using simulated coastal reference coordinates',
        variant: 'info',
      });
      setRegion(APP_CONFIG.defaultMapRegion);
    }
  };

  const filters: { key: MapFilter; label: string }[] = [
    { key: 'all', label: t.map.filterAll },
    { key: 'marine', label: t.map.filterMarine },
    { key: 'aerial', label: t.map.filterAerial },
    { key: 'pollution', label: t.map.filterPollution },
    { key: 'missions', label: t.map.filterMissions },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <AquaclearMap
        mapRef={mapRef as never}
        region={region}
        drones={filteredDrones}
        zones={filteredZones}
        userLocation={userLocation}
        onSelectDrone={(d) => {
          setSelectedZone(null);
          setSelectedDrone(d);
        }}
        onSelectZone={(z) => {
          setSelectedDrone(null);
          setSelectedZone(z);
        }}
        onRegionChangeComplete={(r) => setRegion(r)}
      />

      {/* Top Overlay: Search + Filters */}
      <SafeAreaView pointerEvents="box-none" edges={['top']} style={styles.topOverlay}>
        <View style={styles.searchRow}>
          <View style={styles.searchFlex}>
            <SearchBar
              value={search}
              onChangeText={setSearch}
              placeholder={t.map.searchLocation}
            />
          </View>
          <IconButton
            icon={<Info size={19} color={theme.textPrimary} />}
            onPress={() => setShowLegend((v) => !v)}
            accessibilityLabel={t.map.legend}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {filters.map((f) => {
            const active = f.key === filter;
            return (
              <Pressable
                key={f.key}
                onPress={() => setFilter(f.key)}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: active ? theme.primary : theme.surface,
                    borderColor: active ? theme.primary : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterLabel,
                    { color: active ? PALETTE.white : theme.textPrimary },
                  ]}
                >
                  {f.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.simPillWrap}>
          <Badge label={t.common.simulatedTelemetry} variant="neutral" dot />
        </View>
      </SafeAreaView>

      {/* Legend Card */}
      {showLegend ? (
        <View
          style={[
            styles.legendCard,
            {
              top: insets.top + 135,
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}
        >
          <Text style={[styles.legendTitle, { color: theme.textPrimary }]}>{t.map.legend}</Text>
          <View style={styles.legendItem}>
            <Anchor size={14} color={theme.primary} />
            <Text style={[styles.legendText, { color: theme.textSecondary }]}>
              {t.map.marineDrone}
            </Text>
          </View>
          <View style={styles.legendItem}>
            <Plane size={14} color={theme.primary} />
            <Text style={[styles.legendText, { color: theme.textSecondary }]}>
              {t.map.aerialDrone}
            </Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: PALETTE.danger }]} />
            <Text style={[styles.legendText, { color: theme.textSecondary }]}>
              {t.map.pollutionZone}
            </Text>
          </View>
        </View>
      ) : null}

      {/* Right Map Controls */}
      <View style={styles.controls}>
        <IconButton
          icon={<Plus size={19} color={theme.textPrimary} />}
          onPress={() => handleZoom(0.6)}
          accessibilityLabel="Zoom in"
        />
        <IconButton
          icon={<Minus size={19} color={theme.textPrimary} />}
          onPress={() => handleZoom(1.5)}
          accessibilityLabel="Zoom out"
        />
        <IconButton
          icon={<Compass size={19} color={theme.primary} />}
          onPress={handleLocateMe}
          accessibilityLabel="Center on current location"
        />
      </View>

      {/* Drone Marker Bottom Sheet */}
      <BottomSheet
        visible={Boolean(selectedDrone)}
        onClose={() => setSelectedDrone(null)}
        title={selectedDrone?.name}
        subtitle={`${selectedDrone?.code ?? ''} • ${selectedDrone?.type === 'marine' ? t.map.marineDrone : t.map.aerialDrone}`}
      >
        {selectedDrone ? (
          <View style={styles.sheetContent}>
            <View style={styles.sheetRow}>
              <DroneStatusBadge status={selectedDrone.status} />
              <BatteryIndicator
                level={selectedDrone.battery}
                charging={selectedDrone.status === 'charging'}
              />
            </View>
            <View style={[styles.detailBox, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
              <Text style={[styles.detailLine, { color: theme.textSecondary }]}>
                Mission: <Text style={{ color: theme.textPrimary, fontWeight: '600' }}>{selectedDrone.currentMissionName ?? 'Standby'}</Text>
              </Text>
              <Text style={[styles.detailLine, { color: theme.textSecondary }]}>
                {t.map.coordinates}:{' '}
                <Text style={{ color: theme.textPrimary }}>
                  {selectedDrone.coordinates.latitude.toFixed(4)}, {selectedDrone.coordinates.longitude.toFixed(4)}
                </Text>
              </Text>
              <Text style={[styles.detailLine, { color: theme.textSecondary }]}>
                {t.map.lastUpdate}: <Text style={{ color: theme.textPrimary }}>{selectedDrone.lastSyncAt}</Text>
              </Text>
            </View>
            <Button
              title="Open Drone Profile"
              fullWidth
              onPress={() => {
                const id = selectedDrone.id;
                setSelectedDrone(null);
                router.push(`/fleet/${id}`);
              }}
            />
          </View>
        ) : null}
      </BottomSheet>

      {/* Pollution Zone Bottom Sheet */}
      <BottomSheet
        visible={Boolean(selectedZone)}
        onClose={() => setSelectedZone(null)}
        title={selectedZone?.name}
        subtitle={t.map.pollutionZone}
      >
        {selectedZone ? (
          <View style={styles.sheetContent}>
            <View style={styles.sheetRow}>
              <Badge
                label={`Severity: ${selectedZone.severity.toUpperCase()}`}
                variant={selectedZone.severity === 'critical' ? 'danger' : 'warning'}
              />
              <Badge label={`Status: ${selectedZone.status}`} variant="primary" />
            </View>
            <View style={[styles.detailBox, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
              <Text style={[styles.detailLine, { color: theme.textSecondary }]}>
                {t.map.estimatedArea}:{' '}
                <Text style={{ color: theme.textPrimary, fontWeight: '600' }}>
                  {selectedZone.estimatedAreaSqM.toLocaleString()} m²
                </Text>
              </Text>
              <Text style={[styles.detailLine, { color: theme.textSecondary }]}>
                {t.map.detectedAt}: <Text style={{ color: theme.textPrimary }}>{selectedZone.detectedAt}</Text>
              </Text>
              <Text style={[styles.detailLine, { color: theme.textSecondary }]}>
                {t.map.suggestedAction}: <Text style={{ color: theme.textPrimary }}>{selectedZone.suggestedAction}</Text>
              </Text>
            </View>
            <Button
              title={t.map.dispatchMission}
              fullWidth
              onPress={() => {
                setSelectedZone(null);
                router.push('/missions/create');
              }}
            />
          </View>
        ) : null}
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 14,
    paddingTop: 8,
    gap: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchFlex: { flex: 1 },
  filterRow: {
    gap: 8,
    paddingRight: 16,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  filterLabel: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  simPillWrap: {
    alignSelf: 'flex-start',
  },
  legendCard: {
    position: 'absolute',
    right: 14,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
    width: 170,
  },
  legendTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
  },
  controls: {
    position: 'absolute',
    right: 14,
    bottom: 24,
    gap: 10,
  },
  sheetContent: {
    gap: 14,
  },
  sheetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailBox: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  detailLine: {
    fontSize: 13.5,
    lineHeight: 19,
  },
});
