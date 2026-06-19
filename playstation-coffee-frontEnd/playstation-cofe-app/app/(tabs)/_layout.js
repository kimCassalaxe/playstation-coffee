import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import Color from '../../assets/cor/Color';
import Entypo from '@expo/vector-icons/Entypo';
import { Ionicons } from '@expo/vector-icons';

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
          tabBarIcon: ({color,size}) => (<Entypo name="home" size={size} color={color} />)
        }}
      />
      <Tabs.Screen
        name="consoles"
        options={{
          title: 'Consoles',
          tabBarIcon: ({color,size}) => (<Ionicons name="game-controller" size={size} color={color} />)
        }}
      />
      <Tabs.Screen
        name="vouchers"
        options={{
          title: 'Vouchers',
          tabBarIcon: ({color,size}) => (<Ionicons name="ticket" size={size} color={color} />)
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          title: 'Relatórios',
          tabBarIcon: ({color,size}) => (<Entypo name="bar-graph" size={size} color={color} />)
        }}
      />
    </Tabs>
  );
}
