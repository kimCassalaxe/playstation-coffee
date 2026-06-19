import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';
import api from '../../src/services/api';

export default function VouchersScreen() {
  const [code, setCode] = useState('');
  const [voucher, setVoucher] = useState(null);

  const generate = async (minutes, price) => {
    try {
      const res = await api.post('/api/vouchers/generate', { minutes, price });
      Alert.alert('Voucher Gerado!', `Código: ${res.data.code}\nTempo: ${minutes} min\nPreço: ${price} Kz`);
    } catch {
      Alert.alert('Erro', 'Não foi possível gerar o voucher');
    }
  };

  const validate = async () => {
    if (!code) return;
    try {
      const res = await api.get(`/api/vouchers/validate/${code.toUpperCase()}`);
      setVoucher(res.data);
    } catch {
      Alert.alert('Inválido', 'Voucher não encontrado ou já utilizado');
      setVoucher(null);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Gerar Voucher</Text>
      <View style={styles.cards}>
        {[[30, 250], [60, 500], [90, 750], [120, 1000]].map(([min, price]) => (
          <TouchableOpacity key={min} style={styles.card} onPress={() => generate(min, price)}>
            <Text style={styles.cardTime}>{min} min</Text>
            <Text style={styles.cardPrice}>{price} Kz</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Validar Voucher</Text>
      <View style={styles.row}>
        <TextInput style={styles.input} placeholder="Código" placeholderTextColor="#888" value={code} onChangeText={setCode} autoCapitalize="characters" />
        <TouchableOpacity style={styles.validateBtn} onPress={validate}>
          <Text style={styles.validateText}>✓</Text>
        </TouchableOpacity>
      </View>
      {voucher && (
        <View style={styles.result}>
          <Text style={styles.resultCode}>{voucher.code}</Text>
          <Text style={styles.resultInfo}>{voucher.minutes} min — {voucher.price} Kz</Text>
          <Text style={{ color: '#2ecc71', fontWeight: 'bold', marginTop: 8 }}>✓ Válido</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e', padding: 16 },
  sectionTitle: { color: '#888', fontSize: 14, marginBottom: 12, textTransform: 'uppercase' },
  cards: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 20, flex: 1, minWidth: '45%', alignItems: 'center' },
  cardTime: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  cardPrice: { color: '#e94560', fontSize: 16, marginTop: 4 },
  row: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  input: { flex: 1, backgroundColor: '#16213e', color: '#fff', borderRadius: 8, padding: 14, fontSize: 16 },
  validateBtn: { backgroundColor: '#2ecc71', borderRadius: 8, width: 50, justifyContent: 'center', alignItems: 'center' },
  validateText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  result: { backgroundColor: '#16213e', borderRadius: 12, padding: 16 },
  resultCode: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  resultInfo: { color: '#888', fontSize: 16, marginTop: 4 }
});
