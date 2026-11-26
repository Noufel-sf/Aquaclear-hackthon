export type LanguageCode = 'en' | 'fr' | 'ar';
export type ThemePreference = 'light' | 'dark' | 'system';

export type PriorityLevel = 'critical' | 'high' | 'medium' | 'low';
export type DroneType = 'marine' | 'aerial';
export type DroneOperationalStatus = 'active' | 'idle' | 'charging' | 'maintenance' | 'offline';
export type HealthStatus = 'healthy' | 'attention' | 'critical';
export type MissionStatus = 'active' | 'scheduled' | 'completed';
export type PollutionCategory = 'plastic' | 'floating_waste' | 'oil' | 'other';
export type ReportStatus = 'pending' | 'under_review' | 'confirmed' | 'resolved';
export type MaintenanceSeverity = 'critical' | 'warning' | 'routine';
export type MaintenanceStatus = 'open' | 'scheduled' | 'in_progress' | 'resolved';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Organization {
  id: string;
  name: string;
  type: 'municipality' | 'ngo' | 'research' | 'port_authority';
  region: string;
  activeFleetCount: number;
  memberCount: number;
  verified: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'operator' | 'coordinator' | 'analyst' | 'volunteer';
  organizationId: string;
  organizationName: string;
  avatarInitials: string;
  createdAt: string;
}

export interface Drone {
  id: string;
  code: string;
  name: string;
  type: DroneType;
  status: DroneOperationalStatus;
  battery: number;
  healthStatus: HealthStatus;
  currentMissionId?: string;
  currentMissionName?: string;
  locationName: string;
  coordinates: Coordinates;
  wasteCollectedKg: number;
  flightOrCruiseHours: number;
  missionsCompleted: number;
  lastSyncAt: string;
  isSimulated: true;
}

export interface DroneTelemetry {
  droneId: string;
  timestamp: string;
  battery: number;
  speedLabel: string;
  signalStrengthPct: number;
  temperatureC: number;
  payloadCapacityPct?: number;
  altitudeMeters?: number;
  coordinates: Coordinates;
  isSimulated: true;
}

export interface MissionTimelineEvent {
  id: string;
  time: string;
  label: string;
  completed: boolean;
}

export interface Mission {
  id: string;
  name: string;
  locationName: string;
  zoneId: string;
  status: MissionStatus;
  assignedDroneIds: string[];
  assignedDroneNames: string[];
  startTime: string;
  estimatedEndTime?: string;
  progressPct: number;
  wasteCollectedKg: number;
  targetAreaSqM: number;
  priority: PriorityLevel;
  overview: string;
  timeline: MissionTimelineEvent[];
}

export interface PollutionZone {
  id: string;
  name: string;
  severity: PriorityLevel;
  priority: PriorityLevel;
  estimatedAreaSqM: number;
  detectedAt: string;
  coordinates: Coordinates;
  radiusMeters: number;
  primaryWasteType: PollutionCategory;
  suggestedAction: string;
  status: 'unassigned' | 'cleaning' | 'monitored' | 'cleared';
}

export interface EnvironmentalReport {
  id: string;
  title: string;
  category: PollutionCategory;
  status: ReportStatus;
  description: string;
  locationName: string;
  coordinates: Coordinates;
  imageUri?: string;
  reportedBy: string;
  createdAt: string;
  updatedAt: string;
  reviewNotes?: string;
}

export interface AIInsight {
  id: string;
  title: string;
  priority: PriorityLevel;
  pollutionLevelLabel: string;
  priorityArea: string;
  suggestedAction: string;
  summary: string;
  reasoning: string;
  confidencePct: number;
  trendDeltaPct: number;
  generatedAt: string;
  isDemoData: true;
}

export interface MaintenanceRecord {
  id: string;
  droneId: string;
  droneCode: string;
  droneName: string;
  droneType: DroneType;
  issueTitle: string;
  description: string;
  severity: MaintenanceSeverity;
  status: MaintenanceStatus;
  detectedAt: string;
  scheduledFor?: string;
  recommendedAction: string;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  type: 'mission' | 'report' | 'maintenance' | 'ai_alert';
  read: boolean;
  createdAt: string;
}

export interface ActivityEvent {
  id: string;
  type: 'mission_completed' | 'pollution_report' | 'maintenance_alert' | 'priority_zone';
  title: string;
  subtitle: string;
  timestamp: string;
  relatedId?: string;
}

export interface DashboardKPIs {
  totalWasteCollectedKg: number;
  activeCleaningDrones: number;
  monitoredPollutedAreas: number;
  completedCleaningMissions: number;
}
