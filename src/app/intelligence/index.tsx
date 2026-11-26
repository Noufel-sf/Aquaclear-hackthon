import { router } from 'expo-router';
import { ArrowLeft, Info, Sparkles } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';
import { AIInsightCard } from '../../components/domain/AIInsightCard';
import { PollutionZoneCard } from '../../components/domain/PollutionZoneCard';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { IconButton } from '../../components/ui/IconButton';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { PALETTE } from '../../constants/colors';
import { useAIInsights, usePollutionZones } from '../../hooks/useAquaclearQueries';
import { useTranslation } from '../../i18n';
import { useTheme } from '../../theme/useTheme';

const WEEKLY_RECOVERY_DATA = [
  { day: 'Mon', kg: 145 },
  { day: 'Tue', kg: 190 },
  { day: 'Wed', kg: 162 },
  { day: 'Thu', kg: 228 },
  { day: 'Fri', kg: 210 },
  { day: 'Sat', kg: 254 },
  { day: 'Sun', kg: 185 },
];

export default function IntelligenceScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const insightsQuery = useAIInsights();
  const zonesQuery = usePollutionZones();

  const maxKg = 260;

  return (
    <ScreenContainer>
      <View style={styles.topRow}>
        <IconButton
          icon={<ArrowLeft size={20} color={theme.textPrimary} />}
          onPress={() => router.back()}
          accessibilityLabel="Back"
        />
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          {t.intelligence.title}
        </Text>
      </View>

      <Card style={[styles.demoBanner, { backgroundColor: theme.accentSoft, borderColor: 'transparent' }]}>
        <Info size={18} color={theme.isDark ? theme.accent : '#0C8E8C'} />
        <Text style={[styles.demoText, { color: theme.isDark ? theme.accent : '#0C8E8C' }]}>
          {t.intelligence.demoBanner}
        </Text>
      </Card>

      {/* Overall Pollution Assessment + Chart */}
      <Card style={styles.assessmentCard}>
        <View style={styles.assessmentHeader}>
          <View style={styles.assessmentTitleRow}>
            <Sparkles size={18} color={theme.primary} />
            <Text style={[styles.assessmentTitle, { color: theme.textPrimary }]}>
              {t.intelligence.overallAssessment}
            </Text>
          </View>
          <Badge label="Elevated Drift" variant="warning" />
        </View>
        <Text style={[styles.assessmentDesc, { color: theme.textSecondary }]}>
          Simulated 7-day recovery trend across Algiers Bay sectors. East Harbor remains the primary accumulation corridor.
        </Text>

        <View style={styles.chartWrap}>
          <Svg width="100%" height={130} viewBox="0 0 320 130">
            {WEEKLY_RECOVERY_DATA.map((item, idx) => {
              const barHeight = Math.round((item.kg / maxKg) * 82);
              const x = 14 + idx * 44;
              const y = 96 - barHeight;
              return (
                <React.Fragment key={item.day}>
                  <Rect
                    x={x}
                    y={y}
                    width={24}
                    height={barHeight}
                    rx={6}
                    fill={idx === 5 ? PALETTE.aqua : PALETTE.oceanBlue}
                  />
                  <SvgText
                    x={x + 12}
                    y={116}
                    fontSize="11"
                    fill={theme.textSecondary}
                    textAnchor="middle"
                  >
                    {item.day}
                  </SvgText>
                </React.Fragment>
              );
            })}
          </Svg>
        </View>
      </Card>

      {/* AI Recommendations with Explanations */}
      <View>
        <SectionHeader title={t.intelligence.recommendedActions} />
        {insightsQuery.isLoading ? (
          <LoadingState />
        ) : (
          <View style={styles.listGap}>
            {(insightsQuery.data ?? []).map((insight) => (
              <AIInsightCard key={insight.id} insight={insight} showReasoning />
            ))}
          </View>
        )}
      </View>

      {/* Priority Ranking */}
      <View>
        <SectionHeader title={t.intelligence.priorityRanking} />
        <View style={styles.listGap}>
          {(zonesQuery.data ?? []).map((zone) => (
            <PollutionZoneCard
              key={zone.id}
              zone={zone}
              onPress={() => router.push('/(tabs)/map')}
            />
          ))}
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { fontSize: 22, fontWeight: '800' },
  demoBanner: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12 },
  demoText: { flex: 1, fontSize: 12.5, fontWeight: '600' },
  assessmentCard: { gap: 12 },
  assessmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  assessmentTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  assessmentTitle: { fontSize: 16, fontWeight: '700' },
  assessmentDesc: { fontSize: 13, lineHeight: 19 },
  chartWrap: { alignItems: 'center', marginTop: 4 },
  listGap: { gap: 12 },
});
