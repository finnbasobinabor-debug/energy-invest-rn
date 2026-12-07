import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { FEATURED } from '../data';
import StockCard from '../components/StockCard';
import FilterChip from '../components/FilterChip';
import PrimaryButton from '../components/PrimaryButton';
import { colors, spacing, radius, typography } from '../theme';

const FILTERS = ['All', 'Solar', 'Wind', 'Hydro'];

// Exercise 2: this screen is the body of the header / scrollable body / footer layout (see App.tsx).
export default function InvestScreen() {
  const [filter, setFilter] = useState('All');
  const [total, setTotal] = useState(4251.56);
  const shown = useMemo(() => FEATURED.filter(p => filter === 'All' || p.type === filter), [filter]);

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.content}>
      <View style={styles.total}>
        <Text style={typography.caption}>Total investment</Text>
        <Text style={typography.display}>${total.toFixed(2)}</Text>
      </View>

      <View style={styles.stats}>
        {[['1.2 t', 'CO2 avoided'], ['38', 'Homes powered'], ['2', 'Projects']].map(([v, l]) => (
          <View key={l} style={styles.stat}>
            <Text style={typography.title}>{v}</Text>
            <Text style={typography.caption}>{l}</Text>
          </View>
        ))}
      </View>

      <Text style={typography.small}>Available Stocks</Text>
      <View style={styles.chips}>
        {FILTERS.map(f => <FilterChip key={f} label={f} selected={f === filter} onPress={() => setFilter(f)} />)}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing.lg }}>
        {shown.map(p => <StockCard key={p.id} item={p} />)}
      </ScrollView>

      <PrimaryButton title="Invest $100" onPress={() => setTotal(t => t + 100)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.md },
  total: { height: 84, borderRadius: radius.lg, backgroundColor: colors.surfaceRaised, justifyContent: 'center', paddingHorizontal: spacing.md },
  stats: { flexDirection: 'row', gap: spacing.sm },
  stat: { flex: 1, backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.sm },
  chips: { flexDirection: 'row', gap: spacing.sm },
});
