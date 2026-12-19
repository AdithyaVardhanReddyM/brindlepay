import Feather from '@expo/vector-icons/Feather';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { me } from '@/data/people';
import { colors, radius, space, type } from '@/lib/theme';

type IconName = 'credit-card' | 'bell' | 'shield' | 'globe' | 'file-text';

function Row({ icon, label, value, children, first }: { icon: IconName; label: string; value?: string; children?: React.ReactNode; first?: boolean }) {
  return (
    <View style={[styles.row, !first && styles.divider]} accessible={!children} accessibilityLabel={value ? `${label}, ${value}` : label}>
      <View style={styles.rowIcon}>
        <Feather name={icon} size={18} color={colors.inkSoft} />
      </View>
      <Text style={[type.body, { flex: 1 }]}>{label}</Text>
      {value ? <Text style={type.small}>{value}</Text> : null}
      {children}
    </View>
  );
}

export default function Profile() {
  const insets = useSafeAreaInsets();
  const [frozen, setFrozen] = useState(false);
  const [alerts, setAlerts] = useState(true);
  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={[styles.content, { paddingTop: insets.top + space.md }]}>
      <Text style={type.title} accessibilityRole="header">
        Profile
      </Text>
      <View style={styles.identity}>
        <Avatar name={me.name} tint={me.tint} size={64} />
        <View style={{ gap: 2 }}>
          <Text style={type.heading}>{me.name}</Text>
          <Text style={type.small}>{me.handle}</Text>
        </View>
      </View>

      <View style={{ gap: space.sm }}>
        <Text style={type.label}>Card</Text>
        <View style={styles.card}>
          <Row icon="credit-card" label="Brindlepay debit" value="•••• 4821" first />
          <Row icon="shield" label="Freeze card">
            <Switch
              value={frozen}
              onValueChange={setFrozen}
              accessibilityLabel="Freeze card"
              trackColor={{ true: colors.brandMid, false: colors.line }}
              thumbColor="#FFFFFF"
            />
          </Row>
        </View>
        {frozen ? <Text style={[type.caption, { color: colors.pending }]}>Your card is frozen. Card payments will be declined until you unfreeze it.</Text> : null}
      </View>

      <View style={{ gap: space.sm }}>
        <Text style={type.label}>Settings</Text>
        <View style={styles.card}>
          <Row icon="bell" label="Payment alerts" first>
            <Switch
              value={alerts}
              onValueChange={setAlerts}
              accessibilityLabel="Payment alerts"
              trackColor={{ true: colors.brandMid, false: colors.line }}
              thumbColor="#FFFFFF"
            />
          </Row>
          <Row icon="globe" label="Currency" value="USD" />
          <Row icon="file-text" label="Statements" value="Monthly" />
        </View>
      </View>
      <Text style={[type.caption, { textAlign: 'center' }]}>Brindlepay 1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space.xl, paddingBottom: space.xxxl, gap: space.xxl },
  identity: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: space.lg,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, minHeight: 56 },
  rowIcon: { width: 32, height: 32, borderRadius: 8, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
});
