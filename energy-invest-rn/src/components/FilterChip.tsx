import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius, typography } from '../theme';

type Props = { label: string; selected: boolean; onPress: () => void };

export default function FilterChip({ label, selected, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.chipOn]}>
      <Text style={[styles.label, selected && styles.labelOn]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
          borderRadius: radius.pill, paddingVertical: spacing.xs, paddingHorizontal: spacing.md },
  chipOn: { backgroundColor: colors.accent, borderColor: colors.accent },
  label: { ...typography.caption, fontSize: 11 },
  labelOn: { color: colors.onAccent },
});
