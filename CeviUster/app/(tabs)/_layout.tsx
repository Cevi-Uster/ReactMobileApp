import { Tabs, router } from 'expo-router';
import React from 'react';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useThemeColors } from '@/hooks/use-theme-colors';

export default function TabLayout() {
  const tintColor = useThemeColors().primary;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: tintColor,
        headerShown: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Willkommen',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="agenda"
        options={{
          title: 'Agenda',
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'calendar' : 'calendar-outline'}
              size={24}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="box"
        options={{
          title: 'Chäschtli',
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'bonfire' : 'bonfire-outline'}
              size={24}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: 'Kontakt',
          headerRight: () => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Datenschutzerklärung"
              hitSlop={12}
              onPress={() => router.push('/dataprotectionpolicy')}
              style={{ marginRight: 16 }}
            >
              <Ionicons name="shield-checkmark-outline" size={24} color={tintColor} />
            </Pressable>
          ),
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'at' : 'at-outline'}
              size={24}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="dataprotectionpolicy"
        options={{
          title: 'Datenschutz',
          // Kein eigener Tab: erreichbar über Kontakt und das Abmelde-Formular.
          href: null,
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'shield' : 'shield-outline'}
              size={24}
              color={color as string}
            />
          ),
        }}
      />
    </Tabs>
  );
}
