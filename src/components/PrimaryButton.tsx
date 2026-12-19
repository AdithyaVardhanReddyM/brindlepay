import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, type } from '@/lib/theme';

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  tone?: 'brand' | 'quiet';
};

export function PrimaryButton({ label, onPress, disabled, accessibilityLabel, tone = 'brand' }: Props) {
  const quiet = tone === 'quiet';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [
        styles.button,
        quiet && styles.quiet,
        disabled && styles.disabled,
        pressed && !disabled && { opacity: 0.88 },
      ]}>
      <Text style={[styles.label, quiet && { color: colors.brand }, disabled && styles.disabledLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 54,
    borderRadius: radius.md,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  quiet: { backgroundColor: colors.brandSoft },
  disabled: { backgroundColor: colors.disabled },
  label: { ...type.bodyStrong, color: '#FFFFFF', fontSize: 17 },
  disabledLabel: { color: '#FFFFFF' },
});
