import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { formatCents } from '@/lib/money';
import { shareLabel, splitEvenly, SplitPerson } from '@/lib/split';
import { colors, radius, space, type } from '@/lib/theme';

type Props = { totalCents: number; people: SplitPerson[] };

export default function SplitShares({ totalCents, people }: Props) {
  const shares = splitEvenly(totalCents, people.length);
  const sum = shares.reduce((a, b) => a + b, 0);
  return (
    <View style={{ gap: space.sm }}>
      <View style={styles.group}>
        {people.map((p, i) => (
          <View
            key={p.id}
            style={[styles.row, i > 0 && styles.divider]}
            accessible
            accessibilityLabel={shareLabel(p, formatCents(shares[i]))}>
            <Avatar name={p.name} tint={p.tint} size={34} />
            <Text style={[type.body, { flex: 1 }]}>{p.name}</Text>
            <Text style={type.money}>{formatCents(shares[i])}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.footer} accessibilityLabel={`Adds up to ${formatCents(sum)}`}>
        Adds up to {formatCents(sum)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: space.lg,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, minHeight: 54 },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  footer: { ...type.small, paddingHorizontal: space.lg, fontVariant: ['tabular-nums'] },
});
