import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import Color from '../../assets/cor/Color';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: { backgroundColor: Color.secondary, borderTopColor: '#16213e' },
        tabBarActiveTintColor: Color.accent,
        tabBarInactiveTintColor: '#888',
        headerStyle: { backgroundColor: Color.secondary},
        headerTintColor: '#fff'
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏠</Text>
        }}
      />
      <Tabs.Screen
        name="consoles"
        options={{
          title: 'Consoles',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🎮</Text>
        }}
      />
      <Tabs.Screen
        name="vouchers"
        options={{
          title: 'Vouchers',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🎟️</Text>
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          title: 'Relatórios',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>📊</Text>
        }}
      />
    </Tabs>
  );
}
