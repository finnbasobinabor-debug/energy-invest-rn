import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius, typography, shadows } from '../theme';
import { Project } from '../data';

// Shadow (iOS) / elevation (Android) lives on the outer view; overflow:hidden on the inner one.
export default function StockCard({ item }: { item: Project }) {
  return (
    <View style={styles.shadowWrap}>
      <View style={styles.card}>
        <View style={styles.image} />
        <Text style={typography.small}>{item.name}</Text>
        <Text style={styles.sub}>{item.returnPct}% returns in {item.months} months</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadowWrap: { borderRadius: radius.lg, backgroundColor: colors.surface, marginRight: spacing.md, ...shadows.card },
  card: { borderRadius: radius.lg, overflow: 'hidden', padding: spacing.md, width: 150 },
  image: { height: 84, borderRadius: radius.md, backgroundColor: colors.surfaceRaised, marginBottom: spacing.sm },
  sub: { ...typography.caption, marginTop: spacing.xs },
});
