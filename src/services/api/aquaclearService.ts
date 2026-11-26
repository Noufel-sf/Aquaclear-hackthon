import {
  ActivityEvent,
  AIInsight,
  AppNotification,
  DashboardKPIs,
  Drone,
  DroneTelemetry,
  EnvironmentalReport,
  MaintenanceRecord,
  MaintenanceStatus,
  Mission,
  PollutionCategory,
  PollutionZone,
  PriorityLevel,
} from '../../types';
import {
  MOCK_AI_INSIGHTS,
  MOCK_DRONES,
  MOCK_KPIS,
  MOCK_MAINTENANCE,
  MOCK_MISSIONS,
  MOCK_NOTIFICATIONS,
  MOCK_POLLUTION_ZONES,
  MOCK_RECENT_ACTIVITY,
  MOCK_REPORTS,
  MOCK_TELEMETRY,
} from '../mock/mockData';

const delay = (ms = 220) => new Promise((resolve) => setTimeout(resolve, ms));

// In-memory demo state so mutations (new reports, new missions, maintenance updates)
// reflect across screens during the session without claiming real hardware sync.
let dronesState = [...MOCK_DRONES];
let missionsState = [...MOCK_MISSIONS];
let zonesState = [...MOCK_POLLUTION_ZONES];
let reportsState = [...MOCK_REPORTS];
let maintenanceState = [...MOCK_MAINTENANCE];
let notificationsState = [...MOCK_NOTIFICATIONS];
let activityState = [...MOCK_RECENT_ACTIVITY];

export interface CreateMissionInput {
  name: string;
  locationName: string;
  zoneId: string;
  assignedDroneIds: string[];
  priority: PriorityLevel;
  overview: string;
}

export interface CreateReportInput {
  title: string;
  category: PollutionCategory;
  description: string;
  locationName: string;
  latitude: number;
  longitude: number;
  imageUri?: string;
  reportedBy: string;
}

export const aquaclearService = {
  async fetchDashboardKPIs(): Promise<DashboardKPIs> {
    await delay(180);
    const activeDrones = dronesState.filter((d) => d.status === 'active').length;
    const completedMissions =
      MOCK_KPIS.completedCleaningMissions +
      missionsState.filter((m) => m.status === 'completed').length -
      1;
    return {
      ...MOCK_KPIS,
      activeCleaningDrones: activeDrones,
      monitoredPollutedAreas: zonesState.length,
      completedCleaningMissions: completedMissions,
    };
  },

  async fetchDrones(): Promise<Drone[]> {
    await delay(180);
    return [...dronesState];
  },

  async fetchDroneById(id: string): Promise<Drone | undefined> {
    await delay(120);
    return dronesState.find((d) => d.id === id);
  },

  async fetchDroneTelemetry(id: string): Promise<DroneTelemetry | undefined> {
    await delay(120);
    return MOCK_TELEMETRY[id];
  },

  async fetchMissions(): Promise<Mission[]> {
    await delay(180);
    return [...missionsState];
  },

  async fetchMissionById(id: string): Promise<Mission | undefined> {
    await delay(120);
    return missionsState.find((m) => m.id === id);
  },

  async createMission(input: CreateMissionInput): Promise<Mission> {
    await delay(260);
    const assignedDrones = dronesState.filter((d) => input.assignedDroneIds.includes(d.id));
    const newMission: Mission = {
      id: `mis-${Date.now()}`,
      name: input.name,
      locationName: input.locationName,
      zoneId: input.zoneId,
      status: 'scheduled',
      assignedDroneIds: input.assignedDroneIds,
      assignedDroneNames: assignedDrones.map((d) => d.name),
      startTime: 'Scheduled (Pending Dispatch)',
      progressPct: 0,
      wasteCollectedKg: 0,
      targetAreaSqM: 1500,
      priority: input.priority,
      overview: input.overview,
      timeline: [
        { id: 't1', time: 'Pending', label: 'Mission plan queued in demonstration mode', completed: false },
      ],
    };
    missionsState = [newMission, ...missionsState];
    activityState = [
      {
        id: `act-${Date.now()}`,
        type: 'priority_zone',
        title: 'Cleaning mission planned',
        subtitle: `${newMission.name} (${newMission.locationName})`,
        timestamp: 'Just now',
        relatedId: newMission.id,
      },
      ...activityState,
    ];
    return newMission;
  },

  async fetchPollutionZones(): Promise<PollutionZone[]> {
    await delay(150);
    return [...zonesState];
  },

  async fetchReports(): Promise<EnvironmentalReport[]> {
    await delay(180);
    return [...reportsState];
  },

  async fetchReportById(id: string): Promise<EnvironmentalReport | undefined> {
    await delay(120);
    return reportsState.find((r) => r.id === id);
  },

  async createReport(input: CreateReportInput): Promise<EnvironmentalReport> {
    await delay(260);
    const newReport: EnvironmentalReport = {
      id: `rep-${Math.floor(105 + Math.random() * 890)}`,
      title: input.title,
      category: input.category,
      status: 'pending',
      description: input.description,
      locationName: input.locationName,
      coordinates: { latitude: input.latitude, longitude: input.longitude },
      imageUri: input.imageUri,
      reportedBy: input.reportedBy,
      createdAt: 'Just now',
      updatedAt: 'Just now',
    };
    reportsState = [newReport, ...reportsState];
    activityState = [
      {
        id: `act-${Date.now()}`,
        type: 'pollution_report',
        title: 'New pollution report submitted',
        subtitle: `${newReport.title} — ${newReport.locationName}`,
        timestamp: 'Just now',
        relatedId: newReport.id,
      },
      ...activityState,
    ];
    return newReport;
  },

  async fetchAIInsights(): Promise<AIInsight[]> {
    await delay(180);
    return [...MOCK_AI_INSIGHTS];
  },

  async fetchMaintenanceRecords(): Promise<MaintenanceRecord[]> {
    await delay(180);
    return [...maintenanceState];
  },

  async updateMaintenanceStatus(id: string, status: MaintenanceStatus): Promise<MaintenanceRecord> {
    await delay(200);
    maintenanceState = maintenanceState.map((item) =>
      item.id === id
        ? {
            ...item,
            status,
            scheduledFor: status === 'scheduled' ? 'Tomorrow, 09:00' : item.scheduledFor,
          }
        : item
    );
    const updated = maintenanceState.find((item) => item.id === id);
    if (!updated) throw new Error('Maintenance record not found');
    return updated;
  },

  async fetchNotifications(): Promise<AppNotification[]> {
    await delay(120);
    return [...notificationsState];
  },

  async markAllNotificationsRead(): Promise<AppNotification[]> {
    await delay(100);
    notificationsState = notificationsState.map((n) => ({ ...n, read: true }));
    return [...notificationsState];
  },

  async fetchRecentActivity(): Promise<ActivityEvent[]> {
    await delay(150);
    return [...activityState];
  },
};
