import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AmountField } from '@/components/AmountField';
import { ContactPicker } from '@/components/ContactPicker';
import { NoteField } from '@/components/NoteField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenHeader } from '@/components/ScreenHeader';
import { contactById } from '@/data/people';
import { formatCents, toCents } from '@/lib/money';
import { colors, space, type } from '@/lib/theme';
import { useKeyboardVisible } from '@/lib/useKeyboardVisible';

export default function RequestMoney() {
  const insets = useSafeAreaInsets();
  const keyboardVisible = useKeyboardVisible();
  const [amount, setAmount] = useState('');
  const [contactId, setContactId] = useState<string>();
  const [note, setNote] = useState('');

  const cents = toCents(amount);
  const contact = contactById(contactId);
  const ready = cents > 0 && !!contact;
  const label = cents > 0 ? `Request ${formatCents(cents)}` : 'Request';

  const submit = () => {
    if (!ready || !contact) return;
    router.replace({
      pathname: '/done',
      params: { kind: 'request', amount: String(cents), name: contact.name, note },
    });
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScreenHeader title="Request money" />
      {/* Expo apps are edge-to-edge on Android, so the window no longer resizes for the keyboard:
          pad on both platforms to keep the Request button above it. */}
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <AmountField label="Amount" value={amount} onChange={setAmount} autoFocus />
          <View style={{ gap: space.sm }}>
            <Text style={type.label}>From</Text>
            <ContactPicker selected={contactId} onSelect={setContactId} verb="Request from" />
          </View>
          <NoteField value={note} onChange={setNote} placeholder="Dinner, rent, tickets…" />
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
  footer: {
    paddingHorizontal: space.xl,
    paddingTop: space.md,
    backgroundColor: colors.bg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
  },
});
