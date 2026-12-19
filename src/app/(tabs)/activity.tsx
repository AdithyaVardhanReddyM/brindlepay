import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActivityRow } from '@/components/ActivityRow';
import { activity, ActivityItem } from '@/data/activity';
import { formatCents } from '@/lib/money';
import { colors, radius, space, type } from '@/lib/theme';

const filters = [
  { id: 'all', label: 'All', test: () => true },
  { id: 'in', label: 'Money in', test: (i: ActivityItem) => i.amount > 0 && i.status !== 'pending' },
  { id: 'out', label: 'Money out', test: (i: ActivityItem) => i.amount < 0 },
  { id: 'requests', label: 'Requests', test: (i: ActivityItem) => i.kind === 'request' },
] as const;

export default function Activity() {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all');

  const groups = useMemo(() => {
    const test = filters.find((f) => f.id === filter)!.test;
    const out: { day: string; items: ActivityItem[] }[] = [];
    for (const item of activity.filter(test)) {
      const last = out[out.length - 1];
      if (last && last.day === item.day) last.items.push(item);
      else out.push({ day: item.day, items: [item] });
    }
    return out;
  }, [filter]);

  const spent = activity.filter((i) => i.amount < 0).reduce((sum, i) => sum - i.amount, 0);

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={[styles.content, { paddingTop: insets.top + space.md }]}>
      <Text style={type.title} accessibilityRole="header">
        Activity
      </Text>
      <View style={styles.summary} accessible accessibilityLabel={`Spent this month ${formatCents(spent)}`}>
        <Text style={type.caption}>Spent in December</Text>
        <Text style={[type.title, { fontVariant: ['tabular-nums'] }]}>{formatCents(spent)}</Text>
      </View>
      <View style={styles.filters} accessibilityRole="tablist">
        {filters.map((f) => {
          const on = f.id === filter;
          return (
            <Pressable
              key={f.id}
              onPress={() => setFilter(f.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              accessibilityLabel={`Show ${f.label.toLowerCase()}`}
              style={[styles.chip, on && styles.chipOn]}>
              <Text style={[styles.chipText, on && { color: '#FFFFFF' }]}>{f.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {groups.map((g) => (
        <View key={g.day} style={{ gap: space.sm }}>
          <Text style={type.label}>{g.day}</Text>
          <View style={styles.card}>
            {g.items.map((item, i) => (
              <View key={item.id} style={i > 0 && styles.divider}>
                <ActivityRow item={item} />
              </View>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space.xl, paddingBottom: space.xxxl, gap: space.xl },
  summary: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: space.xl,
    gap: space.xs,
  },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  chipOn: { backgroundColor: colors.brand, borderColor: colors.brand },
  chipText: { ...type.small, fontWeight: '600', color: colors.ink },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: space.lg,
  },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
});
