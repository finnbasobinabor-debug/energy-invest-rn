import React, { useState } from 'react';
import { View, Text, Pressable, SafeAreaView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import InvestScreen from './src/screens/InvestScreen';
import ScrollViewList from './src/screens/ScrollViewList';
import FlatListList from './src/screens/FlatListList';
import { colors, spacing, typography } from './src/theme';

const TABS = [
  { key: 'invest', label: 'Invest', render: () => <InvestScreen /> },
  { key: 'scroll', label: 'ScrollView', render: () => <ScrollViewList /> },
  { key: 'flat', label: 'FlatList', render: () => <FlatListList /> },
] as const;

// Flexbox layout: column -> fixed header, flex:1 body, fixed footer (no absolute positioning).
export default function App() {
  const [tab, setTab] = useState<(typeof TABS)[number]['key']>('invest');
  const current = TABS.find(t => t.key === tab)!;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <View>
          <Text style={typography.caption}>Good morning</Text>
          <Text style={typography.title}>Amos</Text>
        </View>
        <View style={styles.avatar}><Text style={styles.avatarTxt}>A</Text></View>
      </View>

      <View style={styles.body}>{current.render()}</View>

      <View style={styles.footer}>
        {TABS.map(t => (
          <Pressable key={t.key} style={styles.tab} onPress={() => setTab(t.key)}>
            <Text style={[typography.caption, t.key === tab && { color: colors.textPrimary }]}>{t.label}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, flexDirection: 'column', backgroundColor: colors.background },
  header: { height: 64, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.lg },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.accent, justifyContent: 'center', alignItems: 'center' },
  avatarTxt: { color: colors.onAccent, fontWeight: '700' },
  body: { flex: 1 },
  footer: { height: 56, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: '#0a0c0b' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', height: '100%' },
});
