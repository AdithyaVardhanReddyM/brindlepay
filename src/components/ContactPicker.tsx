import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { contacts } from '@/data/people';
import { colors, radius, space, type } from '@/lib/theme';

export function ContactPicker({ selected, onSelect, verb }: { selected?: string; onSelect: (id: string) => void; verb: string }) {
  return (
    <View style={styles.card} accessibilityRole="radiogroup">
      {contacts.map((c, i) => {
        const on = selected === c.id;
        return (
          <Pressable
            key={c.id}
            onPress={() => onSelect(c.id)}
            accessibilityRole="radio"
            accessibilityState={{ selected: on, checked: on }}
            accessibilityLabel={`${verb} ${c.name}`}
            style={({ pressed }) => [styles.row, i > 0 && styles.divider, pressed && { backgroundColor: colors.bg }]}>
            <Avatar name={c.name} tint={c.tint} size={38} />
            <View style={{ flex: 1 }}>
              <Text style={type.bodyStrong}>{c.name}</Text>
              <Text style={type.caption}>{c.handle}</Text>
            </View>
            <View style={[styles.radio, on && styles.radioOn]}>
              {on ? <Feather name="check" size={14} color="#FFFFFF" /> : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.line },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingHorizontal: space.lg, paddingVertical: space.md },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.disabled,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: { backgroundColor: colors.brand, borderColor: colors.brand },
});
