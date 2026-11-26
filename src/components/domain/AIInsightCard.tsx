import { Sparkles, TrendingUp } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { AIInsight, PriorityLevel } from '../../types';
import { Badge, BadgeVariant } from '../ui/Badge';
import { Card } from '../ui/Card';

interface AIInsightCardProps {
  insight: AIInsight;
  showReasoning?: boolean;
  onPress?: () => void;
}

const PRIORITY_BADGE: Record<PriorityLevel, BadgeVariant> = {
  critical: 'danger',
  high: 'warning',
  medium: 'primary',
  low: 'neutral',
};

export function AIInsightCard({
  insight,
  showReasoning = false,
  onPress,
}: AIInsightCardProps) {
  const theme = useTheme();

  return (
    <Card
      onPress={onPress}
      style={[
        styles.card,
        {
          borderColor: theme.isDark ? theme.border : '#CFE9F3',
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={[styles.aiIcon, { backgroundColor: theme.accentSoft }]}>
            <Sparkles size={16} color={theme.isDark ? theme.accent : '#0C8E8C'} />
          </View>
          <View style={styles.headerText}>
            <Text style={[styles.title, { color: theme.textPrimary }]} numberOfLines={1}>
              {insight.title}
            </Text>
            <Text style={[styles.area, { color: theme.textSecondary }]}>
              {insight.priorityArea} • {insight.pollutionLevelLabel}
            </Text>
          </View>
        </View>
        <Badge
          label={insight.priority.toUpperCase()}
          variant={PRIORITY_BADGE[insight.priority]}
        />
      </View>

      <Text style={[styles.summary, { color: theme.textPrimary }]}>{insight.summary}</Text>

      <View style={[styles.actionBox, { backgroundColor: theme.primarySoft }]}>
        <Text style={[styles.actionLabel, { color: theme.primary }]}>
          Recommended: {insight.suggestedAction}
        </Text>
      </View>

      {showReasoning ? (
        <View style={[styles.reasoningBox, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
          <Text style={[styles.reasoningTitle, { color: theme.textPrimary }]}>
            Explanation & Signals
          </Text>
          <Text style={[styles.reasoningText, { color: theme.textSecondary }]}>
            {insight.reasoning}
          </Text>
        </View>
      ) : null}

      <View style={styles.footer}>
        <View style={styles.trendRow}>
          <TrendingUp size={13} color={theme.textSecondary} />
          <Text style={[styles.meta, { color: theme.textSecondary }]}>
            Confidence {insight.confidencePct}% (Demo)
          </Text>
        </View>
        <Text style={[styles.meta, { color: theme.textMuted }]}>{insight.generatedAt}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },
  aiIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  area: {
    fontSize: 12,
    marginTop: 1,
  },
  summary: {
    fontSize: 13.5,
    lineHeight: 20,
  },
  actionBox: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  reasoningBox: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
  },
  reasoningTitle: {
    fontSize: 12,
    fontWeight: '700',
  },
  reasoningText: {
    fontSize: 12,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  meta: {
    fontSize: 11.5,
  },
});
