import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePathname, useRouter } from 'expo-router';
import api from '../../src/services/api';
import { useAuth } from '../../src/context/AuthContext';
import ResultsCard from '../../src/components/results.card';
import Color from '../../assets/cor/Color';
let cont= 0;

export default function DashboardScreen() {
  const [stats, setStats] = useState({ activeSessions: 0, totalConsoles: 0, totalRevenue: 0 });
  const { logout, user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    loadEstablishment();
    console.log("executou",cont);
    console.log(pathname);
    cont=cont+1;
  }, [pathname.length === 1]);


  const loadEstablishment = async () => {
    try {
      const res = await api.get('/api/establishments');
      if (res.data.length > 0) {
        const id = res.data[0].id;
        await AsyncStorage.setItem('establishmentId', String(id));
        loadStats(id);
      }
    } catch {
      Alert.alert('Offline', 'A trabalhar em modo offline');
    }
  };

  const loadLogout = async () => {
    try {
      await logout();
      router.replace('/login');
    } catch {
      Alert.alert('Offline', 'A trabalhar em modo offline');
    }
  };

  const loadStats = async (id) => {
    try {
      const now = new Date();
      const [sessions, consoles, report] = await Promise.all([
        api.get(`/api/sessions/active/${id}`),
        api.get(`/api/consoles/${id}`),
        api.get(`/api/reports/monthly/${id}/${now.getFullYear()}/${now.getMonth() + 1}`)
      ]);
      setStats({
        activeSessions: sessions.data.length,
        totalConsoles: consoles.data.length,
        totalRevenue: report.data.totalRevenue
      });
    } catch {}
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Olá, {user?.name} 👋</Text>
        <TouchableOpacity onPress={loadLogout}>
          <Text style={styles.logout}>Sair</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.sectionTitle}>Resumo</Text>
      <View style={styles.cards}>
        <ResultsCard
          activeSessions={stats.activeSessions}
          description="Sessões Ativas"
          color={Color.accent}
        />
        <ResultsCard
          activeSessions={stats.totalConsoles}
          description="Consoles"
          color={Color.accent3}
        />
        <ResultsCard
          activeSessions={stats.totalRevenue}
          description="Receita do Mês"
          color={Color.accent2}
        />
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
});
