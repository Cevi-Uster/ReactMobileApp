import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useThemeColors } from '@/hooks/use-theme-colors';

export default function TabLayout() {
  const tintColor = useThemeColors().primary;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: tintColor,
        // Die Tab-Leiste hat wenig Platz: Schrift skaliert nur bis 1.3x, sonst werden die Namen abgeschnitten.
        tabBarLabel: ({ color, children }) => (
          <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75} maxFontSizeMultiplier={1.3} style={{ color, fontSize: 11 }}>
            {children}
          </Text>
        ),
        headerShown: true,
        // Der Header hat eine feste Höhe: grosser Titel würde oben abgeschnitten.
        headerTitleAllowFontScaling: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Start',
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
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'shield' : 'shield-outline'} size={24} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}
