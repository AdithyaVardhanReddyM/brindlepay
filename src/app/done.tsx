import Feather from '@expo/vector-icons/Feather';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { formatCents } from '@/lib/money';
import { colors, space, type } from '@/lib/theme';

type Params = { kind?: string; amount?: string; name?: string; note?: string; people?: string };

function describe({ kind, amount, name, note, people }: Params) {
  const money = formatCents(Number(amount ?? 0));
  if (kind === 'send') return { title: 'Money sent', body: `${money} is on its way to ${name}.` };
  if (kind === 'split') {
    const count = Number(people ?? 1);
    return {
      title: 'Requests sent',
      body: `You asked ${count} ${count === 1 ? 'person' : 'people'} for ${money} each${note ? ` for “${note}”` : ''}.`,
    };
  }
  return { title: 'Request sent', body: `${name} will get a request for ${money}${note ? ` for “${note}”` : ''}.` };
}

export default function Done() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<Params>();
  const { title, body } = describe(params);
  return (
    <View style={[styles.screen, { paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, space.lg) }]}>
      <View style={styles.middle} accessible accessibilityLabel={`${title}. ${body}`}>
        <View style={styles.badge}>
          <Feather name="check" size={34} color={colors.brand} />
        </View>
        <Text style={type.title}>{title}</Text>
        <Text style={[type.body, styles.body]}>{body}</Text>
      </View>
      <View style={styles.footer}>
        <PrimaryButton label="Done" onPress={() => router.replace('/')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  middle: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.md, paddingHorizontal: space.xxxl },
  badge: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.sm,
  },
  body: { textAlign: 'center', color: colors.inkSoft, lineHeight: 23 },
  footer: { paddingHorizontal: space.xl },
});
