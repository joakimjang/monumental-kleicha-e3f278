import { SymbolView } from 'expo-symbols';
import { Tabs } from 'expo-router';

import { ACCENT } from '@/components/ScreenHeader';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: ACCENT,
        headerShown: useClientOnlyValue(false, true),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: '내 여정',
          tabBarIcon: ({ color }) => (
            <SymbolView name={{ ios: 'suitcase', android: 'luggage', web: 'luggage' }} tintColor={color} size={26} />
          ),
        }}
      />
      <Tabs.Screen
        name="companion"
        options={{
          title: 'AI 동반자',
          tabBarIcon: ({ color }) => (
            <SymbolView name={{ ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }} tintColor={color} size={26} />
          ),
        }}
      />
    </Tabs>
  );
}
