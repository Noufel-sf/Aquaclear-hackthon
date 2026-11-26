export const APP_CONFIG = {
  appName: 'AQUACLEAR',
  version: '1.0.0',
  apiBaseUrl: process.env.EXPO_PUBLIC_API_URL ?? 'https://api.aquaclear.example.com/v1',
  wsTelemetryUrl: process.env.EXPO_PUBLIC_WS_URL ?? 'wss://telemetry.aquaclear.example.com',
  isDemoMode: true,
  defaultMapRegion: {
    latitude: 36.7753,
    longitude: 3.0588,
    latitudeDelta: 0.045,
    longitudeDelta: 0.045,
  } as {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  },
  telemetryRefreshIntervalMs: 15000,
} as const;
