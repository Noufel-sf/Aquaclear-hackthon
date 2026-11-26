import { router } from 'expo-router';
import { ArrowLeft, Bell, CheckCheck } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '../../components/feedback/EmptyState';
import { LoadingState } from '../../components/feedback/LoadingState';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { IconButton } from '../../components/ui/IconButton';
import {
  useMarkAllNotificationsRead,
  useNotifications,
} from '../../hooks/useAquaclearQueries';
import { useTheme } from '../../theme/useTheme';

export default function NotificationsScreen() {
  const theme = useTheme();
  const notificationsQuery = useNotifications();
  const markRead = useMarkAllNotificationsRead();

  const items = notificationsQuery.data ?? [];

  return (
    <ScreenContainer>
      <View style={styles.topBar}>
        <View style={styles.left}>
          <IconButton
            icon={<ArrowLeft size={20} color={theme.textPrimary} />}
            onPress={() => router.back()}
            accessibilityLabel="Back"
          />
          <Text style={[styles.title, { color: theme.textPrimary }]}>Notifications</Text>
        </View>
        {items.some((i) => !i.read) ? (
          <Button
            title="Mark read"
            variant="ghost"
            size="sm"
            leftIcon={<CheckCheck size={15} color={theme.primary} />}
            onPress={() => markRead.mutate()}
          />
        ) : null}
      </View>

      {notificationsQuery.isLoading ? (
        <LoadingState />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<Bell size={24} color={theme.primary} />}
          title="No notifications"
          description="You are caught up on fleet and environmental alerts."
        />
      ) : (
        <View style={styles.list}>
          {items.map((item) => (
            <Card
              key={item.id}
              style={[
                styles.card,
                !item.read && { borderColor: theme.primary },
              ]}
            >
              <View style={styles.cardHeader}>
                <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
                  {item.title}
                </Text>
                {!item.read ? <Badge label="New" variant="primary" /> : null}
              </View>
              <Text style={[styles.cardBody, { color: theme.textSecondary }]}>
                {item.body}
              </Text>
              <Text style={[styles.time, { color: theme.textMuted }]}>{item.createdAt}</Text>
            </Card>
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { fontSize: 21, fontWeight: '800' },
  list: { gap: 12 },
  card: { gap: 6 },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitle: { fontSize: 15, fontWeight: '700', flex: 1 },
  cardBody: { fontSize: 13.5, lineHeight: 19 },
  time: { fontSize: 11.5, marginTop: 2 },
});
