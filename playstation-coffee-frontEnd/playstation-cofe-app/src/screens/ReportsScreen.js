import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export default function ReportsScreen() {
  const [report, setReport] = useState(null);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year] = useState(new Date().getFullYear());

  useEffect(() => {
    loadReport();
  }, [month]);

  const loadReport = async () => {
    try {
      const id = await AsyncStorage.getItem('establishmentId');
      const res = await api.get(`/api/reports/monthly/${id}/${year}/${month}`);
      setReport(res.data);
    } catch {}
  };

  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Relatório {year}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.monthsRow}>
        {months.map((m, i) => (
          <TouchableOpacity key={i} style={[styles.monthBtn, month === i + 1 && styles.monthBtnActive]} onPress={() => setMonth(i + 1)}>
            <Text style={[styles.monthText, month === i + 1 && styles.monthTextActive]}>{m}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {report && (
        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{report.totalSessions}</Text>
            <Text style={styles.statLabel}>Sessões</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{report.totalMinutes}</Text>
            <Text style={styles.statLabel}>Minutos</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#e94560' }]}>
            <Text style={styles.statNumber}>{report.totalRevenue}</Text>
            <Text style={styles.statLabel}>Kz Receita</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e', padding: 16 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  monthsRow: { marginBottom: 24 },
  monthBtn: { backgroundColor: '#16213e', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 10, marginRight: 8 },
  monthBtnActive: { backgroundColor: '#e94560' },
  monthText: { color: '#888', fontSize: 14 },
  monthTextActive: { color: '#fff', fontWeight: 'bold' },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  statCard: { backgroundColor: '#16213e', borderRadius: 12, padding: 20, flex: 1, minWidth: '45%', alignItems: 'center' },
  statNumber: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  statLabel: { color: '#888', fontSize: 12, marginTop: 4 }
});
