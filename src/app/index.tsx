import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';
import { PALETTE } from '../constants/colors';
import { useAppStore } from '../store/useAppStore';

export default function SplashScreen() {
  const hasCompletedOnboarding = useAppStore((s) => s.hasCompletedOnboarding);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);

  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.45);
  const logoOpacity = useSharedValue(0);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 600 });
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.18, { duration: 1400 }),
        withTiming(1, { duration: 1400 })
      ),
      -1,
      true
    );
    pulseOpacity.value = withRepeat(
      withSequence(
        withTiming(0.15, { duration: 1400 }),
        withTiming(0.45, { duration: 1400 })
      ),
      -1,
      true
    );

    const timer = setTimeout(() => {
      if (!hasCompletedOnboarding) {
        router.replace('/(onboarding)');
      } else if (!isAuthenticated) {
        router.replace('/(auth)/login');
      } else {
        router.replace('/(tabs)');
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [hasCompletedOnboarding, isAuthenticated, logoOpacity, pulseOpacity, pulseScale]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: pulseOpacity.value,
  }));

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.pulseRing, pulseStyle]} />
      <Animated.View style={[styles.centerBlock, logoStyle]}>
        <View style={styles.emblem}>
          <Svg width={64} height={64} viewBox="0 0 64 64" fill="none">
            <Circle cx="32" cy="32" r="30" fill="#087EAA" fillOpacity={0.25} />
            <Path
              d="M14 35C18.5 30 23.5 30 28 35C32.5 40 37.5 40 42 35C44.5 32.2 47.2 31.2 50 32"
              stroke="#21C7C5"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            <Path
              d="M18 44C21.5 40.5 25.5 40.5 29 44C32.5 47.5 36.5 47.5 40 44C42 42 44 41.2 46 41.5"
              stroke="#27AE83"
              strokeWidth={3}
              strokeLinecap="round"
            />
            <Circle cx="32" cy="21" r="6" fill="#21C7C5" />
          </Svg>
        </View>
        <Text style={styles.brand}>AQUACLEAR</Text>
        <Text style={styles.tagline}>Autonomous Marine & Environmental Intelligence</Text>
      </Animated.View>
      <Text style={styles.footer}>Version 1.0.0 • Demo Environment</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PALETTE.deepNavy,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  pulseRing: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1.5,
    borderColor: PALETTE.aqua,
  },
  centerBlock: {
    alignItems: 'center',
    gap: 14,
  },
  emblem: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: 'rgba(8, 126, 170, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(33, 199, 197, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    color: PALETTE.white,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 3,
  },
  tagline: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    maxWidth: 260,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    color: '#64748B',
    fontSize: 12,
    fontWeight: '500',
  },
});
