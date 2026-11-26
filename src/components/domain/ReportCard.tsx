import { Camera, MapPin } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { EnvironmentalReport, ReportStatus } from '../../types';
import { Badge, BadgeVariant } from '../ui/Badge';
import { Card } from '../ui/Card';

interface ReportCardProps {
  report: EnvironmentalReport;
  onPress?: () => void;
}

const STATUS_MAP: Record<ReportStatus, { label: string; variant: BadgeVariant }> = {
  pending: { label: 'Pending', variant: 'warning' },
  under_review: { label: 'Under Review', variant: 'primary' },
  confirmed: { label: 'Confirmed', variant: 'danger' },
  resolved: { label: 'Resolved', variant: 'success' },
};

const CATEGORY_LABELS: Record<EnvironmentalReport['category'], string> = {
  plastic: 'Plastic Waste',
  floating_waste: 'Floating Waste',
  oil: 'Oil Pollution',
  other: 'Other Pollution',
};

export function ReportCard({ report, onPress }: ReportCardProps) {
  const theme = useTheme();
  const statusCfg = STATUS_MAP[report.status];

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <Badge label={CATEGORY_LABELS[report.category]} variant="neutral" />
        <Badge label={statusCfg.label} variant={statusCfg.variant} dot />
      </View>

      <Text style={[styles.title, { color: theme.textPrimary }]} numberOfLines={2}>
        {report.title}
      </Text>
      <Text style={[styles.desc, { color: theme.textSecondary }]} numberOfLines={2}>
        {report.description}
      </Text>

      <View style={[styles.footer, { borderTopColor: theme.border }]}>
        <View style={styles.meta}>
          <MapPin size={12} color={theme.textSecondary} />
          <Text style={[styles.metaText, { color: theme.textSecondary }]} numberOfLines={1}>
            {report.locationName}
          </Text>
        </View>
        <View style={styles.rightMeta}>
          {report.imageUri ? <Camera size={13} color={theme.primary} /> : null}
          <Text style={[styles.metaText, { color: theme.textMuted }]}>{report.createdAt}</Text>
        </View>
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
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  desc: {
    fontSize: 13,
    lineHeight: 19,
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  rightMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
  },
});
