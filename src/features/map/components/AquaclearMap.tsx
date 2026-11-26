import { Anchor, Plane } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Circle, Marker, Region } from 'react-native-maps';
import { PALETTE } from '../../../constants/colors';
import { Coordinates, Drone, PollutionZone } from '../../../types';

export interface AquaclearMapProps {
  mapRef?: React.RefObject<MapView | null>;
  region: Region;
  drones: Drone[];
  zones: PollutionZone[];
  userLocation?: Coordinates | null;
  interactive?: boolean;
  onSelectDrone?: (drone: Drone) => void;
  onSelectZone?: (zone: PollutionZone) => void;
  onRegionChangeComplete?: (region: Region) => void;
}

export function AquaclearMap({
  mapRef,
  region,
  drones,
  zones,
  userLocation,
  interactive = true,
  onSelectDrone,
  onSelectZone,
  onRegionChangeComplete,
}: AquaclearMapProps) {
  return (
    <MapView
      ref={mapRef}
      style={StyleSheet.absoluteFill}
      initialRegion={region}
      scrollEnabled={interactive}
      zoomEnabled={interactive}
      rotateEnabled={interactive}
      pitchEnabled={false}
      showsCompass={false}
      onRegionChangeComplete={onRegionChangeComplete}
    >
      {zones.map((zone) => {
        const strokeColor =
          zone.priority === 'critical'
            ? PALETTE.danger
            : zone.priority === 'high'
              ? PALETTE.warning
              : PALETTE.oceanBlue;
        const fillColor =
          zone.priority === 'critical'
            ? 'rgba(228, 93, 93, 0.22)'
            : zone.priority === 'high'
              ? 'rgba(242, 169, 59, 0.22)'
              : 'rgba(8, 126, 170, 0.18)';

        return (
          <React.Fragment key={zone.id}>
            <Circle
              center={zone.coordinates}
              radius={zone.radiusMeters}
              strokeColor={strokeColor}
              fillColor={fillColor}
              strokeWidth={2}
            />
            <Marker
              coordinate={zone.coordinates}
              title={zone.name}
              description={`${zone.priority.toUpperCase()} • ${zone.estimatedAreaSqM} m²`}
              pinColor={strokeColor}
              onPress={() => onSelectZone?.(zone)}
            />
          </React.Fragment>
        );
      })}

      {drones.map((drone) => {
        const isMarine = drone.type === 'marine';
        return (
          <Marker
            key={drone.id}
            coordinate={drone.coordinates}
            onPress={() => onSelectDrone?.(drone)}
          >
            <View
              style={[
                styles.dronePin,
                {
                  backgroundColor: isMarine ? PALETTE.deepNavy : PALETTE.oceanBlue,
                  borderColor:
                    drone.status === 'active'
                      ? PALETTE.aqua
                      : drone.status === 'maintenance'
                        ? PALETTE.warning
                        : PALETTE.white,
                },
              ]}
            >
              {isMarine ? (
                <Anchor size={14} color={PALETTE.aqua} />
              ) : (
                <Plane size={14} color={PALETTE.white} />
              )}
            </View>
          </Marker>
        );
      })}

      {userLocation ? (
        <Marker coordinate={userLocation} title="Your Location">
          <View style={styles.userDotOuter}>
            <View style={styles.userDotInner} />
          </View>
        </Marker>
      ) : null}
    </MapView>
  );
}

const styles = StyleSheet.create({
  dronePin: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  userDotOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(8, 126, 170, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDotInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: PALETTE.oceanBlue,
    borderWidth: 2,
    borderColor: PALETTE.white,
  },
});
