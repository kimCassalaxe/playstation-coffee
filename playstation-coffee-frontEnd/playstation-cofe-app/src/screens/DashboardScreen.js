import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function DashboardScreen({ navigation }) {
  const [stats, setStats] = useState({ activeSessions: 0, totalConsoles: 0, todayRevenue: 0 });
  const [establishmentId, setEstablishmentId] = useState(null);
  const { logout, user } = useAuth();

  useEffect(() => {
    loadEstablishment();
  }, []);

  const loadEstablishment = async () => {
    try {
      const res = await api.get('/api/establishments');
      if (res.data.length > 0) {
        const id = res.data[0].id;
        setEstablishmentId(id);
        await AsyncStorage.setItem('establishmentId', String(id));
        loadStats(id);
      }
    } catch {
      Alert.alert('Offline', 'A trabalhar em modo offline');
    }
  };

  const loadStats = async (id) => {
    try {
      const sessions = await api.get(`/api/sessions/active/${id}`);
      const consoles = await api.get(`/api/consoles/${id}`);
      const now = new Date();
      const report = await api.get(`/api/reports/monthly/${id}/${now.getFullYear()}/${now.getMonth() + 1}`);
      setStats({
        activeSessions: sessions.data.length,
        totalConsoles: consoles.data.length,
        todayRevenue: report.data.totalRevenue
      });
    } catch {}
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Olá, {user?.name} 👋</Text>
        <TouchableOpacity onPress={logout}>
          <Text style={styles.logout}>Sair</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.sectionTitle}>Resumo</Text>
      <View style={styles.cards}>
        <View style={[styles.card, { backgroundColor: '#e94560' }]}>
          <Text style={styles.cardNumber}>{stats.activeSessions}</Text>
          <Text style={styles.cardLabel}>Sessões Ativas</Text>
        </View>
        <View style={[styles.card, { backgroundColor: '#0f3460' }]}>
          <Text style={styles.cardNumber}>{stats.totalConsoles}</Text>
          <Text style={styles.cardLabel}>Consoles</Text>
        </View>
        <View style={[styles.card, { backgroundColor: '#533483' }]}>
          <Text style={styles.cardNumber}>{stats.todayRevenue} Kz</Text>
          <Text style={styles.cardLabel}>Receita do Mês</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 8 },
  welcome: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  logout: { color: '#e94560', fontSize: 16 },
  sectionTitle: { color: '#888', fontSize: 14, marginBottom: 12, textTransform: 'uppercase' },
  cards: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { borderRadius: 12, padding: 20, flex: 1, minWidth: '45%', alignItems: 'center' },
  cardNumber: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  cardLabel: { color: '#fff', fontSize: 12, marginTop: 4, textAlign: 'center' }
});
