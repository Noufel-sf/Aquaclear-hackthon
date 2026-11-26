import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PALETTE } from '../../constants/colors';
import { useTheme } from '../../theme/useTheme';

interface AvatarProps {
  initials: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ initials, size = 'md' }: AvatarProps) {
  const theme = useTheme();
  const dim = size === 'sm' ? 34 : size === 'lg' ? 60 : 42;
  const fontSize = size === 'sm' ? 12 : size === 'lg' ? 20 : 14;

  return (
    <View
      style={[
        styles.circle,
        {
          width: dim,
          height: dim,
          borderRadius: dim / 2,
          backgroundColor: theme.primary,
        },
      ]}
    >
      <Text style={[styles.initials, { fontSize }]}>{initials.slice(0, 2).toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: PALETTE.white,
    fontWeight: '700',
  },
});
