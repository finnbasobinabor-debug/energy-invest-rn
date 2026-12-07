import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Project } from '../data';
import { colors, spacing, radius, typography } from '../theme';

export const ROW_HEIGHT = 72;

function Row({ item }: { item: Project }) {
  return (
    <View style={styles.row}>
      <View style={styles.thumb} />
      <View style={{ flex: 1 }}>
        <Text style={typography.body}>{item.name}</Text>
        <Text style={styles.sub}>{item.type} - {item.returnPct}% in {item.months} months</Text>
      </View>
    </View>
  );
}
export default React.memo(Row);

const styles = StyleSheet.create({
  row: { height: ROW_HEIGHT, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, gap: spacing.md },
  thumb: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.surfaceRaised },
  sub: { ...typography.caption, fontSize: 12, marginTop: 2 },
});
