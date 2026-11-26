import { Wrench } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { MaintenanceRecord, MaintenanceSeverity } from '../../types';
import { Badge, BadgeVariant } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface MaintenanceAlertCardProps {
  record: MaintenanceRecord;
  onSchedule?: () => void;
  updating?: boolean;
}

const SEVERITY_BADGE: Record<MaintenanceSeverity, { label: string; variant: BadgeVariant }> = {
  critical: { label: 'Critical', variant: 'danger' },
  warning: { label: 'Attention', variant: 'warning' },
  routine: { label: 'Routine', variant: 'primary' },
};

export function MaintenanceAlertCard({
  record,
  onSchedule,
  updating = false,
}: MaintenanceAlertCardProps) {
  const theme = useTheme();
  const sev = SEVERITY_BADGE[record.severity];

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View
            style={[
              styles.iconBox,
              {
                backgroundColor:
                  record.severity === 'critical'
                    ? theme.dangerSoft
                    : record.severity === 'warning'
                      ? theme.warningSoft
                      : theme.primarySoft,
              },
            ]}
          >
            <Wrench
              size={17}
              color={
                record.severity === 'critical'
                  ? theme.danger
                  : record.severity === 'warning'
                    ? theme.warning
                    : theme.primary
              }
            />
          </View>
          <View style={styles.titleBlock}>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              {record.issueTitle}
            </Text>
            <Text style={[styles.droneMeta, { color: theme.textSecondary }]}>
              {record.droneCode} • {record.droneName} ({record.droneType})
            </Text>
          </View>
        </View>
        <Badge label={sev.label} variant={sev.variant} />
      </View>

      <Text style={[styles.desc, { color: theme.textSecondary }]}>{record.description}</Text>

      <View style={[styles.recBox, { backgroundColor: theme.surfaceElevated }]}>
        <Text style={[styles.recLabel, { color: theme.textPrimary }]}>
          Action: {record.recommendedAction}
        </Text>
      </View>

      <View style={[styles.footer, { borderTopColor: theme.border }]}>
        <View>
          <Text style={[styles.meta, { color: theme.textMuted }]}>
            Detected: {record.detectedAt}
          </Text>
          <Text style={[styles.meta, { color: theme.textSecondary }]}>
            Status: {record.status.replace('_', ' ')}
            {record.scheduledFor ? ` (${record.scheduledFor})` : ''}
          </Text>
        </View>
        {record.status === 'open' && onSchedule ? (
          <Button
            title="Schedule"
            size="sm"
            variant="secondary"
            loading={updating}
            onPress={onSchedule}
          />
        ) : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  droneMeta: {
    fontSize: 12,
    marginTop: 1,
  },
  desc: {
    fontSize: 13,
    lineHeight: 19,
  },
  recBox: {
    padding: 10,
    borderRadius: 10,
  },
  recLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    gap: 8,
  },
  meta: {
    fontSize: 12,
  },
});
