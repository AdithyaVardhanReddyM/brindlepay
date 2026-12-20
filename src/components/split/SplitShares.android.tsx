import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { formatCents } from '@/lib/money';
import { shareLabel, SplitPerson } from '@/lib/split';
import { colors, space, type } from '@/lib/theme';

type Props = { totalCents: number; people: SplitPerson[] };

// Material list: one card, an overline, a row per person, and the total underneath.
export default function SplitShares({ totalCents, people }: Props) {
  const total = totalCents / 100;
  // Round each share down to the cent so nobody is asked for more than their part.
  const share = people.length > 0 ? Math.floor((total / people.length) * 100) / 100 : 0;
  const addsUpTo = share * people.length;

  return (
    <View style={styles.card}>
      <Text style={styles.overline}>EACH PERSON PAYS</Text>
      {people.map((p) => (
        <View key={p.id} style={styles.row} accessible accessibilityLabel={shareLabel(p, formatCents(share * 100))}>
          <Avatar name={p.name} tint={p.tint} size={36} />
          <Text style={[type.body, { flex: 1 }]}>{p.name}</Text>
          <Text style={type.money}>{formatCents(share * 100)}</Text>
        </View>
      ))}
      <View style={styles.divider} />
      <Text style={styles.total} accessibilityLabel={`Adds up to ${formatCents(addsUpTo * 100)}`}>
        Adds up to {formatCents(addsUpTo * 100)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingVertical: space.sm,
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  overline: { ...type.caption, fontSize: 12, letterSpacing: 1.2, paddingHorizontal: space.lg, paddingVertical: space.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.lg, paddingHorizontal: space.lg, minHeight: 56 },
  divider: { height: 1, backgroundColor: colors.line, marginTop: space.xs },
  total: { ...type.small, paddingHorizontal: space.lg, paddingVertical: space.md, fontVariant: ['tabular-nums'] },
});
