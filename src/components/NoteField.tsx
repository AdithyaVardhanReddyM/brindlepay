import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

import { colors, fontFamily, radius, space, type } from '@/lib/theme';

type Props = { value: string; onChange: (text: string) => void; placeholder?: string } & Pick<TextInputProps, 'onFocus'>;

export function NoteField({ value, onChange, placeholder, onFocus }: Props) {
  return (
    <View style={{ gap: space.sm }}>
      <Text style={type.label}>Note (optional)</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        onFocus={onFocus}
        placeholder={placeholder ?? 'What is it for?'}
        placeholderTextColor={colors.muted}
        accessibilityLabel="Note"
        maxLength={80}
        returnKeyType="done"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    ...type.body,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: space.lg,
    paddingVertical: 14,
  },
});
