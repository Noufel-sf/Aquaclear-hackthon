import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, MapPin, User } from 'lucide-react-native';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { ErrorState } from '../../components/feedback/ErrorState';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { IconButton } from '../../components/ui/IconButton';
import { useReport } from '../../hooks/useAquaclearQueries';
import { useTheme } from '../../theme/useTheme';

export default function ReportDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const reportQuery = useReport(id ?? '');

  if (reportQuery.isLoading) {
    return (
      <ScreenContainer>
        <LoadingState />
      </ScreenContainer>
    );
  }

  const report = reportQuery.data;
  if (!report) {
    return (
      <ScreenContainer>
        <IconButton
          icon={<ArrowLeft size={20} color={theme.textPrimary} />}
          onPress={() => router.back()}
          accessibilityLabel="Back"
        />
        <ErrorState title="Report not found" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.topBar}>
        <IconButton
          icon={<ArrowLeft size={20} color={theme.textPrimary} />}
          onPress={() => router.back()}
          accessibilityLabel="Back"
        />
        <Badge
          label={report.status.replace('_', ' ').toUpperCase()}
          variant={
            report.status === 'resolved'
              ? 'success'
              : report.status === 'confirmed'
                ? 'danger'
                : report.status === 'under_review'
                  ? 'primary'
                  : 'warning'
          }
        />
      </View>

      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>{report.title}</Text>
        <View style={styles.metaRow}>
          <MapPin size={14} color={theme.textSecondary} />
          <Text style={[styles.meta, { color: theme.textSecondary }]}>
            {report.locationName}
          </Text>
        </View>
      </View>

      {report.imageUri ? (
        <Card padded={false} style={styles.imgCard}>
          <Image source={{ uri: report.imageUri }} style={styles.img} />
        </Card>
      ) : null}

      <Card style={styles.card}>
        <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>Description</Text>
        <Text style={[styles.body, { color: theme.textPrimary }]}>{report.description}</Text>

        <View style={[styles.divider, { borderTopColor: theme.border }]}>
          <View style={styles.infoRow}>
            <User size={14} color={theme.textSecondary} />
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>
              Reported by {report.reportedBy} • {report.createdAt}
            </Text>
          </View>
          <Text style={[styles.infoText, { color: theme.textMuted }]}>
            Coordinates: {report.coordinates.latitude.toFixed(4)}, {report.coordinates.longitude.toFixed(4)}
          </Text>
        </View>

        {report.reviewNotes ? (
          <View style={[styles.noteBox, { backgroundColor: theme.primarySoft }]}>
            <Text style={[styles.noteTitle, { color: theme.primary }]}>Operator Review Notes</Text>
            <Text style={[styles.noteText, { color: theme.textPrimary }]}>{report.reviewNotes}</Text>
          </View>
        ) : null}
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  header: { gap: 6 },
  title: { fontSize: 22, fontWeight: '800' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  meta: { fontSize: 13 },
  imgCard: { overflow: 'hidden' },
  img: { width: '100%', height: 220 },
  card: { gap: 14 },
  sectionLabel: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase' },
  body: { fontSize: 14.5, lineHeight: 22 },
  divider: { paddingTop: 12, borderTopWidth: 1, gap: 6 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  infoText: { fontSize: 12.5 },
  noteBox: { padding: 12, borderRadius: 12, gap: 4 },
  noteTitle: { fontSize: 12, fontWeight: '700' },
  noteText: { fontSize: 13, lineHeight: 19 },
});
