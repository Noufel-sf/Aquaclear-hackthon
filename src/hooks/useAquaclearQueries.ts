import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  aquaclearService,
  CreateMissionInput,
  CreateReportInput,
} from '../services/api/aquaclearService';
import { MaintenanceStatus } from '../types';

export const QUERY_KEYS = {
  kpis: ['dashboard', 'kpis'] as const,
  drones: ['drones'] as const,
  drone: (id: string) => ['drones', id] as const,
  droneTelemetry: (id: string) => ['drones', id, 'telemetry'] as const,
  missions: ['missions'] as const,
  mission: (id: string) => ['missions', id] as const,
  zones: ['pollution-zones'] as const,
  reports: ['reports'] as const,
  report: (id: string) => ['reports', id] as const,
  insights: ['ai-insights'] as const,
  maintenance: ['maintenance'] as const,
  notifications: ['notifications'] as const,
  activity: ['activity'] as const,
};

export function useDashboardKPIs() {
  return useQuery({
    queryKey: QUERY_KEYS.kpis,
    queryFn: () => aquaclearService.fetchDashboardKPIs(),
  });
}

export function useDrones() {
  return useQuery({
    queryKey: QUERY_KEYS.drones,
    queryFn: () => aquaclearService.fetchDrones(),
  });
}

export function useDrone(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.drone(id),
    queryFn: () => aquaclearService.fetchDroneById(id),
    enabled: Boolean(id),
  });
}

export function useDroneTelemetry(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.droneTelemetry(id),
    queryFn: () => aquaclearService.fetchDroneTelemetry(id),
    enabled: Boolean(id),
  });
}

export function useMissions() {
  return useQuery({
    queryKey: QUERY_KEYS.missions,
    queryFn: () => aquaclearService.fetchMissions(),
  });
}

export function useMission(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.mission(id),
    queryFn: () => aquaclearService.fetchMissionById(id),
    enabled: Boolean(id),
  });
}

export function useCreateMission() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateMissionInput) => aquaclearService.createMission(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.missions });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.activity });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.kpis });
    },
  });
}

export function usePollutionZones() {
  return useQuery({
    queryKey: QUERY_KEYS.zones,
    queryFn: () => aquaclearService.fetchPollutionZones(),
  });
}

export function useReports() {
  return useQuery({
    queryKey: QUERY_KEYS.reports,
    queryFn: () => aquaclearService.fetchReports(),
  });
}

export function useReport(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.report(id),
    queryFn: () => aquaclearService.fetchReportById(id),
    enabled: Boolean(id),
  });
}

export function useCreateReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateReportInput) => aquaclearService.createReport(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.reports });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.activity });
    },
  });
}

export function useAIInsights() {
  return useQuery({
    queryKey: QUERY_KEYS.insights,
    queryFn: () => aquaclearService.fetchAIInsights(),
  });
}

export function useMaintenanceRecords() {
  return useQuery({
    queryKey: QUERY_KEYS.maintenance,
    queryFn: () => aquaclearService.fetchMaintenanceRecords(),
  });
}

export function useUpdateMaintenanceStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: MaintenanceStatus }) =>
      aquaclearService.updateMaintenanceStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.maintenance });
    },
  });
}

export function useNotifications() {
  return useQuery({
    queryKey: QUERY_KEYS.notifications,
    queryFn: () => aquaclearService.fetchNotifications(),
  });
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => aquaclearService.markAllNotificationsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.notifications });
    },
  });
}

export function useRecentActivity() {
  return useQuery({
    queryKey: QUERY_KEYS.activity,
    queryFn: () => aquaclearService.fetchRecentActivity(),
  });
}
