import React from 'react';
import { DroneOperationalStatus } from '../../types';
import { Badge, BadgeVariant } from '../ui/Badge';

interface DroneStatusBadgeProps {
  status: DroneOperationalStatus;
}

const STATUS_MAP: Record<DroneOperationalStatus, { label: string; variant: BadgeVariant }> = {
  active: { label: 'Active', variant: 'success' },
  idle: { label: 'Standby', variant: 'primary' },
  charging: { label: 'Charging', variant: 'accent' },
  maintenance: { label: 'Maintenance', variant: 'warning' },
  offline: { label: 'Offline', variant: 'danger' },
};

export function DroneStatusBadge({ status }: DroneStatusBadgeProps) {
  const cfg = STATUS_MAP[status];
  return <Badge label={cfg.label} variant={cfg.variant} dot />;
}
