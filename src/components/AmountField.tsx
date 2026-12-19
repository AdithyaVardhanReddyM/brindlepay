import { StyleSheet, Text, TextInput, View } from 'react-native';

import { cleanAmountInput } from '@/lib/money';
import { colors, fontFamily, space, type } from '@/lib/theme';

type Props = {
  value: string;
  onChange: (text: string) => void;
  label: string;
  autoFocus?: boolean;
  hint?: string;
};

export function AmountField({ value, onChange, label, autoFocus, hint }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={[type.label, { textAlign: 'center' }]}>{label}</Text>
      <TextInput
        value={value ? `$${value}` : ''}
        onChangeText={(text) => onChange(cleanAmountInput(text))}
        placeholder="$0.00"
        placeholderTextColor={colors.disabled}
        keyboardType="decimal-pad"
        inputMode="decimal"
        autoFocus={autoFocus}
        accessibilityLabel={label}
        style={styles.input}
        maxLength={10}
      />
      {hint ? <Text style={[type.caption, { textAlign: 'center' }]}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'stretch', paddingVertical: space.xl, gap: space.sm },
  input: {
    fontSize: 52,
    fontWeight: '700',
    letterSpacing: -1,
    color: colors.ink,
    textAlign: 'center',
    paddingVertical: 0,
    width: '100%',
    fontFamily,
    fontVariant: ['tabular-nums'],
    // @ts-expect-error web only: no focus ring around the large amount
    outlineStyle: 'none',
  },
});
