import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import api from '../src/services/api';
import SessionValueCard from '../src/components/session.value.card';
import Color from '../assets/cor/Color';

const DURATIONS = [30, 60, 90, 120];
const PRICES = { 30: 250, 60: 500, 90: 750, 120: 1000 };

export default function SessionScreen() {
  const { consoleId, consoleName, consoleType } = useLocalSearchParams();
  const [customerName, setCustomerName] = useState('');
  const [duration, setDuration] = useState(60);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleStart = async () => {
    setLoading(true);
    try {
      await api.post('/api/sessions/start', {
        consoleId: parseInt(consoleId),
        customerName,
        durationMin: duration,
        amountPaid: PRICES[duration]
      });
      Alert.alert('Sucesso', `Sessão iniciada por ${duration} minutos!`, [
        { text: 'OK', onPress: () => router.replace('/(tabs)/consoles') }
      ]);
    } catch {
      Alert.alert('Erro', 'Não foi possível iniciar a sessão');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{consoleName}</Text>
      <Text style={styles.type}>{consoleType}</Text>
      <Text style={styles.label}>Nome do Cliente (opcional)</Text>
      <TextInput style={styles.input} placeholder="Nome do cliente" placeholderTextColor="#888" value={customerName} onChangeText={setCustomerName} />
      <Text style={styles.label}>Duração</Text>
      <View style={styles.durations}>
        {DURATIONS.map((d) => (
          <SessionValueCard key={d} d={d} duration={duration} setDuration={setDuration} PRICES={PRICES[d]} />
        ))}
      </View>
      <TouchableOpacity style={styles.button} onPress={handleStart} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'A iniciando...' : `Iniciar — ${PRICES[duration]} Kz`}</Text>
      </TouchableOpacity>
    </ScrollView>
  ); 
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e', padding: 16 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  type: { color: '#888', fontSize: 16, marginBottom: 24 },
  label: { color: '#888', fontSize: 14, marginBottom: 8, textTransform: 'uppercase' },
  input: { backgroundColor: '#16213e', color: '#fff', borderRadius: 8, padding: 14, marginBottom: 20, fontSize: 16 },
  button: { backgroundColor: Color.accent, borderRadius: 8, padding: 16, alignItems: 'center', marginBottom: 32 },
  durations: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
