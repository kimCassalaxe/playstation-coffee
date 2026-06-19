import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import api from '../services/api';

const DURATIONS = [30, 60, 90, 120];
const PRICES = { 30: 250, 60: 500, 90: 750, 120: 1000 };

export default function SessionScreen({ route, navigation }) {
  const { console } = route.params;
  const [customerName, setCustomerName] = useState('');
  const [duration, setDuration] = useState(60);
  const [loading, setLoading] = useState(false);

  const handleStart = async () => {
    setLoading(true);
    try {
      await api.post('/api/sessions/start', {
        consoleId: console.id,
        customerName,
        durationMin: duration,
        amountPaid: PRICES[duration]
      });
      Alert.alert('Sucesso', `Sessão iniciada por ${duration} minutos!`);
      navigation.goBack();
    } catch {
      Alert.alert('Erro', 'Não foi possível iniciar a sessão');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{console.name}</Text>
      <Text style={styles.label}>Nome do Cliente (opcional)</Text>
      <TextInput style={styles.input} placeholder="Nome do cliente" placeholderTextColor="#888" value={customerName} onChangeText={setCustomerName} />
      <Text style={styles.label}>Duração</Text>
      <View style={styles.durations}>
        {DURATIONS.map((d) => (
          <TouchableOpacity key={d} style={[styles.durationBtn, duration === d && styles.durationBtnActive]} onPress={() => setDuration(d)}>
            <Text style={[styles.durationText, duration === d && styles.durationTextActive]}>{d} min</Text>
            <Text style={[styles.priceText, duration === d && styles.durationTextActive]}>{PRICES[d]} Kz</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.button} onPress={handleStart} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'A iniciar...' : `Iniciar Sessão — ${PRICES[duration]} Kz`}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e', padding: 16 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  label: { color: '#888', fontSize: 14, marginBottom: 8, textTransform: 'uppercase' },
  input: { backgroundColor: '#16213e', color: '#fff', borderRadius: 8, padding: 14, marginBottom: 20, fontSize: 16 },
  durations: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  durationBtn: { backgroundColor: '#16213e', borderRadius: 8, padding: 16, flex: 1, minWidth: '45%', alignItems: 'center' },
  durationBtnActive: { backgroundColor: '#e94560' },
  durationText: { color: '#888', fontSize: 18, fontWeight: 'bold' },
  durationTextActive: { color: '#fff' },
  priceText: { color: '#888', fontSize: 12, marginTop: 4 },
  button: { backgroundColor: '#e94560', borderRadius: 8, padding: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
