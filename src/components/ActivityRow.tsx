import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { ActivityItem } from '@/data/activity';
import { contactById } from '@/data/people';
import { formatCents } from '@/lib/money';
import { colors, radius, space, type } from '@/lib/theme';

export function ActivityRow({ item, showDay }: { item: ActivityItem; showDay?: boolean }) {
  const contact = contactById(item.contactId);
  const incoming = item.amount > 0;
  const pending = item.status === 'pending';
  const amountText = `${incoming ? '+' : '−'}${formatCents(Math.abs(item.amount))}`;
  const when = showDay ? `${item.day} · ${item.time}` : item.time;
  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={`${item.title}, ${item.subtitle}, ${pending ? 'pending ' : ''}${incoming ? 'plus' : 'minus'} ${formatCents(Math.abs(item.amount))}, ${item.day} ${item.time}`}>
      {contact ? (
        <Avatar name={contact.name} tint={contact.tint} size={42} />
      ) : (
        <View style={styles.icon}>
          <Feather name={item.icon ?? 'credit-card'} size={18} color={colors.inkSoft} />
        </View>
      )}
      <View style={styles.middle}>
        <Text style={type.bodyStrong} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={type.small} numberOfLines={1}>
          {item.subtitle}
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={[type.money, incoming && !pending && { color: colors.positive }, pending && { color: colors.pending }]}>
          {amountText}
        </Text>
        <Text style={type.caption}>{pending ? 'Pending' : when}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: space.md, gap: space.md },
  icon: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middle: { flex: 1, gap: 2 },
  right: { alignItems: 'flex-end', gap: 2 },
});
