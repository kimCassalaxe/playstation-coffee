import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';
import api from '../services/api';

export default function VouchersScreen() {
  const [code, setCode] = useState('');
  const [voucher, setVoucher] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateVoucher = async (minutes, price) => {
    setLoading(true);
    try {
      const res = await api.post('/api/vouchers/generate', { minutes, price });
      Alert.alert('Voucher Gerado!', `Código: ${res.data.code}\nTempo: ${minutes} min\nPreço: ${price} Kz`);
    } catch {
      Alert.alert('Erro', 'Não foi possível gerar o voucher');
    } finally {
      setLoading(false);
    }
  };

  const validateVoucher = async () => {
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
          <TouchableOpacity key={min} style={styles.card} onPress={() => generateVoucher(min, price)} disabled={loading}>
            <Text style={styles.cardTime}>{min} min</Text>
            <Text style={styles.cardPrice}>{price} Kz</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Validar Voucher</Text>
      <View style={styles.validateRow}>
        <TextInput style={styles.input} placeholder="Código do voucher" placeholderTextColor="#888" value={code} onChangeText={setCode} autoCapitalize="characters" />
        <TouchableOpacity style={styles.validateBtn} onPress={validateVoucher}>
          <Text style={styles.validateText}>✓</Text>
        </TouchableOpacity>
      </View>
      {voucher && (
        <View style={styles.voucherResult}>
          <Text style={styles.voucherCode}>Código: {voucher.code}</Text>
          <Text style={styles.voucherInfo}>Tempo: {voucher.minutes} minutos</Text>
          <Text style={styles.voucherInfo}>Preço: {voucher.price} Kz</Text>
          <Text style={[styles.voucherStatus, { color: '#2ecc71' }]}>✓ Válido</Text>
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
  validateRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  input: { flex: 1, backgroundColor: '#16213e', color: '#fff', borderRadius: 8, padding: 14, fontSize: 16 },
  validateBtn: { backgroundColor: '#2ecc71', borderRadius: 8, width: 50, justifyContent: 'center', alignItems: 'center' },
  validateText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  voucherResult: { backgroundColor: '#16213e', borderRadius: 12, padding: 16 },
  voucherCode: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  voucherInfo: { color: '#888', fontSize: 16, marginBottom: 4 },
  voucherStatus: { fontSize: 16, fontWeight: 'bold', marginTop: 8 }
});
