import Feather from '@expo/vector-icons/Feather';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AmountField } from '@/components/AmountField';
import { NoteField } from '@/components/NoteField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenHeader } from '@/components/ScreenHeader';
import SplitShares from '@/components/split/SplitShares';
import { contacts, me } from '@/data/people';
import { formatCents, toCents } from '@/lib/money';
import { splitEvenly, SplitPerson } from '@/lib/split';
import { colors, radius, space, type } from '@/lib/theme';
import { useKeyboardVisible } from '@/lib/useKeyboardVisible';

const you: SplitPerson = { id: me.id, name: 'You', tint: me.tint };

export default function SplitBill() {
  const insets = useSafeAreaInsets();
  const keyboardVisible = useKeyboardVisible();
  const [total, setTotal] = useState('');
  const [friendIds, setFriendIds] = useState<string[]>(['maya', 'jordan']);
  const [note, setNote] = useState('');

  const totalCents = toCents(total);
  const friends = contacts.filter((c) => friendIds.includes(c.id));
  const people: SplitPerson[] = [you, ...friends];
  const friendShare = splitEvenly(totalCents, people.length)[1] ?? 0;
  const ready = totalCents > 0 && friends.length > 0;
  const who = `${friends.length} ${friends.length === 1 ? 'person' : 'people'}`;
  const label = ready ? `Request ${formatCents(friendShare)} from ${who}` : 'Request';

  const toggle = (id: string) =>
    setFriendIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const submit = () => {
    if (!ready) return;
    router.replace({
      pathname: '/done',
      params: { kind: 'split', amount: String(friendShare), people: String(friends.length), note },
    });
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScreenHeader title="Split a bill" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <AmountField label="Bill total" value={total} onChange={setTotal} autoFocus />

          <View style={{ gap: space.sm }}>
            <Text style={type.label}>Split between</Text>
            <View style={styles.chips}>
              <View style={[styles.chip, styles.chipOn]} accessible accessibilityLabel="You, always included">
                <Feather name="check" size={14} color="#FFFFFF" />
                <Text style={[styles.chipText, { color: '#FFFFFF' }]}>You</Text>
              </View>
              {contacts.map((c) => {
                const on = friendIds.includes(c.id);
                return (
                  <Pressable
                    key={c.id}
                    onPress={() => toggle(c.id)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: on }}
                    accessibilityLabel={`Include ${c.name}`}
                    style={[styles.chip, on && styles.chipOn]}>
                    {on ? <Feather name="check" size={14} color="#FFFFFF" /> : null}
                    <Text style={[styles.chipText, on && { color: '#FFFFFF' }]}>{c.name.split(' ')[0]}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={{ gap: space.sm }}>
            <View style={styles.splitHead}>
              <Text style={type.label}>{people.length} people</Text>
              <View style={styles.mode} accessible accessibilityRole="text" accessibilityLabel="Split evenly">
                <Feather name="divide" size={13} color={colors.brand} />
                <Text style={styles.modeText}>Split evenly</Text>
              </View>
            </View>
            <SplitShares totalCents={totalCents} people={people} />
          </View>

          <NoteField value={note} onChange={setNote} placeholder="Dinner at Nopa, cabin weekend…" />
        </ScrollView>
        <View style={[styles.footer, { paddingBottom: keyboardVisible ? space.md : Math.max(insets.bottom, space.md) }]}>
          <PrimaryButton label={label} onPress={submit} disabled={!ready} />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: space.xl, paddingBottom: space.xxl, gap: space.xxl },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  chipOn: { backgroundColor: colors.brand, borderColor: colors.brand },
  chipText: { ...type.small, fontWeight: '600', color: colors.ink },
  splitHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  mode: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.brandSoft,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  modeText: { ...type.caption, color: colors.brand, fontWeight: '600' },
  footer: {
    paddingHorizontal: space.xl,
    paddingTop: space.md,
    backgroundColor: colors.bg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
  },
});
