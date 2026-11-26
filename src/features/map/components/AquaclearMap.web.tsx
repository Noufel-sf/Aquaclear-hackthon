import { AlertOctagon, Anchor, Plane } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PALETTE } from '../../../constants/colors';
import { Coordinates, Drone, PollutionZone } from '../../../types';

export interface MapRegion {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

export interface AquaclearMapProps {
  mapRef?: React.RefObject<unknown>;
  region: MapRegion;
  drones: Drone[];
  zones: PollutionZone[];
  userLocation?: Coordinates | null;
  interactive?: boolean;
  onSelectDrone?: (drone: Drone) => void;
  onSelectZone?: (zone: PollutionZone) => void;
  onRegionChangeComplete?: (region: MapRegion) => void;
}

export function AquaclearMap({
  region,
  drones,
  zones,
  userLocation,
  onSelectDrone,
  onSelectZone,
}: AquaclearMapProps) {
  const project = (coords: Coordinates) => {
    const xPct =
      50 + ((coords.longitude - region.longitude) / Math.max(region.longitudeDelta, 0.01)) * 75;
    const yPct =
      50 - ((coords.latitude - region.latitude) / Math.max(region.latitudeDelta, 0.01)) * 75;
    return {
      left: `${Math.max(8, Math.min(88, xPct))}%` as const,
      top: `${Math.max(10, Math.min(86, yPct))}%` as const,
    };
  };

  return (
    <View style={styles.canvas}>
      <View style={styles.coastline} />
      {zones.map((zone) => {
        const pos = project(zone.coordinates);
        const color =
          zone.priority === 'critical'
            ? PALETTE.danger
            : zone.priority === 'high'
              ? PALETTE.warning
              : PALETTE.oceanBlue;
        return (
          <Pressable
            key={zone.id}
            onPress={() => onSelectZone?.(zone)}
            style={[
              styles.zoneBubble,
              pos,
              { borderColor: color, backgroundColor: `${color}30` },
            ]}
          >
            <AlertOctagon size={14} color={color} />
          </Pressable>
        );
      })}

      {drones.map((drone) => {
        const pos = project(drone.coordinates);
        const isMarine = drone.type === 'marine';
        return (
          <Pressable
            key={drone.id}
            onPress={() => onSelectDrone?.(drone)}
            style={[
              styles.dronePin,
              pos,
              {
                backgroundColor: isMarine ? PALETTE.deepNavy : PALETTE.oceanBlue,
                borderColor: drone.status === 'active' ? PALETTE.aqua : PALETTE.white,
              },
            ]}
          >
            {isMarine ? (
              <Anchor size={13} color={PALETTE.aqua} />
            ) : (
              <Plane size={13} color={PALETTE.white} />
            )}
          </Pressable>
        );
      })}

      {userLocation ? (
        <View style={[styles.userDot, project(userLocation)]} />
      ) : null}

      <Text style={styles.waterMark}>Simulated Coastal Grid (Web Preview)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#D6EEF7',
    overflow: 'hidden',
  },
  coastline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '26%',
    backgroundColor: '#E9DFC8',
    borderTopWidth: 3,
    borderTopColor: '#B8D8E3',
  },
  zoneBubble: {
    position: 'absolute',
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -17,
    marginTop: -17,
  },
  dronePin: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -15,
    marginTop: -15,
  },
  userDot: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: PALETTE.oceanBlue,
    borderWidth: 2,
    borderColor: PALETTE.white,
  },
  waterMark: {
    position: 'absolute',
    bottom: 8,
    left: 12,
    fontSize: 11,
    color: '#475569',
    fontWeight: '600',
  },
});
