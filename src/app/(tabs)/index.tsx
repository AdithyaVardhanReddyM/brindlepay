import Feather from '@expo/vector-icons/Feather';
import { Href, router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActivityRow } from '@/components/ActivityRow';
import { Avatar } from '@/components/Avatar';
import { activity, balanceCents } from '@/data/activity';
import { me } from '@/data/people';
import { formatCents } from '@/lib/money';
import { colors, radius, space, type } from '@/lib/theme';

type QuickAction = { label: string; icon: 'arrow-up-right' | 'arrow-down-left' | 'divide'; href: Href; hint: string };

const quickActions: QuickAction[] = [
  { label: 'Send', icon: 'arrow-up-right', href: '/send', hint: 'Send money to a friend' },
  { label: 'Request', icon: 'arrow-down-left', href: '/request', hint: 'Request money from a friend' },
  { label: 'Split', icon: 'divide', href: '/split', hint: 'Split a bill with friends' },
];

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function Home() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + space.md }]}
      showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={{ gap: 2 }}>
          <Text style={type.caption}>{greeting()}</Text>
          <Text style={type.title}>{me.firstName}</Text>
        </View>
        <Pressable
          onPress={() => router.navigate('/profile')}
          accessibilityRole="button"
          accessibilityLabel="Open profile">
          <Avatar name={me.name} tint={me.tint} size={40} />
        </Pressable>
      </View>

      <View style={styles.balanceCard} accessible accessibilityLabel={`Balance ${formatCents(balanceCents)}, available`}>
        <View style={styles.balanceTop}>
          <Text style={styles.balanceLabel}>Balance</Text>
          <View style={styles.account}>
            <Text style={styles.accountText}>USD · •••• 4821</Text>
          </View>
        </View>
        <Text style={[type.display, styles.balance]}>{formatCents(balanceCents)}</Text>
        <Text style={styles.balanceSub}>Available now</Text>
      </View>

      <View style={styles.actions}>
        {quickActions.map((a) => (
          <Pressable
            key={a.label}
            onPress={() => router.push(a.href)}
            accessibilityRole="button"
            accessibilityLabel={a.label}
            accessibilityHint={a.hint}
            style={({ pressed }) => [styles.action, pressed && { opacity: 0.8 }]}>
            <View style={styles.actionIcon}>
              <Feather name={a.icon} size={20} color={colors.brand} />
            </View>
            <Text style={styles.actionLabel}>{a.label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <Text style={type.heading} accessibilityRole="header">
            Recent activity
          </Text>
          <Pressable onPress={() => router.navigate('/activity')} accessibilityRole="button" accessibilityLabel="See all activity" hitSlop={8}>
            <Text style={styles.link}>See all</Text>
          </Pressable>
        </View>
        <View style={styles.card}>
          {activity.slice(0, 5).map((item, i) => (
            <View key={item.id} style={i > 0 && styles.divider}>
              <ActivityRow item={item} showDay />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space.xl, paddingBottom: space.xxxl, gap: space.xxl },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  balanceCard: { backgroundColor: colors.brand, borderRadius: radius.xl, padding: space.xxl, gap: space.xs },
  balanceTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  balanceLabel: { ...type.label, color: colors.brandOnDark },
  account: { backgroundColor: 'rgba(255,255,255,0.10)', borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  accountText: { ...type.caption, color: colors.brandOnDark, fontVariant: ['tabular-nums'] },
  balance: { color: '#FFFFFF', marginTop: space.sm },
  balanceSub: { ...type.small, color: colors.brandOnDark },
  actions: { flexDirection: 'row', gap: space.md },
  action: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    paddingVertical: space.lg,
    alignItems: 'center',
    gap: space.sm,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: { ...type.bodyStrong, fontSize: 15 },
  section: { gap: space.md },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  link: { ...type.bodyStrong, fontSize: 15, color: colors.brandMid },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: space.lg,
  },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
});
