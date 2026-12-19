import Feather from '@expo/vector-icons/Feather';
import { Tabs } from 'expo-router/js-tabs';
import { Platform } from 'react-native';

import { colors, fontFamily } from '@/lib/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brand,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.line,
          ...(Platform.OS === 'web' ? { height: 70, paddingTop: 6, paddingBottom: 12 } : null),
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600', fontFamily },
        sceneStyle: { backgroundColor: colors.bg },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarAccessibilityLabel: 'Home tab',
          tabBarIcon: ({ color }) => <Feather name="home" size={22} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          title: 'Activity',
          tabBarAccessibilityLabel: 'Activity tab',
          tabBarIcon: ({ color }) => <Feather name="list" size={22} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="support"
        options={{
          title: 'Support',
          tabBarAccessibilityLabel: 'Support tab',
          tabBarIcon: ({ color }) => <Feather name="message-circle" size={22} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarAccessibilityLabel: 'Profile tab',
          tabBarIcon: ({ color }) => <Feather name="user" size={22} color={color as string} />,
        }}
      />
    </Tabs>
  );
}
