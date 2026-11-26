import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { RADIUS } from '../../constants/spacing';
import { useTheme } from '../../theme/useTheme';

export interface TabOption<T extends string> {
  key: T;
  label: string;
  count?: number;
}

interface TabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  scrollable?: boolean;
}

export function Tabs<T extends string>({
  options,
  value,
  onChange,
  scrollable = false,
}: TabsProps<T>) {
  const theme = useTheme();

  const content = options.map((opt) => {
    const active = opt.key === value;
    return (
      <Pressable
        key={opt.key}
        accessibilityRole="tab"
        accessibilityState={{ selected: active }}
        onPress={() => onChange(opt.key)}
        style={[
          styles.tab,
          !scrollable && styles.tabFlex,
          {
            backgroundColor: active ? theme.surface : 'transparent',
            borderColor: active ? theme.border : 'transparent',
            borderWidth: active ? 1 : 0,
          },
        ]}
      >
        <Text
          style={[
            styles.label,
            { color: active ? theme.textPrimary : theme.textSecondary },
          ]}
          numberOfLines={1}
        >
          {opt.label}
          {typeof opt.count === 'number' ? ` (${opt.count})` : ''}
        </Text>
      </Pressable>
    );
  });

  if (scrollable) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollTrack,
          { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
        ]}
      >
        {content}
      </ScrollView>
    );
  }

  return (
    <View
      style={[
        styles.track,
        { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
      ]}
    >
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: RADIUS.md + 2,
    borderWidth: 1,
    gap: 4,
  },
  scrollTrack: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: RADIUS.md + 2,
    borderWidth: 1,
    gap: 4,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabFlex: {
    flex: 1,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
});
