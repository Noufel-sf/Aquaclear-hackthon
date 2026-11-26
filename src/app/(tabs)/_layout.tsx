import { Tabs } from 'expo-router';
import { FileText, Home, Map as MapIcon, Navigation, User } from 'lucide-react-native';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from '../../i18n';
import { useTheme } from '../../theme/useTheme';

export default function TabsLayout() {
  const { t } = useTranslation();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.tabBar,
          borderTopColor: theme.tabBarBorder,
          borderTopWidth: 1,
          height: 60 + Math.max(insets.bottom, Platform.OS === 'ios' ? 16 : 8),
          paddingTop: 8,
          paddingBottom: Math.max(insets.bottom, 10),
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t.tabs.home,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.pill, focused && { backgroundColor: theme.primarySoft }]}>
              <Home size={20} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: t.tabs.map,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.pill, focused && { backgroundColor: theme.primarySoft }]}>
              <MapIcon size={20} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="operations"
        options={{
          title: t.tabs.operations,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.pill, focused && { backgroundColor: theme.primarySoft }]}>
              <Navigation size={20} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          title: t.tabs.reports,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.pill, focused && { backgroundColor: theme.primarySoft }]}>
              <FileText size={20} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t.tabs.profile,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.pill, focused && { backgroundColor: theme.primarySoft }]}>
              <User size={20} color={color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 999,
  },
});
